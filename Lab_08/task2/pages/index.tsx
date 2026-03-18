import Head from "next/head";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <Head>
        <title>Lab 08 Task 2</title>
        <meta
          name="description"
          content="SSR dashboard and SSR vs SSG comparison pages."
        />
      </Head>
      <main className="page-shell">
        <section className="hero">
          <p className="eyebrow">Lab 8.2</p>
          <h1>SSR User Dashboard</h1>
          <p className="lead">
            This task demonstrates request-time rendering for personalized data
            and compares it with static generation.
          </p>
          <div className="tag-row">
            <Link className="text-link" href="/dashboard">
              Open dashboard
            </Link>
            <Link className="text-link" href="/about">
              Open SSG page
            </Link>
            <Link className="text-link" href="/about-ssr">
              Open SSR page
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
