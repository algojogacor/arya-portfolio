import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <div className="not-found-branch" aria-hidden="true">桜</div>
      <div>
        <p className="section-index">404 / Missing chapter</p>
        <h1>This page has already drifted away.</h1>
        <p>The address may have changed, the work may be private, or the page may never have existed.</p>
        <div><Link className="editorial-link" href="/">Return home</Link><Link className="editorial-link" href="/work">Browse projects</Link></div>
      </div>
    </main>
  );
}
