# Evo Smart Technologies

The website is built with Next.js, React, and TypeScript.

## Run locally

```bash
pnpm install --frozen-lockfile
pnpm dev
```

## Deploy on Vercel

- Set Vercel's Root Directory to the folder containing `package.json`, `next.config.ts`, and `src/app` (`.` if those files are at the repository root).
- Select Next.js, or let Vercel detect it automatically.
- Keep the default build and output settings.
- No Environment Variables are currently required.

Portfolio and case-study assets are included under `public/tek-assets` and
`public/tek-cases`. Do not remove these folders; case-study routes use them.
