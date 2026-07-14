# Al Umar Trading Website

Premium corporate lead-generation website for Al Umar Trading, an international scrap trading and recycling company with offices in Dubai, Mumbai, and the USA.

## Tech Stack

- Next.js App Router
- React and TypeScript
- Tailwind CSS
- Framer Motion
- Lucide Icons
- React Hook Form and Zod
- Cloudflare Turnstile-ready contact form
- Nodemailer backend email API

## Features

- Full responsive corporate homepage
- Sticky navigation with dark mode support
- Full-screen industrial hero with conversion CTAs
- Trust badges, process timeline, material categories, industries, and sustainability sections
- Animated global trade map with Dubai, Mumbai, and USA office selector
- Count-up business metrics and testimonial slider
- Certificate and brochure download placeholders
- Validated inquiry form with loading, success, and error states
- Floating WhatsApp and sticky quote CTA
- GA4 and Microsoft Clarity placeholders
- SEO metadata, Open Graph, Twitter cards, schema markup, sitemap, and robots
- Dockerfile and Vercel-ready configuration

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Environment Variables

Copy `.env.example` to `.env.local` and update the values:

```bash
cp .env.example .env.local
```

Required for email delivery:

- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_SECURE`
- `SMTP_USER`
- `SMTP_PASS`
- `INQUIRY_TO_EMAIL`
- `INQUIRY_FROM_EMAIL`

Optional integrations:

- `NEXT_PUBLIC_GA_ID`
- `NEXT_PUBLIC_CLARITY_ID`
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY`
- `TURNSTILE_SECRET_KEY`

If Turnstile variables are omitted, the form still validates and sends through the secure backend. If SMTP variables are omitted, the API returns a configuration error instead of silently dropping inquiries.

## Production

Build locally:

```bash
npm run build
```

Start production server:

```bash
npm run start
```

Docker:

```bash
docker build -t al-umar-trading .
docker run -p 3000:3000 --env-file .env.local al-umar-trading
```

## Future Expansion

The project is structured around reusable sections and shared data files so it can later support admin dashboards, blog, careers, supplier and buyer portals, multilingual content, CMS integrations, CRM workflows, analytics dashboards, and live chat.
