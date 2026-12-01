# MircoDev — SaaS & AI Product Engineer Portfolio

Personal engineering portfolio built with **Next.js 14 (App Router)**, **TypeScript**, and **Tailwind CSS**, positioned for **technical recruiters (LinkedIn / Braintrust)** and **B2B software clients**.

## Highlights

- **Clear Positioning:** `SaaS & AI Product Engineer` focused on Multi-Tenant SaaS, Mobile Apps, Microsoft Azure, Supabase, Backend Security, and Production Operations (Care Plans).
- **Bilingual (ES / EN):** Instant language switcher in the header plus `?lang=en` / `?lang=es` URL support for international recruiters and LATAM clients.
- **Accessible & Modern UI:** Semantic landmarks, keyboard navigation, accessible FAQ disclosure, and blur/submit validation (`aria-invalid`, `aria-describedby`, honeypot spam guard).
- **Real Contact Endpoint (`/api/contact`):** Server-side validation supporting webhook delivery (`CONTACT_WEBHOOK_URL`, e.g., n8n) or Resend (`RESEND_API_KEY`), with a pre-filled `mailto:` / WhatsApp fallback when unconfigured.

## Tech Stack

- **Framework:** Next.js 14.2.4, React 18, TypeScript 5
- **Styling:** Tailwind CSS 3.4, custom dark-mode theme
- **Animations & UI:** Framer Motion, Swiper, tsParticles, Lucide React

## Getting Started

```bash
npm install
npm run dev
```

### Optional Contact Delivery Environment Variables

Create a `.env.local` file if you want `/api/contact` to deliver messages automatically:

```env
# Option 1: Forward submissions to an n8n / automation webhook
CONTACT_WEBHOOK_URL=https://your-n8n-instance/webhook/contact

# Option 2: Send emails via Resend
RESEND_API_KEY=re_xxxxxxxxx
CONTACT_TO_EMAIL=you@domain.com
CONTACT_FROM_EMAIL=Portfolio Contact <onboarding@resend.dev>
```

## Verification

```bash
npm run lint
npm run build
```

## Author

- **Mirco Calle** — [LinkedIn](https://www.linkedin.com/in/mirco-calle) · [GitHub](https://github.com/mirco-calle)
