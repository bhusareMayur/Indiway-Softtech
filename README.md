# Indiway Softtech — Corporate & Portfolio Website

A complete, modern, fully responsive corporate portfolio website for **Indiway Softtech**, a service-based IT and software development company. Built with an orange & green brand system, centralized dummy data, and a lead-capture contact form.

## 1. Project Overview & Tech Stack

| Layer | Technology |
|---|---|
| UI Framework | React 18 (Vite) |
| Routing | React Router DOM |
| Styling | Tailwind CSS |
| Icons | Lucide React |
| Language | JSX (JavaScript) pages/components inside a Vite + TypeScript shell |

### Pages & Routes

| Route | Page |
|---|---|
| `/` | Home — hero, metrics strip, services overview, featured portfolio, delivery process, testimonials, CTA banner |
| `/services` | Services — 6 detailed service breakdowns, 3 engagement models, FAQ accordion |
| `/work` | Portfolio — filterable project grid |
| `/work/:slug` | Case study detail — overview, challenge, solution, tech stack, key metrics, prev/next navigation |
| `/about` | About — story, mission & vision, differentiators, team grid |
| `/contact` | Contact — validated lead form, contact cards, embedded Google Map |
| `/privacy-policy` | Privacy Policy (starter template) |
| `/terms` | Terms of Service (starter template) |
| `*` | 404 Not Found |

## 2. Prerequisites

- **Node.js v18+** (check with `node -v`)
- **npm** (bundled with Node) or **yarn**

## 3. Local Startup Instructions (Step-by-Step)

1. **Clone or extract the repository** and open the project directory:
   ```bash
   cd indiway-softtech
   ```
2. **Install all dependencies:**
   ```bash
   npm install
   ```
3. **Create your environment file** by copying the example and updating contact variables if needed:
   ```bash
   cp .env.example .env
   ```
4. **Start the development server:**
   ```bash
   npm run dev
   ```
   Then open **http://localhost:5173** in your browser.

## 4. Folder Structure

```
indiway-softtech/
├── public/
│   ├── favicon.svg          # Brand favicon (replace with client favicon)
│   └── assets/              # Drop the real client logo here (logo.png / logo.svg)
├── src/
│   ├── data/
│   │   └── siteData.js      # ALL dummy text, metrics, services, projects, team,
│   │                        # testimonials, FAQs, contact info & image URLs live here
│   ├── components/
│   │   ├── Logo.jsx         # Geometric SVG logo + wordmark (swap for real logo)
│   │   ├── SafeImage.jsx    # Image with skeleton loader & error fallback
│   │   ├── Icon.jsx         # Renders Lucide icons by name from siteData
│   │   ├── SectionHeading.jsx
│   │   ├── Navbar.jsx       # Sticky glassmorphism nav + mobile slide-out drawer
│   │   ├── Footer.jsx       # Dark multi-column footer
│   │   └── WhatsAppButton.jsx # Floating green quick-chat button
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Services.jsx
│   │   ├── Work.jsx
│   │   ├── CaseStudy.jsx    # /work/:slug detail page
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── PrivacyPolicy.jsx
│   │   ├── Terms.jsx
│   │   └── NotFound.jsx
│   ├── App.tsx              # Router setup + scroll-to-top on route change
│   ├── main.tsx
│   └── index.css
├── .env.example             # Copy to .env and fill in client values
├── index.html
├── tailwind.config.js
└── vite.config.ts
```

## 5. Customization Guide

### Replace all dummy data

Open **`src/data/siteData.js`** — every section is marked with a
`// TODO: REPLACE WITH CLIENT DATA` comment. Update in minutes without touching
any React component:

- **Brand summary, tagline & description** → `brand`
- **Metrics** (150+ projects, 8+ years, etc.) → `metrics`
- **Navigation & footer links** → `navLinks`, `footerLinks`
- **All 6 services** (titles, overviews, deliverables, tech stacks, ideal clients) → `services`
- **Portfolio projects & case studies** (covers, challenges, solutions, key metrics) → `projects`
- **Delivery process steps** → `processSteps`
- **Testimonials** → `testimonials`
- **About story, mission, vision, differentiators** → `about`
- **Team members & LinkedIn links** → `team`
- **FAQs** → `faqs`
- **Contact details, service & budget dropdown options, office hours** → `contact`
- **Image URLs** (Unsplash dummies) → `images`

The site reads `VITE_APP_NAME`, `VITE_CONTACT_EMAIL`, `VITE_CONTACT_PHONE` and
`VITE_WHATSAPP_NUMBER` from `.env`, so updating those four values instantly
updates the brand name, contact cards and WhatsApp link everywhere.

### Replace the logo

1. Place the real client logo at **`public/assets/logo.png`** (or `logo.svg`).
2. Open **`src/components/Logo.jsx`** and follow the inline comment: replace the
   `<LogoMark />` SVG with the provided one-line `<img src="/assets/logo.png" ... />`
   snippet. Also drop a matching `public/favicon.svg` if the client has one.

### Connect a live contact form (Web3Forms / Formspree)

1. Create a free form access key at [Web3Forms](https://web3forms.com) (or use a
   Formspree endpoint — a one-line change in `src/pages/Contact.jsx`).
2. Put the key in `.env`:
   ```env
   VITE_FORM_ACCESS_KEY="your-web3forms-access-key"
   ```
3. Restart the dev server. While the key is blank, the form shows a clean
   **simulated confirmation** (demo mode) — with a key set, submissions are
   emailed directly to the client's inbox.

### Point the embedded map

Set `VITE_GOOGLE_MAPS_EMBED_URL` in `.env` to any Google Maps "Embed a map" URL
for the client's office location.

## 6. Production Build & Deployment

### Build & preview locally

```bash
npm run build     # outputs static site to dist/
npm run preview   # serves dist/ locally to verify the production build
```

### Deploy to Vercel

1. Push the project to GitHub/GitLab and import it at [vercel.com/new](https://vercel.com/new).
2. Vercel auto-detects Vite. Framework preset: **Vite**; build command `npm run build`; output directory `dist`.
3. For SPA routing, add a rewrite — either a `vercel.json`:
   ```json
   { "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
   ```
   (Vite projects on Vercel include this by default.)
4. Add every `VITE_*` variable from `.env` under **Project Settings → Environment Variables**.

### Deploy to Netlify

1. Import the repo at [app.netlify.com](https://app.netlify.com) or use the Netlify CLI.
2. Build command: `npm run build` · Publish directory: `dist`.
3. **Required SPA rewrite** so routes like `/work/:slug` work — create
   `public/_redirects` (or `netlify.toml`) with:
   ```
   /*  /index.html  200
   ```
4. Add every `VITE_*` variable under **Site settings → Environment variables** and redeploy.
