import Image from 'next/image';
import Link from 'next/link';
import { Icon } from './Icon';
import { Rocket } from './Rocket';
import { Skills } from './Skills';
import { Words } from './Words';
import { career, person, roles, services } from '@/lib/content';
import { projects } from '@/lib/projects';

export function About() {
  return (
    <section id="about" className="section light wrap" aria-labelledby="about-title">
      <div className="about">
        <h2 id="about-title" className="display" data-reveal="words"><span><Words text="Complex requirements in." /></span> <span><Words text="Reliable software out." /></span></h2>
        <div className="about-text" data-reveal="stack">
          <p className="lede">I’m Rhazel, an AI and full stack developer. I help businesses turn complicated requirements into software they can depend on, and take repetitive work off their teams.</p>
          <p>That might be a new product, AI added to a system you already have, or software that needs to run better. I take ownership of the work, communicate clearly, and build for your goals, budget and timeline.</p>
        </div>
        <div className="roles" data-reveal="self">
          <h3>In short</h3>
          <ul data-reveal="pop">{roles.map((r) => <li key={r.title}><Icon name={r.icon} />{r.title}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section className="section pale wrap" aria-labelledby="services-title">
      <div className="centred">
        <h2 id="services-title" className="display small" data-reveal="words"><Words text="What I do" /></h2>
        <ul className="services">
          {services.map((s) => <li key={s.title} data-reveal="service"><span className="disc"><Icon name={s.icon} /></span><h3>{s.title}</h3><p>{s.body}</p></li>)}
        </ul>
      </div>
    </section>
  );
}

export function SkillSection() {
  return (
    <section id="skills" className="section light wrap" aria-labelledby="skills-title">
      <div>
        <h2 id="skills-title" className="display small" data-reveal="words"><Words text="Experience" /></h2>
        <Skills />
      </div>
    </section>
  );
}

export function Career() {
  return (
    <section id="career" className="section coal wrap" aria-labelledby="career-title">
      <div>
        <h2 id="career-title" className="display" data-reveal="words"><Words text="Career" /></h2>
        <ol className="timeline" data-scroll="draw">
          {career.map((c) => (
            <li key={c.title + c.org} data-reveal="career">
              <p className="when">{c.when}</p>
              <article>
                <h3>{c.title}</h3>
                <p className="org">{c.org}</p>
                <p>{c.body}</p>
                <ul className="tags">{c.tags.map((t) => <li key={t}>{t}</li>)}</ul>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title">
      <div className="section light wrap work-intro">
        <div>
          <h2 id="work-title" className="display" data-reveal="words"><Words text="Projects I’ve contributed to" /></h2>
          <p className="lede" data-reveal="self">AI platforms, business software and real-time tracking. Four are open source, so you can read the code.</p>
        </div>
      </div>
      {projects.map((p) => (
        <article key={p.slug} className="project wrap" style={{ background: p.color, color: p.ink }} aria-labelledby={`${p.slug}-title`}>
          <div>
            <header data-reveal="stack">
              <div>
                <h3 id={`${p.slug}-title`} className="display" data-reveal="words"><Words text={p.name} /></h3>
                <p className="kind">{p.kind}</p>
              </div>
              <p>{p.summary}</p>
              <ul className="tags">{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
              <div className="project-links">
                <Link className="btn" href={`/work/${p.slug}`}>See the project<span className="sr">: {p.name}</span></Link>
                {p.links.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noreferrer">{l.label}<span className="sr"> for {p.name}</span></a>)}
              </div>
            </header>
            <Link className="shot" href={`/work/${p.slug}`} tabIndex={-1} aria-hidden="true" data-reveal="shot" data-scroll="pass">
              <Image src={p.image.src} width={p.image.width} height={p.image.height} alt="" sizes="(min-width: 1000px) 60vw, 92vw" />
            </Link>
          </div>
        </article>
      ))}
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="section pale wrap" aria-labelledby="contact-title">
      <div className="contact">
        <svg className="plane" viewBox="0 0 64 64" aria-hidden="true" data-reveal="plane">
          <g>
            <path d="M59 5 5 32l15 7z M59 5 20 39l5 18 9-12 16 7z" fill="none" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
            <path d="M59 5 20 39l5 18 5-15z" fill="currentColor" />
          </g>
        </svg>
        <h2 id="contact-title" className="display" data-reveal="words"><Words text="Get in touch" /></h2>
        <div className="contact-text" data-reveal="stack">
          <p className="lede">Tell me about the process that takes too long, or the product you want to build. I’ll reply with how I would approach it.</p>
          <a className="btn" href={`mailto:${person.email}`}>Say hello</a>
          <p>Or write to <a href={`mailto:${person.email}`}>{person.email}</a></p>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <ul>
        <li><a href={`mailto:${person.email}`} aria-label="Email"><Icon name="email" /></a></li>
        <li><a href={person.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon name="linkedin" /></a></li>
      </ul>
      <Rocket />
      <p>© {person.name} {new Date().getFullYear()}</p>
    </footer>
  );
}
