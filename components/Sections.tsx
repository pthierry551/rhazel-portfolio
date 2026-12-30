import { services } from '@/lib/content';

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
