# Lab 08 Task 1: Next.js Blog with SSG and ISR

Name: [Your Name]
Student ID: [Your Student ID]
Date: 2026-03-18

## Overview

This task implements a Next.js blog with TypeScript using SSG for public pages, ISR for refreshing static content, and SSR for request-specific profile data.

## Deliverables

- `pages/index.tsx`
  SSG home page using `getStaticProps` and `revalidate: 60`
- `pages/posts/[id].tsx`
  Dynamic SSG post pages using `getStaticPaths`, `fallback: "blocking"`, and `revalidate: 60`
- `types/index.ts`
  TypeScript interfaces
- `lib/api.ts`
  Mock data fetching functions

## SSR vs SSG

- SSG
  Best for blog content that can be pre-rendered.
- ISR
  Allows static pages to update every 60 seconds after deployment.
- SSR
  Used in `pages/profile.tsx` to show request-time rendering.

## Verification

```bash
npm install
npm run lint
npm run build
npm run dev
```
