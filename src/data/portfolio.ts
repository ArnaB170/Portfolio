/**
 * ─────────────────────────────────────────────────────────────
 *  PORTFOLIO CONTENT — the only file you need to edit.
 * ─────────────────────────────────────────────────────────────
 *  • Any link left as "[ADD_LIVE_LINK]" / "[ADD_LINK]" (or empty)
 *    is hidden automatically, so the site never shows a broken link.
 *  • To use a real screenshot instead of the coded preview, drop a
 *    16:10 .webp in /public/projects and set `image: "/projects/x.webp"`.
 */

export type PreviewKind =
  | "meraki"
  | "citytrace"
  | "terrafusion"
  | "autoaudit"
  | "flight"
  | "stocks"
  | "redink";

export type Project = {
  slug: string;
  title: string;
  category: string;
  /** Optional — shown in the card meta row */
  year?: string;
  /** Matching GitHub repository name (if separate public repo exists) */
  repoName?: string;
  pitch: string;
  highlight: string;
  stack: string[];
  links: { live: string; github: string };
  preview: PreviewKind;
  /** Optional real screenshot path, e.g. "/projects/meraki.webp" */
  image?: string;
  /** Featured project spans the full grid width */
  featured?: boolean;
  caseStudy: {
    role: string;
    problem: string;
    architecture: string[];
    outcome: string;
  };
};

export type NavLink = { label: string; href: `#${string}` };

export type Social = {
  label: string;
  href: string;
  handle?: string;
  icon: "github" | "linkedin" | "codeforces";
};

export type SkillGroup = {
  title: string;
  icon: "languages" | "frontend" | "backend" | "ai";
  items: string[];
};

export type ExperienceItem = {
  role: string;
  org: string;
  period: string;
  description: string;
};

/* ───────────────────────────── Site ───────────────────────────── */

export const site = {
  name: "Arnab Sen",
  monogram: "AS",
  role: "Full-Stack Developer & AI Systems Builder",
  description:
    "Arnab Sen is a full-stack developer and AI systems builder based in Dhaka, Bangladesh — engineering fast, minimal web applications, AI-powered automation tools, and custom digital experiences.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://arnab-sen.vercel.app",
  location: "Dhaka, Bangladesh",
  timeZone: "Asia/Dhaka",
  email: "asarnab170@gmail.com",
  resume: "/resume.pdf",
  status: "Open to SWE roles & freelance builds",
  keywords: [
    "Arnab Sen",
    "Full-Stack Developer",
    "AI Systems",
    "Next.js Developer",
    "Freelance Web Developer Dhaka",
    "BRAC University",
    "TypeScript",
  ],
};

export const hero = {
  headline: "Arnab Sen",
  tagline: "Full-Stack Developer & AI Systems Builder.",
  sub: "Engineering fast, minimal web applications, AI-powered automation tools, and custom digital experiences.",
  subMuted: "Based in Dhaka, building for the web.",
  primaryCta: { label: "Explore Selected Work", href: "#work" },
};

