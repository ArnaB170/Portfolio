# Arnab Sen — Portfolio

Dark, monochrome, architectural portfolio built with **Next.js (App Router), TypeScript, Tailwind CSS v4, Framer Motion and Lucide React**.

All content — projects, links, skills, experience, bio — lives in **`src/data/portfolio.ts`**. Edit that one file and the whole site updates.

---

## 1. Run it locally

Requires Node.js 20.9+.

```bash
cd arnab-portfolio
npm install
cp .env.example .env.local      # then paste your Web3Forms key into it
npm run dev                     # http://localhost:3000
```

Before deploying, add your résumé as **`public/resume.pdf`** (the nav "Resume" button links to it).

### Or scaffold fresh with create-next-app

If you'd rather start from the official template and drop this code in:

```bash
npx create-next-app@latest arnab-portfolio --typescript --tailwind --app --src-dir --import-alias "@/*" --use-npm --no-eslint
cd arnab-portfolio
npm install framer-motion lucide-react

# remove template files that this project replaces
rm -f src/app/favicon.ico src/app/page.module.css

# then copy this project's src/ and public/ folders over the generated ones,
# plus next.config.ts and .env.example
cp .env.example .env.local
npm run dev
```

---

## 2. Contact form (Web3Forms — no backend)

1. Go to <https://web3forms.com>, enter `arnab.sen@g.bracu.ac.bd`, and the access key arrives by email.
2. Put it in `.env.local`:
   ```
   NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your-key-here
   ```
3. Add the same variable in Vercel (step 3). Until a key is set, the form shows a friendly "email me directly" message instead of failing silently.

The key is designed by Web3Forms to be public, so exposing it in the browser is expected.

---

## 3. Deploy to Vercel

**Option A — GitHub (recommended)**

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/ArnaB170/portfolio.git
git push -u origin main
```

Then on <https://vercel.com/new> → import the repo → add environment variables:

| Name | Value |
| --- | --- |
| `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` | your Web3Forms key |
| `NEXT_PUBLIC_SITE_URL` | your final URL, e.g. `https://arnab-sen.vercel.app` |

→ **Deploy**. Every push to `main` redeploys automatically.

**Option B — Vercel CLI**

```bash
npm i -g vercel
vercel login
vercel                                   # first deploy, creates the project
vercel env add NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY
vercel env add NEXT_PUBLIC_SITE_URL
vercel --prod
```

`NEXT_PUBLIC_SITE_URL` drives canonical URLs, Open Graph tags and the sitemap — set it to whatever domain you end up on.

---

## 4. Updating content

Everything is in `src/data/portfolio.ts`:

- **Links still pending** — `[ADD_LIVE_LINK]` (AutoAudit, Stock Simulator) and `[ADD_LINK]` (LinkedIn). Anything still a placeholder is **hidden automatically**, so there are never broken buttons. Replace the placeholder with a URL and the button appears.
- **Real screenshots** — save a 16:10 image (1600×1000 works well) as `public/projects/<name>.webp`, then add `image: "/projects/<name>.webp"` to that project. It replaces the coded preview inside the browser frame.
- **Featured project** — `featured: true` makes a card span the full grid width (currently Meraki).
- **Case studies** — each project's `caseStudy` (role, problem, architecture steps, outcome) feeds the slide-over drawer.
- **Projects order** — order in the array = order on the page. The non-featured cards alternate 7/5 and 5/7 column widths on desktop.

---

## 5. What's included

- Sticky glass nav with active-section underline and slide-down mobile menu
- Hero with faint masked grid, live "available" badge, magnetic primary CTA, one-click email copy + toast
- Bento project grid: browser-frame previews, cursor-tracking border spotlight, case-study drawer (focus-trapped, Esc to close, scroll-locked)
- 4-column stack grid with hairline dividers (no progress bars)
- Hairline experience timeline, about split with quick-facts card
- Web3Forms contact form: inline validation, honeypot, loading and sent states
- SEO: metadata, generated Open Graph + Twitter images, `AS` SVG favicon + Apple icon, `robots.txt`, `sitemap.xml`, Person JSON-LD
- Accessibility: semantic landmarks, skip link, visible focus rings, keyboard-navigable drawer and menu, `prefers-reduced-motion` respected everywhere
- Motion uses only `transform` and `opacity`

## File structure

```
.
├── .env.example
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── tsconfig.json
├── public/
│   └── resume.pdf                 ← add this
└── src/
    ├── app/
    │   ├── layout.tsx             fonts, metadata, skip link
    │   ├── page.tsx               section composition + JSON-LD
    │   ├── globals.css            design tokens (Tailwind v4 @theme)
    │   ├── icon.svg               AS monogram favicon
    │   ├── apple-icon.tsx
    │   ├── opengraph-image.tsx
    │   ├── twitter-image.tsx
    │   ├── robots.ts
    │   ├── sitemap.ts
    │   └── not-found.tsx
    ├── components/
    │   ├── Navbar.tsx  Hero.tsx  Work.tsx  Stack.tsx
    │   ├── Experience.tsx  About.tsx  Contact.tsx  Footer.tsx
    │   ├── ProjectCard.tsx  ProjectPreview.tsx  CaseStudyDrawer.tsx
    │   ├── SpotlightCard.tsx  Magnetic.tsx  Reveal.tsx  SectionHeading.tsx
    │   ├── CopyEmailButton.tsx  ContactForm.tsx  LocalTime.tsx
    │   ├── Icons.tsx  Providers.tsx
    │   └── previews/              coded UI previews per project
    ├── data/
    │   └── portfolio.ts           ← all content
    └── lib/
        ├── og.tsx  styles.ts  useCopyToClipboard.ts  utils.ts
```
