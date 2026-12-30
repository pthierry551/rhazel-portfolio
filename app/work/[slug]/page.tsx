import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Demo } from '@/components/demos';
import { person } from '@/lib/content';
import { projects } from '@/lib/projects';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.summary } : {};
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((x) => x.slug === slug);
  if (index < 0) notFound();
  const p = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <main className="case">
      <div style={{ background: p.color, color: p.ink }}>
        <header className="topbar">
          <Link className="brand" href="/">{person.name}</Link>
          <Link href="/#work">All work</Link>
          <a href={`mailto:${person.email}`}>Email me</a>
        </header>
        <div className="wrap case-head">
          <div>
            <h1 className="display">{p.title}</h1>
            <p className="lede">{p.summary}</p>
          </div>
        </div>
        <div className="wrap case-demo">
          <figure><Demo slug={p.slug} /><figcaption>{p.hint} It runs on sample data in your browser.</figcaption></figure>
        </div>
      </div>
      <section className="section light wrap">
        <div className="case-grid">
          <div><h2>The problem</h2><p>{p.problem}</p></div>
          <div><h2>Who it’s for</h2><p>{p.users}</p></div>
          <div><h2>What changes</h2><p>{p.value}</p></div>
        </div>
      </section>
      <section className="section wrap">
        <div>
          <h2 className="display small">How it fits together</h2>
          <ol className="flow">{p.flow.map((f) => <li key={f.step} style={{ borderColor: p.color }}><h3>{f.step}</h3><p>{f.detail}</p></li>)}</ol>
          <div className="case-lists">
            <div><h3>Scope</h3><ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul></div>
            <div>
              <h3>Stack design</h3><ul className="tags">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
              <h3>Modelled on</h3>
              <p>{p.reference.name}, {p.reference.note}. It is an independent product, not my work.</p>
              <p className="ref">{p.reference.links.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noreferrer">{l.label}<span className="sr"> for {p.reference.name}</span></a>)}</p>
            </div>
          </div>
        </div>
      </section>
      <Link className="next wrap" href={`/work/${next.slug}`} style={{ background: next.color, color: next.ink }}>
        <span>Next project</span><strong className="display">{next.title}</strong>
      </Link>
    </main>
  );
}
