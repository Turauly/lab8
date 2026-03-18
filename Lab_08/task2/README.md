# Lab 08 Task 2: SSR User Dashboard

Name: [Your Name]
Student ID: [Your Student ID]
Date: 2026-03-18

## Overview

This task demonstrates Server-Side Rendering in Next.js for user-specific dashboard content and compares it with Static Site Generation.

## Deliverables

- `pages/dashboard.tsx`
  SSR dashboard using `getServerSideProps`
- `pages/about.tsx`
  SSG comparison page with a build-time timestamp
- `pages/about-ssr.tsx`
  SSR comparison page with a request-time timestamp
- `lib/api.ts`
  Mock user, notification, and analytics functions

## SSR vs SSG Performance

- First load
  SSG is faster because HTML is generated before the request.
- Data freshness
  SSR always returns fresh data for each request.
- Server load
  SSR uses more server resources because data is fetched every time.

## Verification

```bash
npm install
npm run lint
npm run build
npm run dev
```
