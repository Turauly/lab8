import type {
  GetServerSideProps,
  InferGetServerSidePropsType,
} from "next";
import Head from "next/head";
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
  currentTime: string;
}

export default function DashboardPage({
  user,
  notifications,
  analytics,
  currentTime,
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
          <h1>Welcome, {user.name}</h1>
          <p className="lead">Role: {user.role}</p>
          <p>{user.email}</p>
        </section>

        <section className="card">
          <h2>Analytics</h2>
          <div className="stats-grid">
            <div className="stat-box">
              Page Views: {analytics.pageViews.toLocaleString()}
            </div>
            <div className="stat-box">
              Sessions: {analytics.sessions.toLocaleString()}
            </div>
            <div className="stat-box">
              Bounce Rate: {analytics.bounceRate.toFixed(1)}%
            </div>
          </div>
        </section>

        <section className="card">
          <h2>Notifications ({unreadCount} unread)</h2>
          <ul className="notif-list">
            {notifications.map((notification) => (
              <li
                key={notification.id}
                className={notification.read ? "notif-read" : "notif-unread"}
              >
                <span className={`notif-type notif-${notification.type}`}>
                  {notification.type}
                </span>
                <span>{notification.message}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="card compare-links">
          <h2>SSR vs SSG Comparison</h2>
          <p>
            Compare the static and server-rendered about pages to see timestamp
            differences.
          </p>
          <div className="tag-row">
            <Link className="text-link" href="/about">
              Open SSG about page
            </Link>
            <Link className="text-link" href="/about-ssr">
              Open SSR about page
            </Link>
          </div>
        </section>

        <footer className="meta footer-note">Last updated: {currentTime}</footer>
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
        currentTime: new Date().toISOString(),
      },
    };
  };
