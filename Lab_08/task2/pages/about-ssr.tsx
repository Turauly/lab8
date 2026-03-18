import type { GetServerSideProps, InferGetServerSidePropsType } from "next";
import Head from "next/head";
import Link from "next/link";

interface AboutSsrProps {
  generatedAt: string;
}

export default function AboutSsrPage({
  generatedAt,
}: InferGetServerSidePropsType<typeof getServerSideProps>) {
  return (
    <>
      <Head>
        <title>About SSR</title>
      </Head>
      <main className="page-shell">
        <section className="profile-card">
          <p className="eyebrow">SSR Comparison Page</p>
          <h1>About This Dashboard</h1>
          <p>This page is server-rendered on every request.</p>
          <p className="meta">Fetched on request: {generatedAt}</p>
          <p>
            SSR always gives fresh data, but it increases server work because
            every request runs `getServerSideProps`.
          </p>
          <div className="tag-row">
            <Link className="text-link" href="/dashboard">
              Back to dashboard
            </Link>
            <Link className="text-link" href="/about">
              Compare with SSG page
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}

export const getServerSideProps: GetServerSideProps<AboutSsrProps> = async () => {
  return {
    props: {
      generatedAt: new Date().toISOString(),
    },
  };
};