export const navLinks: NavLink[] = [
  { label: "Work", href: "#work" },
  { label: "Stack", href: "#stack" },
  { label: "Experience", href: "#experience" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const socials: Social[] = [
  { label: "GitHub", href: "https://github.com/ArnaB170", handle: "ArnaB170", icon: "github" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/arnab-sen-9336a2333/",
    icon: "linkedin",
  },
  {
    label: "Codeforces",
    href: "https://codeforces.com/profile/Catacomb170",
    handle: "Catacomb170",
    icon: "codeforces",
  },
];

/* ─────────────────────────── 01 / Work ─────────────────────────── */

export const projects: Project[] = [
  {
    slug: "meraki-coffee-house",
    title: "Meraki Coffee House",
    category: "Freelance Commercial Build",
    year: "2026",
    repoName: "Meraki-coffee-shop",
    featured: true,
    pitch:
      "Minimalist, scroll-driven commercial website and brand identity built for a local coffee house.",
    highlight:
      "Engineered smooth scroll-driven visual pacing, responsive menu experience, and clean editorial typography.",
    stack: ["HTML/CSS", "JavaScript", "Scroll Motion", "UI/UX Branding"],
    links: {
      live: "https://meraki170.netlify.app/",
      github: "https://github.com/ArnaB170/Meraki-coffee-shop",
    },
    preview: "meraki",
    caseStudy: {
      role: "Design, brand identity & development",
      problem:
        "A local coffee house needed a web presence that felt as considered as the space itself — not a template, but a site where atmosphere and menu do the selling, and that works on the phones most customers actually use.",
      architecture: [
        "Dependency-light static build in HTML, CSS and vanilla JavaScript — nothing to maintain, nothing to break.",
        "Scroll-scrubbed hero video: playback is tied to scroll position, so the visitor sets the pace of the story.",
        "Menu presented as a lightweight popup layer, so customers browse items without leaving the page.",
        "Editorial type scale and brand identity designed alongside the build, then deployed on Netlify's global CDN.",
      ],
      outcome:
        "Shipped and live as the coffee house's public site: a fast, lightweight page that carries the brand, with no CMS or server for the owner to manage.",
    },
  },
  {
    slug: "citytrace",
    title: "CityTrace",
    category: "AI Civic-Tech Platform · Team Build",
    year: "2026",
    repoName: "Crafty_Thieves170",
    pitch:
      "AI-assisted civic transparency platform: a clickable 3D district, a permanent record of what was reported versus what was built, and an evidence-bound investigation layer.",
    highlight:
      "Gemini calls retry, fall back to a backup model, then to a deterministic rules engine — and every cited record ID is checked so invented sources never reach the user.",
    stack: ["Next.js", "TypeScript", "Supabase", "Gemini API", "React Three Fiber", "Vitest"],
    links: {
      live: "https://crafty-thieves.vercel.app/",
      github: "https://github.com/ArnaB170/Crafty_Thieves170",
    },
    preview: "citytrace",
    caseStudy: {
      role: "Team project — built for the AI Builders Summit",
      problem:
        "The same road gets reported broken again and again while project ledgers say the money was spent. The records exist, but they're scattered, so nobody can see where reports, budgets and actual progress fail to reconcile.",
      architecture: [
        "Next.js + TypeScript app with an interactive 3D district (React Three Fiber) linked to issue files, project ledgers and a money tracker.",
        "Citizen reports, status history and evidence persisted in Supabase (Postgres + Storage) so data survives serverless cold starts.",
        "One Gemini client: retries on overload, then a backup model, then a deterministic rules engine — the UI labels which engine answered.",
        "Risk scores computed by fixed rules, never by the model; cited record IDs are verified and an AI transparency log records every request.",
        "English / বাংলা reporting with AI photo pre-assessment, nearby-duplicate detection, and photo metadata stripped in the browser.",
      ],
      outcome:
        "A deployed, working prototype where every figure is computed from one shared dataset and every AI answer is traceable to its sources. Runs on fictional demonstration data.",
    },
  },
  {
    slug: "terrafusion-flameatlas",
    title: "TerraFusion / FlameAtlas",
    category: "NASA Space Apps Challenge 2026",
    year: "2026",
    repoName: "TerraFusion",
    pitch:
      "Microgravity combustion and spacecraft fire-safety platform featuring 3D Three.js flame & spacecraft simulators, live NASA DONKI space-weather tracking, and AI hazard assessment tools.",
    highlight:
      "Engineered interactive 3D combustion physics (GLSL flame shaders, 0g cool flames, spacecraft fire & solar EMP simulation) alongside ML risk models, FireGPT retrieval, and OpenAPI docs.",
    stack: ["Three.js", "Alpine.js", "Tailwind CSS", "NASA DONKI API", "OpenAPI / Swagger"],
    links: {
      live: "https://nasaterra.vercel.app",
      github: "https://github.com/ArnaB170/TerraFusion",
    },
    preview: "terrafusion",
    caseStudy: {
      role: "NASA Space Apps 2026 (Flame in Freefall) — full-stack & 3D build",
      problem:
        "Fire behaves differently in microgravity — flames form 0g blue spheres, hidden cool flames burn invisibly, and solar EMP events threaten spacecraft electronics. Crews and researchers need tools to simulate cabin fire hazards, spot research gaps, and surface NASA open-science data clearly.",
      architecture: [
        "Multi-page dashboard in HTML, Tailwind CSS, Alpine.js, GSAP, and Chart.js deployed on Vercel.",
        "Flame Lab 3D & Spacecraft Simulator in Three.js with custom GLSL flame shaders, O₂/soot drift, infrared cool-flame vision, modular spacecraft fire spread, and solar EMP failover.",
        "Live NASA DONKI solar flare API integration with offline snapshot fallback, powering Solar Flare Watch and 3D Earth magnetosphere impact views.",
        "Flammability Material Risk Ranker, Gaussian Process Gravity Gap-Filler, Invisible Flame Radar classifier, FireGPT citation assistant, and interactive OpenAPI/Swagger docs.",
      ],
      outcome:
        "Delivered for NASA Space Apps Challenge 2026 as a live, interactive web platform combining 3D microgravity fire simulations, live space-weather data, and explorable OpenAPI documentation.",
    },
  },
  {
    slug: "autoaudit",
    title: "AutoAudit",
    category: "AI Finance Automation Tool",
    repoName: "auto-audit",
    pitch:
      "Automated receipt and event billing verification platform built for the BRAC University Computer Club Finance Department.",
    highlight:
      "Implemented multi-key Gemini Vision API rotation to cross-check itemized receipts against institutional OCA formatting and calculation rules.",
    stack: ["Python", "Gemini Vision API", "JavaScript", "Render"],
    links: {
      live: "https://auto-audit-srht.onrender.com",
      github: "https://github.com/ArnaB170/auto-audit",
    },
    preview: "autoaudit",
    caseStudy: {
      role: "Built for the BUCC Finance Department",
      problem:
        "Every event bill and receipt the club submits has to match the university's OCA formatting and arithmetic rules. Checking them line by line was slow, repetitive, and easy to get wrong at the busiest point of event season.",
      architecture: [
        "Lightweight web front end for uploading receipts and billing documents.",
        "Python service on Render that sends each document to Gemini Vision and extracts itemized line data.",
        "Rotation across multiple API keys, a background audit queue, and a backup model when the primary is busy.",
        "Rule checks for OCA formatting and calculations; every result records which model audited the receipt.",
      ],
      outcome:
        "Turns a manual line-by-line audit into a review of flagged exceptions, so the finance team spends its time on the items that actually need a human decision.",
    },
  },
  {
    slug: "offline-ai-flight-surgeon",
    title: "Offline AI Flight Surgeon",
    category: "AI Web Prototype",
    pitch:
      "Resilient AI medical decision-support web prototype engineered for zero-connectivity environments.",
    highlight:
      "Designed a distraction-free, high-clarity triage interface optimized for speed and low-latency guidance.",
    stack: ["Next.js", "React", "Tailwind CSS", "Vercel"],
    links: {
      live: "https://offline-ai-flight-surgeon-dd75fml5b-arnab-50dc.vercel.app/",
      github: "https://github.com/ArnaB170",
    },
    preview: "flight",
    caseStudy: {
      role: "Product design & front-end engineering",
      problem:
        "In remote or isolated environments, medical guidance can't wait on a network round trip — and under stress, every extra element on screen costs time.",
      architecture: [
        "Next.js + React prototype built around a zero-connectivity assumption.",
        "Linear triage flow: one decision per screen, large targets, high-contrast type.",
        "Tailwind CSS design system tuned for legibility over decoration.",
        "Deployed on Vercel as a shareable, testable prototype.",
      ],
      outcome:
        "A working prototype that demonstrates the interaction model: fast, unambiguous triage steps with guidance that doesn't depend on connectivity.",
    },
  },
  {
    slug: "live-stock-market-simulator",
    title: "Live Stock Market Simulator",
    category: "Real-Time Event Web App",
    repoName: "stock-simulator",
    pitch:
      "Interactive real-time stock trading simulator with a live multi-user leaderboard deployed for a university campus event.",
    highlight:
      "Powered live price ticks, portfolio tracking, and instant leaderboard sync under concurrent event traffic.",
    stack: ["Next.js", "Firebase", "Tailwind CSS", "Vercel"],
    links: {
      live: "https://stock-simulator-rouge-phi.vercel.app",
      github: "https://github.com/ArnaB170/stock-simulator",
    },
    preview: "stocks",
    caseStudy: {
      role: "Full-stack developer",
      problem:
        "A campus event needed a trading game that a room full of participants could play at the same time, with prices and rankings that everyone sees move together.",
      architecture: [
        "Next.js client for trading, portfolio and leaderboard views.",
        "Firebase real-time listeners pushing price ticks and portfolio state to every connected player.",
        "Leaderboard kept in sync across clients as trades land.",
        "Hosted on Vercel for the event.",
      ],
      outcome:
        "Ran live at the event with concurrent players, keeping prices, portfolios and the leaderboard in sync for everyone in the room.",
    },
  },
  {
    slug: "red-ink-drift",
    title: "Red Ink Drift",
    category: "Browser Arcade Game",
    year: "2026",
    repoName: "Red_Ink_Drift",
    pitch:
      "Arcade survival game where you're a runaway, rocket-powered grading pen circling wrong answers on an endless exam sheet.",
    highlight:
      "Zero-dependency vanilla JavaScript on HTML5 Canvas, with every sound synthesized live through the Web Audio API and touch controls tuned for phones.",
    stack: ["JavaScript", "HTML5 Canvas", "Web Audio API", "Tailwind CSS"],
    links: {
      live: "https://arnab170.github.io/Red_Ink_Drift/",
      github: "https://github.com/ArnaB170/Red_Ink_Drift",
    },
    preview: "redink",
    caseStudy: {
      role: "Solo — game design & development",
      problem:
        "Build an arcade game that's instantly playable on any device — no install, no build step — and feels just as good with a thumb on a phone as with a keyboard.",
      architecture: [
        "Single-file vanilla JavaScript game loop rendering to HTML5 Canvas.",
        "Loop-closure detection: enclosing an answer with your ink trail grades it and dissolves the loop; crossing wet ink without enclosing anything crashes you.",
        "Hazards with telegraphed behaviour — patrolling erasers, steering-lock white-out puddles, and a coffee-spill event every 60 seconds.",
        "Procedural notebook paper and fully procedural audio via the Web Audio API — no image or sound assets.",
        "Responsive touch controls, with the boost button placed bottom-left for left-thumb reach.",
      ],
      outcome:
        "Live on GitHub Pages and playable on desktop, mobile and tablet with no dependencies to install.",
    },
  },
];

/* ─────────────────────── 02 / Stack & Capabilities ─────────────────────── */

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    icon: "languages",
    items: ["TypeScript", "JavaScript", "Java", "Python", "C++", "SQL", "PHP"],
  },
  {
    title: "Frontend",
    icon: "frontend",
    items: ["Next.js", "React", "Tailwind CSS", "Framer Motion", "HTML5 / CSS3"],
  },
  {
    title: "Backend & Data",
    icon: "backend",
    items: ["Node.js", "Express", "Supabase", "Firebase", "MySQL / MariaDB", "MongoDB", "REST & OpenAPI"],
  },
  {
    title: "AI & Deployment",
    icon: "ai",
    items: ["Gemini API", "Multi-Model AI Workflows", "Git / GitHub", "Vercel", "Netlify", "Render"],
  },
];

