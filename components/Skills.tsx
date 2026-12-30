import { career, skillGroups, technologies } from '@/lib/content';

const employers = career.filter((c) => !c.when.startsWith('Client'));

export function Skills() {
  return (
    <>
      <div className="skills">
        <div>
          <h3>Skills and technologies I’ve worked with</h3>
          <ul className="skill-cards" data-reveal="skills">
            {technologies.map((t, i) => (
              <li key={t.logo} style={{ '--i': i } as React.CSSProperties}>
                {/* Small static SVGs gain nothing from the image optimiser. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/skills/${t.logo}.svg`} alt="" width={56} height={56} loading="lazy" />
                {t.name}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Where I’ve worked</h3>
          <ul className="employers" data-reveal="stack">
            {employers.map((e) => <li key={e.org}><a href="#career"><strong className="display">{e.org}</strong>{e.when}</a></li>)}
          </ul>
        </div>
      </div>
      <dl className="skill-more" data-reveal="stack">
        {skillGroups.map((g) => <div key={g.label}><dt>{g.label}</dt><dd>{g.items.join(', ')}</dd></div>)}
      </dl>
    </>
  );
}
