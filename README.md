# Vijay Portfolio

Premium developer portfolio built with Next.js, React, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- Dark + Light theme toggle
- Apple-style animations
- Fully responsive design
- SEO optimized (metadata, sitemap, robots.txt)
- Contact form with EmailJS
- Custom cursor, page loader, 404 page
- Ready for Vercel deployment

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Customize Your Portfolio

Edit **`src/data/portfolio.ts`** to update:

- Name, title, email, phone
- GitHub & LinkedIn links
- Experience, projects, skills
- Certifications and tech stack

Replace **`public/resume.pdf`** with your actual resume.

Add your photo to **`public/profile.jpg`** and set `src="/profile.jpg"` in the Avatar component in `Hero.tsx`.

## Contact Form (EmailJS)

1. Create a free account at [emailjs.com](https://www.emailjs.com/)
2. Copy `.env.local.example` to `.env.local`
3. Add your Service ID, Template ID, and Public Key

## Deploy to Vercel

1. Push this repo to GitHub
2. Import the project on [vercel.com](https://vercel.com)
3. Add EmailJS environment variables in Vercel project settings
4. Update `siteConfig.url` in `portfolio.ts` with your live URL

## Tech Stack

- Next.js 16 / React 19
- TypeScript
- Tailwind CSS v4
- Framer Motion
- Lucide React
- EmailJS
- next-themes