/* ─────────────────────────── 03 / Experience ─────────────────────────── */

export const experience: ExperienceItem[] = [
  {
    role: "Freelance Full-Stack Web Developer",
    org: "Independent",
    period: "2026 — Present",
    description:
      "Designing and shipping custom commercial websites, brand identities, and interactive web builds for local businesses.",
  },
  {
    role: "Senior Executive, Finance Department",
    org: "BRAC University Computer Club (BUCC)",
    period: "2025 — Present",
    description:
      "Auditing event budgets and institutional bills, preparing sponsorship decks, and building internal automation tools like AutoAudit.",
  },
  {
    role: "B.Sc. in Computer Science & Engineering",
    org: "BRAC University, Dhaka",
    period: "2024 — Present",
    description:
      "Preparing undergraduate thesis in Cybersecurity & AI; IEEE Student Member; competitive programmer on Codeforces (Catacomb170).",
  },
];

/* ───────────────────────────── 04 / About ───────────────────────────── */

export const about = {
  lead: "I learn by shipping.",
  bio: [
    "Most of what I know about software came from putting real things in front of real people — a coffee house's website, a finance tool built for my university club, a trading simulator that had to hold up during a live campus event.",
    "I care about what people feel on the front end — pacing, typography, how fast an interface answers — and just as much about the backend and AI systems underneath that keep it reliable.",
    "Away from client work, I'm on Codeforces, sharpening the problem-solving habits that keep my engineering clean.",
  ],
  facts: [
    { label: "Location", value: "Dhaka, BD" },
    { label: "Focus", value: "Full-Stack & AI Systems" },
    { label: "Competitive Coding", value: "Codeforces", href: "https://codeforces.com/profile/Catacomb170" },
    { label: "Philosophy", value: "Build first, refine relentlessly" },
  ] as { label: string; value: string; href?: string }[],
};

/* ─────────────────────────── 05 / Contact ─────────────────────────── */

export const contact = {
  headline: "Have a project in mind or an engineering role to discuss?",
  sub: "Tell me what you're building, what's in the way, and when you'd like it live.",
  web3formsAccessKey: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "",
};

export const footer = {
  copyright: `© ${new Date().getFullYear()} Arnab Sen. Built with Next.js & Tailwind CSS.`,
};
