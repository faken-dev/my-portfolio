# Huynh Cong Tuong Portfolio

Standard 2D portfolio for Huynh Cong Tuong, focused on backend development with Java, Spring Boot, REST APIs, PostgreSQL, and AWS.

## Overview

This portfolio is built as a fast, minimal TanStack Start application. It presents selected backend projects, technical stack, education and growth timeline, contact links, and a downloadable CV.

Key interactions:

- Active navigation based on the current section
- Smooth anchor scrolling
- Scroll reveal animation for content sections
- Rotating hero stats for backend and cloud focus
- Scroll-to-top action button
- Vercel-ready deployment config

## Tech Stack

- React 19
- TypeScript
- TanStack Start
- TanStack Router
- Tailwind CSS 4
- Vite
- Lucide React

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

Run lint checks:

```bash
npm run lint
```

Format files:

```bash
npm run format
```

## Project Structure

```text
src/
  routes/
    __root.tsx      Root route, metadata, app shell
    index.tsx       Portfolio page
  lib/
    error-capture.ts
    error-page.ts
  router.tsx
  server.ts
  start.ts
  styles.css
public/
  HuynhCongTuong-JavaDeveloper-cv.pdf
  favicon.ico
  favicon.png
```

## Deployment

The project includes Vercel configuration:

- `vercel.json`
- `.vercelignore`

Recommended Vercel settings:

- Framework preset: Vite or Other
- Root directory: this `normal` project directory
- Install command: `npm install`
- Build command: `npm run build`
- Output directory: leave empty

TanStack Start deploys through Nitro. During Vercel builds, Nitro detects the Vercel environment and generates `.vercel/output` automatically.


