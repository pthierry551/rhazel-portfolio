'use client';

import { useEffect, useRef } from 'react';

type Props = { lines: { text: string; dim?: boolean }[]; label: string };

/** How far through the pinned scroll the letters let go, in viewport heights. */
const DROP_AT = 0.3;

/**
 * A headline that stands still until the visitor scrolls, then collapses into a
 * pile the pointer can push around. Scrolling back up glides every letter home.
 * It must sit inside a [data-pin] element that is taller than the viewport.
 */
export function FallingText({ lines, label }: Props) {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = stage.current;
    const pin = root?.closest<HTMLElement>('[data-pin]');
    if (!root || !pin || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let dead = false;
    let cleanup = () => {};

    (async () => {
      const [{ default: Matter }] = await Promise.all([import('matter-js'), document.fonts.ready]);
      if (dead) return;
      const { Engine, Bodies, Body, Composite } = Matter;
      const spans = [...root.querySelectorAll<HTMLElement>('[data-letter]')];
      type Letter = { el: HTMLElement; body: Matter.Body; homeX: number; homeY: number; x: number; y: number; a: number };

      let engine: Matter.Engine | null = null;
      let letters: Letter[] = [];
      let state: 'home' | 'fallen' | 'returning' = 'home';
      let frame = 0;
      let last = 0;
      let acc = 0;
      let width = root.clientWidth;

      const paint = (l: Letter) => {
        l.el.style.transform = `translate3d(${l.x - l.homeX}px, ${l.y - l.homeY}px, 0) rotate(${l.a}rad)`;
      };
      const stop = () => { cancelAnimationFrame(frame); frame = 0; };
      const run = (step: (now: number) => void) => { stop(); last = 0; acc = 0; frame = requestAnimationFrame(step); };

      const simulate = (now: number) => {
        if (!engine) return;
        acc = Math.min(acc + (last ? now - last : 16.7), 50);
        last = now;
        while (acc >= 1000 / 60) { Engine.update(engine, 1000 / 60); acc -= 1000 / 60; }
        for (const l of letters) {
          l.x = l.body.position.x; l.y = l.body.position.y; l.a = l.body.angle;
          paint(l);
        }
        frame = requestAnimationFrame(simulate);
      };

      const drop = () => {
        // Caught mid-return, letters fall from where they are.
        const from = state === 'returning' ? letters.map(({ x, y, a }) => ({ x, y, a })) : null;
        root.getAnimations({ subtree: true }).forEach((a) => a.finish());
        for (const s of spans) s.style.transform = '';
        const box = root.getBoundingClientRect();
        const size = parseFloat(getComputedStyle(spans[0]).fontSize);
        engine = Engine.create({ gravity: { x: 0, y: Math.max(1.2, Math.min(3, size / 50)) }, positionIterations: 14, velocityIterations: 10 });
        letters = spans.map((el, i) => {
          const r = el.getBoundingClientRect();
          const homeX = r.left - box.left + r.width / 2;
          const homeY = r.top - box.top + r.height / 2;
          const at = from?.[i] ?? { x: homeX, y: homeY, a: 0 };
          const body = Bodies.rectangle(at.x, at.y, r.width * 0.94, size * 0.7, {
            restitution: 0.2, friction: 0.03, frictionAir: 0.02, density: 0.0005,
          });
          Body.setAngle(body, at.a);
          Body.setVelocity(body, { x: (Math.random() - 0.5) * 3, y: 0 });
          Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.05);
          return { el, body, homeX, homeY, ...at };
        });
        const t = 400;
        const wall = { isStatic: true, friction: 1 };
        Composite.add(engine.world, [
          ...letters.map((l) => l.body),
          Bodies.rectangle(box.width / 2, box.height + t / 2, box.width + 2 * t, t, wall),
          Bodies.rectangle(-t / 2, box.height / 2, t, box.height * 6, wall),
          Bodies.rectangle(box.width + t / 2, box.height / 2, t, box.height * 6, wall),
        ]);
        state = 'fallen';
        run(simulate);
      };

      const goHome = (now: number) => {
        const k = 1 - Math.pow(0.84, (last ? now - last : 16.7) / 16.7);
        last = now;
        let done = true;
        for (const l of letters) {
          l.x += (l.homeX - l.x) * k; l.y += (l.homeY - l.y) * k; l.a -= l.a * k;
          if (Math.abs(l.homeX - l.x) > 0.3 || Math.abs(l.homeY - l.y) > 0.3 || Math.abs(l.a) > 0.004) done = false;
          paint(l);
        }
        if (!done) { frame = requestAnimationFrame(goHome); return; }
        settle();
      };
      const settle = () => { stop(); state = 'home'; for (const s of spans) s.style.transform = ''; };

      const onScroll = () => {
        const { top, bottom } = pin.getBoundingClientRect();
        const past = -top > innerHeight * DROP_AT;
        if (past && bottom <= 0) { if (state === 'fallen') stop(); return; }
        if (past && state !== 'fallen') drop();
        else if (past && !frame) run(simulate);
        else if (!past && state === 'fallen') { state = 'returning'; run(goHome); }
      };

      const push = (e: PointerEvent) => {
        if (state !== 'fallen') return;
        const box = root.getBoundingClientRect();
        const x = e.clientX - box.left;
        const y = e.clientY - box.top;
        const reach = innerWidth > 768 ? 130 : 80;
        for (const { body } of letters) {
          const dx = body.position.x - x;
          const dy = body.position.y - y;
          const d = Math.hypot(dx, dy) || 1;
          if (d > reach) continue;
          const f = body.mass * 0.045 * (1 - d / reach);
          Body.applyForce(body, body.position, { x: (dx / d) * f, y: (dy / d) * f });
        }
      };

      const onResize = () => {
        if (Math.abs(root.clientWidth - width) < 2) return;
        width = root.clientWidth;
        if (state !== 'home') { settle(); onScroll(); }
      };

      addEventListener('scroll', onScroll, { passive: true });
      addEventListener('resize', onResize);
      addEventListener('pointermove', push, { passive: true });
      addEventListener('pointerdown', push, { passive: true });
      root.dataset.ready = 'true';
      onScroll();
      cleanup = () => {
        stop();
        removeEventListener('scroll', onScroll);
        removeEventListener('resize', onResize);
        removeEventListener('pointermove', push);
        removeEventListener('pointerdown', push);
      };
    })();

    return () => { dead = true; cleanup(); };
  }, []);

  return (
    <div className="falling" ref={stage}>
      <h1 className="display" aria-label={label}>
        {lines.map((line, i) => (
          <span key={i} className={line.dim ? 'falling-line dim' : 'falling-line'} aria-hidden="true">
            {line.text.split(' ').map((word, w) => (
              <span key={w} className="falling-word">
                {[...word].map((ch, c) => <span key={c} data-letter="">{ch}</span>)}
              </span>
            ))}
          </span>
        ))}
      </h1>
    </div>
  );
}
