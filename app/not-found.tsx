import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="section wrap">
      <div>
        <h1 className="display" style={{ fontSize: 'clamp(52px, 10vw, 140px)' }}>Page not found</h1>
        <p className="lede" style={{ margin: '24px 0' }}>That address doesn’t match anything here.</p>
        <Link className="btn solid" href="/">Go to the homepage</Link>
      </div>
    </main>
  );
}
