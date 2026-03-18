import { Analytics, Author, Notification, Post, User } from "@/types";

export type { Analytics, Author, Notification, Post, User } from "@/types";

const authors: Author[] = [
  {
    id: "1",
    name: "John Doe",
    bio: "Tech writer focused on React, SSR, and frontend architecture.",
    avatar: "/avatars/john.svg",
  },
  {
    id: "2",
    name: "Jane Smith",
    bio: "React expert who writes about performance and developer experience.",
    avatar: "/avatars/jane.svg",
  },
];

const posts: Post[] = [
  {
    id: "1",
    title: "Getting Started with Next.js",
    content:
      "Next.js is a React framework that supports server-side rendering and static site generation out of the box. It helps developers build fast websites with a simple file-based routing system.",
    author: "1",
    date: "2026-03-01",
    tags: ["nextjs", "react"],
    readTime: 5,
  },
  {
    id: "2",
    title: "When to Use Server-Side Rendering",
    content:
      "Server-side rendering is useful when content changes frequently or depends on the current request. It is a strong fit for dashboards, user-specific pages, and pages that must always show fresh data.",
    author: "2",
    date: "2026-03-05",
    tags: ["ssr", "performance"],
    readTime: 6,
  },
  {
    id: "3",
    title: "Static Site Generation for Blogs",
    content:
      "Static generation creates HTML at build time, which makes delivery fast and reliable. Blog posts, marketing pages, and documentation pages are common candidates for SSG.",
    author: "1",
    date: "2026-03-10",
    tags: ["ssg", "blog"],
    readTime: 4,
  },
];

export async function getAllPosts(): Promise<Post[]> {
  return [...posts].sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getPostById(id: string): Promise<Post | undefined> {
  return posts.find((post) => post.id === id);
}

export async function getAuthorById(id: string): Promise<Author | undefined> {
  return authors.find((author) => author.id === id);
}

export function getCurrentUser(): User {
  return {
    id: "user-123",
    name: "Demo User",
    email: "demo@example.com",
    avatar: "/avatars/demo.svg",
    role: "user",
  };
}

export async function getUserNotifications(
  userId: string,
): Promise<Notification[]> {
  await new Promise((resolve) => setTimeout(resolve, 100));

  return [
    {
      id: "1",
      type: "info",
      message: `Welcome back, ${userId}!`,
      read: false,
      createdAt: "2026-03-01",
    },
    {
      id: "2",
      type: "success",
      message: "Your profile was updated successfully.",
      read: true,
      createdAt: "2026-02-28",
    },
    {
      id: "3",
      type: "warning",
      message: "You have unread notifications waiting.",
      read: false,
      createdAt: "2026-02-27",
    },
  ];
}

export async function getUserAnalytics(userId: string): Promise<Analytics> {
  await new Promise((resolve) => setTimeout(resolve, 100));

  const seed = userId.length * 111;

  return {
    pageViews: 2400 + seed,
    sessions: 320 + userId.length * 17,
    bounceRate: 31.4 + userId.length,
  };
}
