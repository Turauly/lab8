# Next.js SSR and SSG Labs

This project implements both Lab 8.1 and Lab 8.2 using Next.js with TypeScript.

## Pages

- `pages/index.tsx`
  SSG home page with `getStaticProps` and `revalidate: 60` for ISR.
- `pages/posts/[id].tsx`
  Dynamic SSG post page with `getStaticPaths`, `fallback: "blocking"`, and `revalidate: 60`.
- `pages/about.tsx`
  Static public page.
- `pages/profile.tsx`
  SSR user profile page rendered on every request.
- `pages/dashboard.tsx`
  SSR dashboard page with user data, notifications, and analytics.

## Data Layer

- `types/index.ts`
  Contains interfaces for posts, authors, users, notifications, and analytics.
- `lib/api.ts`
  Provides mock blog data and simulated user dashboard services.

## SSR vs SSG

### SSG

Static Site Generation creates HTML at build time. It is best for content that does not need to change for every visitor.

Used in this project:

- Home page
- About page
- Blog post pages

### ISR

Incremental Static Regeneration allows statically generated pages to refresh after deployment.

Used in this project:

- `pages/index.tsx` with `revalidate: 60`
- `pages/posts/[id].tsx` with `revalidate: 60`

### SSR

Server-Side Rendering generates HTML on each request. It is best for personalized or frequently changing data.

Used in this project:

- `pages/profile.tsx`
- `pages/dashboard.tsx`

## Run the Project

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in the browser.
