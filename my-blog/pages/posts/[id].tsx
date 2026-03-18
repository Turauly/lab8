import type {
  GetStaticPaths,
  GetStaticProps,
  InferGetStaticPropsType,
} from "next";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { getAllPosts, getAuthorById, getPostById } from "@/lib/api";

interface PostPageProps {
  post: {
    id: string;
    title: string;
    content: string;
    date: string;
    tags: string[];
    readTime: number;
  };
  author: {
    name: string;
    bio: string;
    avatar: string;
  };
}

export default function PostPage({
  post,
  author,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  return (
    <>
      <Head>
        <title>{post.title}</title>
        <meta name="description" content={post.content.slice(0, 120)} />
      </Head>
      <main className="page-shell">
        <article className="post-layout">
          <Link className="text-link" href="/">
            Back to home
          </Link>
          <p className="meta">{post.date} | {post.readTime} min read</p>
          <h1>{post.title}</h1>
          <div className="tag-row">
            {post.tags.map((tag) => (
              <span key={tag} className="tag">
                #{tag}
              </span>
            ))}
          </div>
          <p className="post-content">{post.content}</p>

          <section className="author-box">
            <Image
              src={author.avatar}
              alt={author.name}
              width={72}
              height={72}
              className="avatar"
            />
            <div>
              <h2>{author.name}</h2>
              <p>{author.bio}</p>
            </div>
          </section>
        </article>
      </main>
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const posts = await getAllPosts();

  return {
    paths: posts.map((post) => ({
      params: { id: post.id },
    })),
    fallback: "blocking",
  };
};

export const getStaticProps: GetStaticProps<PostPageProps> = async ({
  params,
}) => {
  const id = String(params?.id ?? "");
  const post = await getPostById(id);

  if (!post) {
    return {
      notFound: true,
    };
  }

  const author = await getAuthorById(post.author);

  return {
    props: {
      post: {
        id: post.id,
        title: post.title,
        content: post.content,
        date: post.date,
        tags: post.tags,
        readTime: post.readTime,
      },
      author: {
        name: author?.name ?? "Unknown author",
        bio: author?.bio ?? "No bio available.",
        avatar: author?.avatar ?? "/avatars/john.svg",
      },
    },
    revalidate: 60,
  };
};
