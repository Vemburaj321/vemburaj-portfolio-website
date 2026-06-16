# Vemburaj Konar Portfolio Website

A dark, energetic single-page portfolio built with Next.js, TypeScript, Tailwind CSS, Framer Motion, and lucide-react.

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Content Updates

All portfolio content lives in `lib/data.ts`. Replace the placeholder social links there when the final LinkedIn, GitHub, and email are ready.

The resume CTA is marked in `components/Hero.tsx`; place the resume PDF in `public/` and update the link.

The hero monogram block includes a code comment showing where a profile photo can be swapped in later.

## Deployment

This project is fully static and ready for Vercel. Push the repository to GitHub, import it in Vercel, and deploy with the default Next.js settings.
