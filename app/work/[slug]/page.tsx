import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Demo } from '@/components/demos';
import { Motion } from '@/components/Motion';
import { Words } from '@/components/Words';
import { person } from '@/lib/content';
import { projects } from '@/lib/projects';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? { title: p.name, description: p.summary } : {};
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((x) => x.slug === slug);
  if (index < 0) notFound();
  const p = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <main className="case">
      <Motion />
      <div style={{ background: p.color, color: p.ink }}>
        <header className="topbar">
          <Link className="brand" href="/">{person.name}</Link>
          <Link href="/#work">All work</Link>
          <a href={`mailto:${person.email}`}>Email me</a>
        </header>
        <div className="wrap case-head">
          <div>
            <h1 className="display" data-reveal="words"><Words text={p.name} /></h1>
            <p className="lede" data-reveal="self">{p.summary}</p>
            <div className="project-links" data-reveal="stack">
              {p.links.map((l) => <a key={l.href} className="btn" href={l.href} target="_blank" rel="noreferrer">{l.label}</a>)}
            </div>
          </div>
        </div>
        <div className="wrap case-demo">
          <div className="shot" data-reveal="shot" data-scroll="pass"><Image src={p.image.src} width={p.image.width} height={p.image.height} alt={p.image.alt} sizes="(min-width: 1240px) 1240px, 92vw" preload /></div>
        </div>
      </div>
      <section className="section light wrap">
        <div className="case-grid" data-reveal="stack">
          <div><h2>The problem</h2><p>{p.problem}</p></div>
          <div><h2>Who it’s for</h2><p>{p.users}</p></div>
          <div><h2>What changes</h2><p>{p.value}</p></div>
        </div>
      </section>
      <section className="section wrap">
        <div>
          <h2 className="display small" data-reveal="words"><Words text="How it works" /></h2>
          <ol className="flow" data-reveal="flow">{p.flow.map((f, i) => <li key={f.step} style={{ '--c': p.color, '--i': i } as React.CSSProperties}><h3>{f.step}</h3><p>{f.detail}</p></li>)}</ol>
          <div className="case-lists">
            <div data-reveal="self"><h3>What it does</h3><ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul></div>
            <div data-reveal="self">
              <h3>Built with</h3>
              <ul className="tags">{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
              <h3>My role</h3>
              <p>{p.contribution ?? 'Contributor'}</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section wrap sketch" style={{ background: p.color, color: p.ink }}>
        <div>
          <header>
            <h2 className="display small" data-reveal="words"><Words text="Try the idea" /></h2>
            <p>A small interactive sketch I made for this site to show the core idea. It runs on sample data and isn’t {p.name} itself.</p>
            <p>{p.hint}</p>
          </header>
          <div data-reveal="self"><Demo slug={p.slug} /></div>
        </div>
      </section>
      <Link className="next wrap" href={`/work/${next.slug}`} style={{ background: next.color, color: next.ink }}>
        <span>Next project</span><strong className="display">{next.name}</strong>
      </Link>
    </main>
  );
}
