'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

type Line = { text: string; dim?: boolean };
type Props = { as?: 'h1' | 'h2'; id?: string; lines: Line[]; label: string };

/**
 * Display text whose letters hold still until the pointer shoves them.
 * Each letter is a rigid body: static at first, dynamic once touched, so loose
 * letters tumble, pile up on the floor and rest on the ones still standing.
 */
export function PhysicsText({ as: Tag = 'h1', id, lines, label }: Props) {
  const stage = useRef<HTMLDivElement>(null);
  const resetRef = useRef<() => void>(() => {});
  const [loose, setLoose] = useState(false);

  useEffect(() => {
    const root = stage.current;
    if (!root || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let dead = false;
    let cleanup = () => {};

    (async () => {
      const [{ default: Matter }] = await Promise.all([import('matter-js'), document.fonts.ready]);
      if (dead) return;
      const { Engine, Bodies, Body, Composite } = Matter;
      const spans = [...root.querySelectorAll<HTMLElement>('[data-letter]')];
      type Letter = { el: HTMLElement; body: Matter.Body; x: number; y: number; free: boolean };

      let engine: Matter.Engine;
      let letters: Letter[] = [];
      let size = 100;
      let width = 0;
      let frame = 0;
      let last = 0;
      let acc = 0;
      let visible = true;
      let pointer: { x: number; y: number; vx: number; vy: number; at: number } | null = null;

      const stop = () => { cancelAnimationFrame(frame); frame = 0; };

      const build = () => {
        stop();
        for (const s of spans) { s.style.transition = 'none'; s.style.transform = ''; }
        const box = root.getBoundingClientRect();
        width = box.width;
        size = parseFloat(getComputedStyle(spans[0]).fontSize);
        engine = Engine.create({ gravity: { x: 0, y: 1.5 } });
        letters = spans.map((el) => {
          const r = el.getBoundingClientRect();
          const x = r.left - box.left + r.width / 2;
          const y = r.top - box.top + r.height / 2;
          // Created dynamic, then frozen, so its real mass survives the thaw.
          const body = Bodies.rectangle(x, y, r.width * 0.9, size * 0.68, {
            restitution: 0.25, friction: 0.5, frictionAir: 0.012, chamfer: { radius: size * 0.05 },
          });
          Body.setStatic(body, true);
          return { el, body, x, y, free: false };
        });
        const t = 400;
        const solid = { isStatic: true, friction: 0.8 };
        Composite.add(engine.world, [
          ...letters.map((l) => l.body),
          Bodies.rectangle(box.width / 2, box.height + t / 2, box.width + 2 * t, t, solid),
          Bodies.rectangle(-t / 2, 0, t, box.height * 4, solid),
          Bodies.rectangle(box.width + t / 2, 0, t, box.height * 4, solid),
        ]);
      };

      const shove = () => {
        if (!pointer) return;
        const speed = Math.hypot(pointer.vx, pointer.vy);
        if (performance.now() - pointer.at > 90 || speed < 0.4) return;
        const reach = Math.max(34, size * 0.42);
        for (const l of letters) {
          const dx = l.body.position.x - pointer.x;
          const dy = l.body.position.y - pointer.y;
          const d = Math.hypot(dx, dy) || 1;
          if (d > reach) continue;
          if (!l.free) { l.free = true; Body.setStatic(l.body, false); setLoose(true); }
          const power = 1 - d / reach;
          const cap = (v: number) => Math.max(-16, Math.min(16, v));
          Body.setVelocity(l.body, {
            x: cap(pointer.vx * 0.55 + (dx / d) * 5 * power),
            y: cap(pointer.vy * 0.55 + (dy / d) * 5 * power - 3),
          });
          Body.setAngularVelocity(l.body, Math.max(-0.22, Math.min(0.22, (pointer.vx * -dy) / (size * 90) + dx / (size * 12))));
        }
      };

      const tick = (now: number) => {
        acc = Math.min(acc + (now - (last || now)), 50);
        last = now;
        while (acc >= 1000 / 60) { shove(); Engine.update(engine, 1000 / 60); acc -= 1000 / 60; }
        let moving = false;
        for (const l of letters) {
          if (!l.free) continue;
          const { position: p, angle, speed, angularSpeed } = l.body;
          if (speed > 0.3 || angularSpeed > 0.004) moving = true;
          l.el.style.transform = `translate(${p.x - l.x}px, ${p.y - l.y}px) rotate(${angle}rad)`;
        }
        const recent = pointer && now - pointer.at < 400;
        if (visible && (moving || recent)) frame = requestAnimationFrame(tick);
        else stop();
      };
      const wake = () => { if (!frame && visible) { last = 0; acc = 0; frame = requestAnimationFrame(tick); } };

      const onMove = (e: PointerEvent) => {
        const box = root.getBoundingClientRect();
        const x = e.clientX - box.left;
        const y = e.clientY - box.top;
        const now = performance.now();
        const dt = pointer ? Math.max(8, now - pointer.at) / 16.7 : 1;
        const fresh = pointer && now - pointer.at < 120;
        pointer = { x, y, vx: fresh ? (x - pointer!.x) / dt : 0, vy: fresh ? (y - pointer!.y) / dt : 0, at: now };
        for (const s of spans) if (s.style.transition !== 'none') s.style.transition = 'none';
        wake();
      };
      // A tap has no travel, so give it an upward kick.
      const onDown = (e: PointerEvent) => {
        if (e.pointerType === 'mouse') return;
        const box = root.getBoundingClientRect();
        pointer = { x: e.clientX - box.left, y: e.clientY - box.top, vx: 2, vy: -9, at: performance.now() };
        wake();
      };

      const reset = () => {
        pointer = null;
        build();
        setLoose(false);
      };
      resetRef.current = () => {
        const from = letters.map((l) => l.el.style.transform);
        reset();
        spans.forEach((s, i) => { s.style.transform = from[i]; });
        void root.offsetWidth;
        spans.forEach((s, i) => {
          s.style.transition = `transform 700ms cubic-bezier(.2,.9,.25,1) ${i * 8}ms`;
          s.style.transform = '';
        });
      };

      build();
      const sizes = new ResizeObserver(() => { if (Math.abs(root.clientWidth - width) > 1) reset(); });
      sizes.observe(root);
      const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) wake(); else stop(); });
      seen.observe(root);
      root.addEventListener('pointermove', onMove);
      root.addEventListener('pointerdown', onDown);
      root.dataset.ready = 'true';
      cleanup = () => {
        stop();
        sizes.disconnect();
        seen.disconnect();
        root.removeEventListener('pointermove', onMove);
        root.removeEventListener('pointerdown', onDown);
      };
    })();

    return () => { dead = true; cleanup(); };
  }, []);

  const reset = useCallback(() => resetRef.current(), []);

  return (
    <div className="physics" ref={stage}>
      <Tag id={id} className="display" aria-label={label}>
        {lines.map((line, i) => (
          <span key={i} className={line.dim ? 'physics-line dim' : 'physics-line'} aria-hidden="true">
            {line.text.split(' ').map((word, w) => (
              <span key={w} className="physics-word">
                {[...word].map((ch, c) => <span key={c} data-letter="">{ch}</span>)}
              </span>
            ))}
          </span>
        ))}
      </Tag>
      <button type="button" className="physics-reset" onClick={reset} hidden={!loose}>
        Put the letters back
      </button>
    </div>
  );
}
