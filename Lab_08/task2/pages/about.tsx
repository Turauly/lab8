import type { GetStaticProps, InferGetStaticPropsType } from "next";
import Head from "next/head";
import Link from "next/link";

interface AboutProps {
  generatedAt: string;
}

export default function AboutPage({
  generatedAt,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  return (
    <>
      <Head>
        <title>About SSG</title>
      </Head>
      <main className="page-shell">
        <section className="profile-card">
          <p className="eyebrow">SSG Comparison Page</p>
          <h1>About This Dashboard</h1>
          <p>This page is statically generated at build time.</p>
          <p className="meta">Fetched at build time: {generatedAt}</p>
          <p>
            SSG is faster on first load because the page is already
            pre-rendered before the request.
          </p>
          <div className="tag-row">
            <Link className="text-link" href="/dashboard">
              Back to dashboard
            </Link>
            <Link className="text-link" href="/about-ssr">
              Compare with SSR page
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}

export const getStaticProps: GetStaticProps<AboutProps> = async () => {
  return {
    props: {
      generatedAt: new Date().toISOString(),
    },
  };
};
