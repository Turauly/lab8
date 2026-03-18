import type { GetStaticProps } from "next";
import Head from "next/head";
import Link from "next/link";
import { getAllPosts, getAuthorById } from "@/lib/api";
import { Post } from "@/types";

interface HomePost extends Post {
  authorName: string;
}

interface HomeProps {
  posts: HomePost[];
}

export default function Home({ posts }: HomeProps) {
  return (
    <>
      <Head>
        <title>My Blog</title>
        <meta
          name="description"
          content="A Next.js blog demonstrating SSR and SSG."
        />
      </Head>
      <main className="page-shell">
        <section className="hero">
          <p className="eyebrow">Lab 8.1</p>
          <h1>My Blog</h1>
          <p className="lead">
            Latest posts are generated statically with incremental static
            regeneration.
          </p>
        </section>

        <section className="card-grid">
          {posts.map((post) => (
            <article key={post.id} className="card">
              <p className="meta">{post.date} | {post.readTime} min read</p>
              <h2>{post.title}</h2>
              <p>By {post.authorName}</p>
              <div className="tag-row">
                {post.tags.map((tag) => (
                  <span key={tag} className="tag">
                    #{tag}
                  </span>
                ))}
              </div>
              <Link className="text-link" href={`/posts/${post.id}`}>
                Read post
              </Link>
            </article>
          ))}
        </section>
      </main>
    </>
  );
}

export const getStaticProps: GetStaticProps<HomeProps> = async () => {
  const posts = await getAllPosts();
  const hydratedPosts = await Promise.all(
    posts.map(async (post) => {
      const author = await getAuthorById(post.author);

      return {
        ...post,
        authorName: author?.name ?? "Unknown author",
      };
    }),
  );

  return {
    props: { posts: hydratedPosts },
    revalidate: 60,
  };
};
