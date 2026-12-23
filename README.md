# SNA Digital

Business portfolio for **SNA Digital** — the freelance full-stack web development studio of **Nadeem Shaikh** (Goregaon West, Mumbai).

**Live site:** https://sna-digital.vercel.app/

## Features

- **Dark / light theme** with a circular view-transition reveal and no initial flash
- **Build-time prerendering** (`scripts/prerender.js`) for SEO and AI crawlers, including `FAQPage` JSON-LD and auto-generated `/llms.txt`
- **Airtable-backed Projects section** shared across build-time prerendering, `/api/projects`, and local dev
- **Serverless contact form** via `/api/contact` (EmailJS REST API with server-side input validation)
- **Performance optimizations**: lazy hydration for below-the-fold sections, session-gated preloader, and idle-deferred GA4 tracking
- **Custom 404 page** matching the main site theme

## Tech Stack

- React 19, Vite 8, Tailwind CSS v4
- Framer Motion, GSAP (`Preloader`), Lenis smooth scrolling
- Lucide React & React Icons, React GA4
- Vercel Serverless Functions (`/api/projects`, `/api/contact`)
- Airtable API & EmailJS REST API
- Oxlint for linting

## Project Structure

```text
api/              Vercel serverless functions (contact.js, projects.js)
lib/              Shared Airtable projects loader
scripts/          Build-time SSR prerender & llms.txt generator
public/           Favicons, OG image, robots.txt, sitemap.xml
src/
  components/     Nav, cursor, theme toggle, WhatsApp FAB, section components
  data/           Single source of truth for FAQs (UI, JSON-LD, llms.txt)
  hooks/          Theme and animation hooks
  pages/          Custom 404 page
  utils/          Viewport-based lazy loading helper
```

## Environment Variables

Configure these locally in `.env` and in Vercel Project Settings:

| Variable | Purpose |
| --- | --- |
| `AIRTABLE_PAT` | Airtable personal access token for reading projects |
| `AIRTABLE_BASE_ID` | Airtable base ID containing the `projects` table |
| `EMAILJS_SERVICE_ID` | EmailJS service ID for `/api/contact` |
| `EMAILJS_TEMPLATE_ID` | EmailJS template ID for contact notifications |
| `EMAILJS_PUBLIC_KEY` | EmailJS public key |
| `EMAILJS_PRIVATE_KEY` | EmailJS private key (server-side only) |
| `VITE_GA_MEASUREMENT_ID` | Optional Google Analytics 4 measurement ID |

## Local Development

```bash
npm install
npm run dev       # Starts Vite dev server with /api/* middleware and 404 handling
npm run lint      # Runs oxlint
npm run build     # Client build + SSR prerender + dist/llms.txt
npm run preview   # Previews the production build locally
```
