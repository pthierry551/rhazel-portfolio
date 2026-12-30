'use client';

import { useEffect, useRef, useState } from 'react';

type Id = 'trigger' | 'search' | 'model' | 'check' | 'send';
type Node = { id: Id; title: string; kind: string; x: number; y: number; optional?: boolean };

const start: Node[] = [
  { id: 'trigger', title: 'New email', kind: 'Trigger', x: 15, y: 24 },
  { id: 'search', title: 'Search policies', kind: 'Knowledge', x: 44, y: 14, optional: true },
  { id: 'model', title: 'Draft a reply', kind: 'Model', x: 52, y: 50 },
  { id: 'check', title: 'Human approval', kind: 'Control', x: 20, y: 74, optional: true },
  { id: 'send', title: 'Send reply', kind: 'Action', x: 80, y: 82 },
];

const logs: Record<Id, string> = {
  trigger: 'Email received: “Can I move my booking to Friday?”',
  search: 'Found 2 passages in the booking policy',
  model: 'Drafted a reply',
  check: 'Approved by a reviewer',
  send: 'Reply sent',
};

export function WorkflowDemo() {
  const [nodes, setNodes] = useState(start);
  const [off, setOff] = useState<Id[]>([]);
  const [step, setStep] = useState(-1);
  const [lines, setLines] = useState<string[]>([]);
  const [runs, setRuns] = useState<{ n: number; steps: number }[]>([]);
  const board = useRef<HTMLDivElement>(null);
  const drag = useRef<Id | null>(null);

  const live = nodes.filter((n) => !off.includes(n.id));
  const running = step >= 0;

  useEffect(() => {
    if (step < 0) return;
    const t = setTimeout(() => {
      const node = live[step];
      const grounded = node.id === 'model' ? (off.includes('search') ? ' without any sources' : ' citing both passages') : '';
      setLines((l) => [...l, logs[node.id] + grounded]);
      if (step + 1 < live.length) setStep(step + 1);
      else {
        setStep(-1);
        setRuns((r) => [{ n: (r[0]?.n ?? 0) + 1, steps: live.length }, ...r].slice(0, 3));
      }
    }, 620);
    return () => clearTimeout(t);
    // Steps cannot be switched while a run is in progress.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  const place = (id: Id, x: number, y: number) =>
    setNodes((ns) => ns.map((n) => (n.id === id ? { ...n, x: Math.max(14, Math.min(86, x)), y: Math.max(10, Math.min(90, y)) } : n)));

  return (
    <div className="demo dark wf">
      <div className="demo-bar">
        <strong>Reply assistant</strong>
        <button type="button" className="run" disabled={running} onClick={() => { setLines([]); setStep(0); }}>
          {running ? 'Running' : 'Run workflow'}
        </button>
      </div>
      <div className="wf-board" ref={board}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {live.slice(1).map((n, i) => {
            const a = live[i];
            const mid = (a.x + n.x) / 2;
            return <path key={n.id} className={running && i + 1 <= step ? 'on' : ''} d={`M${a.x} ${a.y} C${mid} ${a.y} ${mid} ${n.y} ${n.x} ${n.y}`} vectorEffect="non-scaling-stroke" />;
          })}
        </svg>
        {nodes.map((n) => {
          const state = off.includes(n.id) ? 'off' : running && live[step]?.id === n.id ? 'on' : '';
          return (
            <div
              key={n.id}
              className={`wf-node ${state}`}
              style={{ left: `${n.x}%`, top: `${n.y}%` }}
              tabIndex={0}
              role="group"
              aria-label={`${n.title}, ${n.kind}. Use the arrow keys to move it.`}
              onPointerDown={(e) => { drag.current = n.id; e.currentTarget.setPointerCapture(e.pointerId); }}
              onPointerMove={(e) => {
                if (drag.current !== n.id || !board.current) return;
                const b = board.current.getBoundingClientRect();
                place(n.id, ((e.clientX - b.left) / b.width) * 100, ((e.clientY - b.top) / b.height) * 100);
              }}
              onPointerUp={() => { drag.current = null; }}
              onPointerCancel={() => { drag.current = null; }}
              onKeyDown={(e) => {
                const d = { ArrowLeft: [-3, 0], ArrowRight: [3, 0], ArrowUp: [0, -3], ArrowDown: [0, 3] }[e.key];
                if (d) { e.preventDefault(); place(n.id, n.x + d[0], n.y + d[1]); }
              }}
            >
              <small>{n.kind}</small>
              {n.title}
            </div>
          );
        })}
      </div>
      <div className="wf-foot">
        <div className="wf-toggles">
          {nodes.filter((n) => n.optional).map((n) => (
            <label key={n.id}>
              <input
                type="checkbox"
                checked={!off.includes(n.id)}
                disabled={running}
                onChange={() => setOff((o) => (o.includes(n.id) ? o.filter((i) => i !== n.id) : [...o, n.id]))}
              />
              {n.title}
            </label>
          ))}
          {runs.map((r) => <span key={r.n}>Run {r.n}: {r.steps} steps, completed</span>)}
        </div>
        <ol className="wf-log" aria-live="polite">
          {lines.length ? lines.map((l, i) => <li key={i}>{l}</li>) : <li className="quiet">{running ? 'Starting' : 'Run the workflow to see each step here.'}</li>}
        </ol>
      </div>
    </div>
  );
}
