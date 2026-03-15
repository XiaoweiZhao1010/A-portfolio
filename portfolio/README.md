# Xiaowei Zhao — Portfolio

A modern portfolio built with **Next.js 16**, **Tailwind CSS**, and **TypeScript**.

## Features

- **App Router** — File-based routing with server components
- **Tailwind CSS** — Utility-first styling with custom design tokens
- **Responsive** — Mobile-first layout with smooth navigation
- **Dark mode** — Follows system preference
- **SEO-ready** — Metadata and semantic HTML

## Getting Started

```bash
# Install dependencies (if needed)
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/           # App Router pages & API routes
├── components/    # Reusable components
├── data/          # Centralized config (connectData.ts)
└── globals.css    # Global styles & design tokens
```

## Contact Form & Email

Form submissions (name, email, message) are sent to `/api/contact` and emailed to you via [Resend](https://resend.com).

1. Copy `.env.example` to `.env.local`
2. Sign up at [resend.com](https://resend.com) and get your API key
3. Set `RESEND_API_KEY=re_xxxxx` and `NOTIFY_EMAIL=your@email.com` (optional; defaults to your Gmail)
4. For testing, Resend’s free tier sends from `onboarding@resend.dev` to any email. For production, verify a domain and set `RESEND_FROM`.

## Scripts

- `npm run dev` — Start development server
- `npm run build` — Build for production
- `npm run start` — Start production server
