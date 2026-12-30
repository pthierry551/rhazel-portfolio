'use client';

import { useState } from 'react';
import { skillGroups } from '@/lib/content';

export function Skills() {
  const [group, setGroup] = useState<string>('ai');
  return (
    <>
      <div className="skill-filter" role="group" aria-label="Highlight a skill group">
        {skillGroups.map((g) => (
          <button type="button" key={g.id} aria-pressed={group === g.id} onClick={() => setGroup(g.id)}>{g.label}</button>
        ))}
      </div>
      <ul className="skill-wall display" data-reveal="skills">
        {skillGroups.flatMap((g) => g.items.map((s, i) => (
          <li key={s} className={g.id === group ? 'lit' : ''} style={{ '--i': i } as React.CSSProperties}>{s}</li>
        )))}
      </ul>
    </>
  );
}
