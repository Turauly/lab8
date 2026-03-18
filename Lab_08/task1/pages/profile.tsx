import type { GetServerSideProps, InferGetServerSidePropsType } from "next";
import Head from "next/head";
import Image from "next/image";
import { getAuthorById } from "@/lib/api";

interface ProfileProps {
  author: {
    name: string;
    bio: string;
    avatar: string;
  };
  generatedAt: string;
  requestSource: string;
}

export default function ProfilePage({
  author,
  generatedAt,
  requestSource,
}: InferGetServerSidePropsType<typeof getServerSideProps>) {
  return (
    <>
      <Head>
        <title>User Profile</title>
      </Head>
      <main className="page-shell">
        <section className="profile-card">
          <p className="eyebrow">SSR Example</p>
          <h1>User Profile</h1>
          <Image
            src={author.avatar}
            alt={author.name}
            width={96}
            height={96}
            className="avatar"
          />
          <h2>{author.name}</h2>
          <p>{author.bio}</p>
          <p className="meta">Rendered on request: {generatedAt}</p>
          <p className="meta">Request source: {requestSource}</p>
        </section>
      </main>
    </>
  );
}

export const getServerSideProps: GetServerSideProps<ProfileProps> = async (
  context,
) => {
  const userId = String(context.query.user ?? "1");
  const author = await getAuthorById(userId);

  return {
    props: {
      author: {
        name: author?.name ?? "Guest User",
        bio: author?.bio ?? "This profile was generated dynamically per request.",
        avatar: author?.avatar ?? "/avatars/jane.svg",
      },
      generatedAt: new Date().toISOString(),
      requestSource: context.req.headers["user-agent"] ?? "Unknown client",
    },
  };
};
