import type {
  GetServerSideProps,
  InferGetServerSidePropsType,
} from "next";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import {
  getCurrentUser,
  getUserAnalytics,
  getUserNotifications,
} from "@/lib/api";
import { Analytics, Notification, User } from "@/types";

interface DashboardProps {
  user: User;
  notifications: Notification[];
  analytics: Analytics;
  generatedAt: string;
}

export default function DashboardPage({
  user,
  notifications,
  analytics,
  generatedAt,
}: InferGetServerSidePropsType<typeof getServerSideProps>) {
  const unreadCount = notifications.filter((item) => !item.read).length;

  return (
    <>
      <Head>
        <title>User Dashboard</title>
        <meta
          name="description"
          content="SSR dashboard with personalized user data."
        />
      </Head>
      <main className="page-shell">
        <section className="hero">
          <p className="eyebrow">Lab 8.2</p>
          <h1>User Dashboard</h1>
          <p className="lead">
            This page uses server-side rendering to fetch fresh personalized
            data on every request.
          </p>
          <Link className="text-link" href="/about">
            Open static about page
          </Link>
        </section>

        <section className="profile-card dashboard-profile">
          <Image
            src={user.avatar}
            alt={user.name}
            width={96}
            height={96}
            className="avatar"
          />
          <div>
            <h2>{user.name}</h2>
            <p>{user.email}</p>
            <p className="meta">Role: {user.role}</p>
            <p className="meta">SSR generated at: {generatedAt}</p>
          </div>
        </section>

        <section className="card-grid">
          <article className="card">
            <p className="eyebrow">Notifications</p>
            <h2>{unreadCount} unread</h2>
            <p>Total notifications: {notifications.length}</p>
          </article>
          <article className="card">
            <p className="eyebrow">Analytics</p>
            <h2>{analytics.pageViews} page views</h2>
            <p>{analytics.sessions} sessions</p>
            <p>{analytics.bounceRate.toFixed(1)}% bounce rate</p>
          </article>
        </section>

        <section className="card">
          <p className="eyebrow">Latest Activity</p>
          <div className="activity-list">
            {notifications.map((notification) => (
              <div key={notification.id} className="activity-item">
                <div>
                  <strong>{notification.type.toUpperCase()}</strong>
                  <p>{notification.message}</p>
                </div>
                <div className="meta">
                  <p>{notification.createdAt}</p>
                  <p>{notification.read ? "Read" : "Unread"}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}

export const getServerSideProps: GetServerSideProps<DashboardProps> =
  async () => {
    const user = getCurrentUser();
    const [notifications, analytics] = await Promise.all([
      getUserNotifications(user.id),
      getUserAnalytics(user.id),
    ]);

    return {
      props: {
        user,
        notifications,
        analytics,
        generatedAt: new Date().toISOString(),
      },
    };
  };
