import Link from 'next/link';
import { Demo } from './demos';
import { PhysicsText } from './PhysicsText';
import { Skills } from './Skills';
import { career, person, services } from '@/lib/content';
import { projects } from '@/lib/projects';

export function About() {
  return (
    <section id="about" className="section light wrap" aria-labelledby="about-title">
      <div className="about">
        <h2 id="about-title" className="display">Complex requirements in. Reliable software out.</h2>
        <div className="about-text">
          <p className="lede">I help businesses turn complicated requirements into software they can depend on, and take repetitive work off their teams with AI that fits how they already operate.</p>
          <p>That might be a new product, AI added to a system you already have, or software that needs to run better. I take ownership of the work, communicate clearly, and build for your goals, budget and timeline.</p>
        </div>
        <ul className="services">
          {services.map((s) => <li key={s.title}><h3>{s.title}</h3><p>{s.body}</p></li>)}
        </ul>
      </div>
    </section>
  );
}

export function SkillSection() {
  return (
    <section id="skills" className="section wrap" aria-labelledby="skills-title">
      <div>
        <h2 id="skills-title" className="display small">What I work with</h2>
        <Skills />
      </div>
    </section>
  );
}

export function Career() {
  return (
    <section id="career" className="section coal wrap" aria-labelledby="career-title">
      <div>
        <h2 id="career-title" className="display">Career</h2>
        <ol className="timeline">
          {career.map((c) => (
            <li key={c.title + c.org}>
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
          <h2 id="work-title" className="display">Work you can try</h2>
          <p className="lede">Each project comes with a small prototype that runs right here on sample data. They are my own take on proven kinds of product, and each one credits the product it’s modelled on.</p>
        </div>
      </div>
      {projects.map((p) => (
        <article key={p.slug} className="project wrap" style={{ background: p.color, color: p.ink }} aria-labelledby={`${p.slug}-title`}>
          <div>
            <header>
              <h3 id={`${p.slug}-title`} className="display">{p.title}</h3>
              <p>{p.summary}</p>
              <ul className="tags">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
              <Link className="btn" href={`/work/${p.slug}`}>Read the case study<span className="sr">: {p.title}</span></Link>
            </header>
            <figure>
              <Demo slug={p.slug} />
              <figcaption>{p.hint}</figcaption>
            </figure>
          </div>
        </article>
      ))}
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <PhysicsText as="h2" id="contact-title" label="Tell me what’s slow." lines={[{ text: 'Tell me' }, { text: 'what’s slow.', dim: true }]} />
      <div className="contact-foot">
        <p className="lede">Describe the process that takes too long, or the product you want to build. I’ll reply with how I would approach it.</p>
        <address>
          <a className="contact-mail" href={`mailto:${person.email}`}>{person.email}</a>
          <a href={person.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        </address>
      </div>
      <footer><span>{person.name}</span><a href="#top">Back to top</a></footer>
    </section>
  );
}
