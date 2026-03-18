import Head from "next/head";
import Link from "next/link";

export default function AboutPage() {
  return (
    <>
      <Head>
        <title>About</title>
      </Head>
      <main className="page-shell">
        <section className="profile-card">
          <p className="eyebrow">SSG Example</p>
          <h1>About This Blog</h1>
          <p>
            This page is fully static. It explains how the project mixes static
            generation for public content and server-side rendering for
            request-based content.
          </p>
          <p>
            Use SSG for public pages like blogs and about pages. Use SSR for
            dashboards, live data, and personalized content.
          </p>
          <Link className="text-link" href="/">
            Return home
          </Link>
        </section>
      </main>
    </>
  );
}
