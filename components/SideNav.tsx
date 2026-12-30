'use client';

import { useEffect, useState } from 'react';

const sections = [
  ['top', 'Intro'],
  ['about', 'About'],
  ['skills', 'Skills'],
  ['career', 'Career'],
  ['work', 'Work'],
  ['contact', 'Contact'],
] as const;

export function SideNav() {
  const [active, setActive] = useState('top');

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => { for (const e of entries) if (e.isIntersecting) setActive(e.target.id); },
      { rootMargin: '-50% 0px -50% 0px' },
    );
    for (const [id] of sections) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, []);

  return (
    <nav className="sidenav" aria-label="Sections">
      {sections.map(([id, label]) => (
        <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined}>
          <span>{label}</span>
        </a>
      ))}
    </nav>
  );
}
