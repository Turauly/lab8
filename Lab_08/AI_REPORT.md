# AI Report

Tool used: Codex (GPT-5 based coding agent)

## Prompts Used

- Build Lab 8.1 with Next.js blog pages using SSG, ISR, and SSR
- Implement Lab 8.2 SSR dashboard and SSG vs SSR comparison pages
- Reorganize the submission into `Lab_08/task1` and `Lab_08/task2`

## How The Code Was Modified And Verified

- Created a Next.js TypeScript solution for both tasks
- Added mock blog, author, user, notification, and analytics data services
- Added SSG, ISR, and SSR pages as required
- Verified each task using lint, production build, and local development server checks

## What Was Learned

- `getStaticProps` is best for static public content
- `revalidate` enables ISR for static pages
- `getServerSideProps` is needed for personalized dashboard data
- SSG is faster for first load, while SSR provides fresher request-time data
