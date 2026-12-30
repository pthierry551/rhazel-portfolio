'use client';

import { useEffect, useRef, useState } from 'react';
import { pointAt, type Point } from '@/lib/demo';

type Vehicle = { id: string; driver: string; route: Point[]; offset: number; speed: number; fuel: number; service: number };

const fleet: Vehicle[] = [
  { id: 'Van 04', driver: 'M. Okafor', route: [[40, 330], [40, 210], [210, 210], [210, 90], [420, 90], [560, 40]], offset: 0.12, speed: 46, fuel: 71, service: 2100 },
  { id: 'Truck 11', driver: 'L. Brandt', route: [[560, 330], [420, 330], [420, 210], [210, 210], [210, 330]], offset: 0.05, speed: 58, fuel: 38, service: 180 },
  { id: 'Van 07', driver: 'S. Ibarra', route: [[60, 60], [210, 90], [420, 90], [420, 210], [560, 210]], offset: 0.2, speed: 39, fuel: 84, service: 5400 },
];
const roads = ['M40 380V210H600', 'M210 380V90L60 60L0 48', 'M210 90H420L560 40L600 26', 'M420 90V330H600', 'M0 330H420', 'M560 330V0'];
const HOUR = 60;

export function FleetDemo() {
  const [picked, setPicked] = useState(0);
  const [clock, setClock] = useState(38);
  const [playing, setPlaying] = useState(true);
  const root = useRef<HTMLDivElement>(null);
  const seen = useRef(false);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false);
    const io = new IntersectionObserver(([e]) => { seen.current = e.isIntersecting; });
    if (root.current) io.observe(root.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => { if (seen.current) setClock((c) => (c + 0.08) % HOUR); }, 50);
    return () => clearInterval(t);
  }, [playing]);

  const progress = (v: Vehicle) => v.offset + (clock / HOUR) * (1 - v.offset);
  const v = fleet[picked];
  const ago = Math.round(HOUR - clock);
  const trail = Array.from({ length: 41 }, (_, i) => pointAt(v.route, (progress(v) * i) / 40)).map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

  return (
    <div className="demo dark fleet" ref={root}>
      <div className="demo-bar"><strong>Dispatch</strong><span>{fleet.length} vehicles on the road</span></div>
      <svg className="fleet-map" viewBox="0 0 600 380" role="img" aria-label="Schematic road map with three vehicles">
        <path className="water" d="M600 230C520 250 500 290 470 380H600Z" />
        {roads.map((d) => <path key={d} className="road" d={d} />)}
        <polyline className="trail" points={trail} />
        {fleet.map((f, i) => {
          const p = pointAt(f.route, progress(f));
          const right = p.x > 480;
          return (
            <g key={f.id} className={i === picked ? 'car picked' : 'car'} transform={`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`} onClick={() => setPicked(i)}>
              <circle r={i === picked ? 13 : 9} />
              <text x={right ? -20 : 20} y={6} textAnchor={right ? 'end' : 'start'}>{f.id}</text>
            </g>
          );
        })}
      </svg>
      <div className="fleet-time">
        <button type="button" className="run" onClick={() => setPlaying(!playing)}>{playing ? 'Pause' : 'Play'}</button>
        <input id="fleet-clock" type="range" min={0} max={HOUR} step={0.5} value={clock} aria-label="Replay the last hour" aria-valuetext={`${ago} minutes ago`} onChange={(e) => { setPlaying(false); setClock(Number(e.target.value)); }} />
        <span>{ago} min ago</span>
      </div>
      <div className="fleet-info">
        <div className="tabs" role="group" aria-label="Vehicle">
          {fleet.map((f, i) => <button type="button" key={f.id} aria-pressed={i === picked} onClick={() => setPicked(i)}>{f.id}</button>)}
        </div>
        <dl>
          <div><dt>Driver</dt><dd>{v.driver}</dd></div>
          <div><dt>Average speed</dt><dd>{v.speed} km/h</dd></div>
          <div><dt>Fuel</dt><dd>{v.fuel}%</dd></div>
          <div className={v.service < 500 ? 'alert' : ''}><dt>Service due</dt><dd>{v.service.toLocaleString('en-US')} km</dd></div>
        </dl>
      </div>
    </div>
  );
}
