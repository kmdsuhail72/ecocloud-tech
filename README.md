# Ecocloud Tech — Enterprise Cloud Services Website

A static, production-ready corporate website for **Ecocloud Tech**, built with **Astro**, **React**, **TypeScript**, **Tailwind CSS**, and **Three.js / React Three Fiber**.

## Tech Stack

- **Astro 5** (Static Site Generation, zero-backend HTML output)
- **React 18 + TypeScript** (Interactive 3D hero, mega-menu navigation, mobile drawer, contact form)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Three.js + React Three Fiber + Drei** (Interactive 3D cloud scene with WebGL & `prefers-reduced-motion` fallback)
- **Lucide React** (Accessible vector iconography)
- **@astrojs/sitemap** (Automatic `sitemap-index.xml` generation)

## Project Structure

```text
ecocloud/
├── public/
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── case-studies/      # Reference architecture preview cards
│   │   ├── contact/           # Static-compatible ContactForm.tsx
│   │   ├── credibility/       # TrustSection.astro (controlled by credentials.ts)
│   │   ├── hero/              # HeroSection.astro & CloudScene.tsx (Three.js)
│   │   ├── layout/            # Navbar.tsx (mega menus + mobile drawer) & Footer.astro
│   │   ├── sections/          # DevOps pipeline, Security, FinOps, Impact & Process
│   │   ├── services/          # ServiceLifecycle.astro & CapabilitiesGrid.astro
│   │   └── ui/                # EcoCloudLogo.tsx
│   ├── config/
│   │   ├── credentials.ts     # Visibility flags for verified badges/logos/metrics
│   │   ├── navigation.ts      # Navbar links & 3 mega-menu definitions
│   │   └── site.ts            # Brand, domain, contact, social & form endpoint config
│   ├── content/
│   │   ├── caseStudies.ts     # 5 illustrative Reference Architectures
│   │   ├── industries.ts      # 6 industry verticals
│   │   ├── resources.ts       # 6 technical guides + FAQs
│   │   ├── services.ts        # Lifecycle stages, 12 capabilities, 8 AWS categories
│   │   └── solutions.ts       # Core & business cloud solutions
│   ├── layouts/
│   │   └── BaseLayout.astro   # SEO, Open Graph, JSON-LD, fonts & page shell
│   ├── pages/                 # All static routes + dynamic /resources/[slug]/
│   └── styles/
│       └── global.css         # Design tokens, glassmorphism & reduced-motion rules
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:4321` in your browser.

## Production Build & Preview

```bash
npm run build
npm run preview
```

`npm run build` runs `astro check` (TypeScript & Astro diagnostics) followed by `astro build`, outputting static files to `dist/`.

## Pre-Launch Configuration Checklist

1. **Production Domain:** Update `site` in `astro.config.mjs`, `domain` in `src/config/site.ts`, and `Sitemap:` URL in `public/robots.txt`.
2. **Contact & Social Details:** Update `contact` (`email`, `phone`, `officeLocation`, `formEndpoint`) and `social` in `src/config/site.ts`.
   - When `formEndpoint` is `null`, the contact form transparently opens a pre-filled `mailto:` draft.
   - To enable direct API submission on static hosting, set `formEndpoint` to a Formspree, Web3Forms, or AWS API Gateway endpoint.
3. **Verified Credentials:** Keep `show*` flags in `src/config/credentials.ts` set to `false` until partner tiers, certifications, client logos, testimonials, or metrics are formally verified.
4. **Legal Pages:** Update effective dates and jurisdiction details in `src/pages/privacy-policy.astro` and `src/pages/terms.astro`.

## Static Hosting Deployment

Upload the contents of `dist/` to any static host:

- **Amazon S3 + CloudFront:** Sync `dist/` to an S3 bucket (`aws s3 sync dist/ s3://your-bucket --delete`), configure CloudFront OAC, attach an ACM TLS certificate for HTTPS, and set `Cache-Control: public, max-age=31536000, immutable` for `/_astro/*` assets and `max-age=0, must-revalidate` for `*.html`.
- **AWS Amplify Hosting:** Connect your repository with build command `npm run build` and output directory `dist`.
- **Netlify / Vercel:** Set build command `npm run build` and publish/output directory `dist`.

