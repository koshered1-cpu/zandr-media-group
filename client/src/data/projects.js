export const PROJECTS = [
  {
    id: 'koshered',
    num: '01',
    title: 'The KosherEd Site',
    tagline: 'Objective kashrus consumer education & two-stage AI research platform.',
    categories: ['fullstack', 'ai'],
    featured: true,
    repo: 'koshered1-cpu/koshered-website',
    deploy: 'Vercel + Render + MongoDB Atlas',
    stack: ['React', 'Vite', 'Express/Node', 'MongoDB Atlas', 'Google Drive API', 'YouTube API', 'Gemini AI', 'Serper'],
    summary: 'Built for KosherEd ("Be An Educated Consumer"), this full-stack platform surfaces technical metzius and primary halachic chaburos without editorial bias—empowering consumers to ask informed shailos.',
    highlights: [
      'Pulls live .docx & Google Docs chaburos from Drive via mammoth + DOMPurify sanitization',
      'Syncs @KosherEd YouTube recordings and powers /events & /api/announcements via MongoDB Atlas',
      'Ask KosherEd AI widget: 2-stage retrieval across Drive/YouTube + parallel Serper search of 8 kashrus agencies',
      'Hardened with Helmet, strict CORS, rate limiting, and zero-IAM-role Viewer-only service account'
    ],
    archNodes: [
      { layer: 'Client', tech: 'React + Vite (Vercel)', detail: 'Responsive reader, YouTube hub, /events & Ask KosherEd AI drawer' },
      { layer: 'API & Security', tech: 'Node.js / Express (Render)', detail: 'Helmet, strict CORS, rate limiting, Drive folder-parent verification' },
      { layer: 'Data & AI', tech: 'Drive + MongoDB + Gemini', detail: 'mammoth + DOMPurify, MongoDB Atlas CRUD, 8-agency Serper RAG' }
    ]
  },
  {
    id: 'klal-wire',
    num: '02',
    title: 'The Klal Wire',
    tagline: 'Live Yeshivish news aggregator scraping 13+ sites with AI synthesis & sponsor placements.',
    categories: ['fullstack', 'ai', 'backend'],
    featured: false,
    repo: 'koshered1-cpu/klal-wire • zandrmedia-bot/Klal-wire',
    deploy: 'Vercel + Render (FastAPI)',
    stack: ['React', 'Vite', 'Vercel', 'Python FastAPI', 'SQLite', 'gemini-3.5-flash-lite', 'Render'],
    summary: 'A live news aggregation platform split across Vercel (klal-wire.vercel.app) and Render (klal-wire.onrender.com)—monitoring 13+ community sources, synthesizing 4–7 paragraph briefings with Gemini, and featuring custom KLAL WIRE branding with sponsor ads.',
    highlights: [
      'Decoupled production deploy: React/Vite frontend on Vercel (klal-wire.vercel.app) + FastAPI backend on Render (klal-wire.onrender.com)',
      'Scrapes 13+ community sites into SQLite (klal_wire.db) and rewrites 4–7 paragraph articles via gemini-3.5-flash-lite',
      'Custom KLAL WIRE branding with integrated ad placements for OU Israel, Skyline, and Darchei Torah',
      'Hardened with per-IP rate limiting, X-Admin-Token, SSRF checks, and restricted CORS'
    ],
    archNodes: [
      { layer: 'Frontend', tech: 'React + Vite (Vercel)', detail: 'klal-wire.vercel.app with custom KLAL WIRE branding & sponsor ads' },
      { layer: 'Backend', tech: 'Python FastAPI (Render)', detail: 'klal-wire.onrender.com • 13+ scrapers, SSRF guard, rate limiting & X-Admin-Token' },
      { layer: 'AI & Storage', tech: 'Gemini 3.5 Flash Lite + SQLite', detail: '4–7 paragraph synthesis persisted in klal_wire.db' }
    ]
  },
  {
    id: 'ny-tlv',
    num: '03',
    title: 'NY–TLV Corridor',
    tagline: 'Shabbos-observant JFK/EWR ↔ TLV flight request portal & automated fare-alert engine.',
    categories: ['fullstack', 'backend'],
    featured: false,
    repo: 'koshered1-cpu/ny-ben-gurion-corridor',
    deploy: 'Vercel + Render (Express)',
    stack: ['Vercel Proxy', 'Node.js', 'Express', 'SQLite', 'node-cron', 'nodemailer'],
    summary: 'Live Shabbos- and Yom Tov-observant flight portal for the JFK / EWR ↔ TLV corridor, pairing a Vercel frontend (with /api/* proxying and custom mobile home-screen icon) with a Render Express + SQLite backend.',
    highlights: [
      'Vercel frontend proxies /api/* via vercel.json, includes right-click/DevTools deterrent, and ships a custom mobile home-screen icon',
      'Streamlined "Request This Flight" flow validating Shabbos & Yom Tov departure/arrival windows',
      'Automated node-cron low-fare monitoring sending alerts via nodemailer (noreply@nytlvcorridor.com)',
      'Backed by SQLite (corridor.db) on Render (ny-ben-gurion-corridor.onrender.com)'
    ],
    archNodes: [
      { layer: 'Frontend', tech: 'Vercel + vercel.json Proxy', detail: 'Proxies /api/*, mobile home-screen icon, DevTools deterrent & Request This Flight UI' },
      { layer: 'Scheduler', tech: 'Express + node-cron (Render)', detail: 'ny-ben-gurion-corridor.onrender.com • automated fare checks & Shabbos filtering' },
      { layer: 'Storage & Alerts', tech: 'SQLite + nodemailer', detail: 'corridor.db persistence & noreply@nytlvcorridor.com fare alerts' }
    ]
  },
  {
    id: 'ou-backend',
    num: '04',
    title: 'OU Kosher Backend & CRM',
    tagline: 'MongoDB-backed kashrus supervision CRM, 118-agency hechsherim registry & OU Eats webhook hub.',
    categories: ['fullstack', 'backend'],
    featured: false,
    repo: 'koshered1-cpu/OU-Kosher-in-israel-backend',
    deploy: 'Render + MongoDB Atlas',
    stack: ['Node.js', 'Express', 'MongoDB Atlas', 'HttpOnly + scrypt', 'Open Food Facts', 'Role-Based Auth'],
    summary: 'Full-stack kashrus management CRM deployed on Render (ou-kosher-in-israel-backend.onrender.com) and backed by MongoDB Atlas (ou_kosher_israel)—managing establishments, visits, 118 kashrut agencies, approved ingredients with recall recovery, and live OU Eats sync.',
    highlights: [
      'Dedicated MongoDB hechsherim collection tracking 118 kashrut agencies with status & audit metadata (who/when)',
      '4-subcategory Approved Ingredients module gated to Mifakeach & Rav Hamachshir, with Re-Allow (אשר מחדש) recall recovery via PATCH /api/ingredients/:id/status',
      'Real barcode lookup querying saved MongoDB records first with Open Food Facts fallback, plus an isolated Tester sandbox portal',
      'Hardened with HttpOnly cookie sessions, scrypt password hashing, private/portal.html login gating & /api/webhooks/ou-eats bridge'
    ],
    archNodes: [
      { layer: 'Auth & Security', tech: 'HttpOnly + scrypt + RBAC', detail: 'private/portal.html login gating, role-scoped APIs & isolated Tester sandbox' },
      { layer: 'CRM & Data', tech: 'MongoDB Atlas (ou_kosher_israel)', detail: 'Persistent establishments, visits, 118-agency hechsherim & approved ingredients' },
      { layer: 'Integrations', tech: 'Open Food Facts + OU Eats', detail: 'Real barcode lookup & /api/webhooks/ou-eats sync with ou-eats.onrender.com' }
    ]
  },
  {
    id: 'ou-frontend',
    num: '05',
    title: 'OU Eats Front End',
    tagline: 'Bilingual Jerusalem directory & ordering UX for OU-certified venues.',
    categories: ['frontend', 'fullstack'],
    featured: true,
    repo: 'ou-eats / client',
    deploy: 'React + Vite + GSAP',
    stack: ['React', 'Vite', 'GSAP SVG', 'Bilingual EN/HE', 'Responsive UI'],
    summary: 'A vibrant, bilingual (English/Hebrew) discovery and booking interface for OU-certified Jerusalem restaurants and hotels—featuring custom GSAP SVG motion and frictionless reservations.',
    highlights: [
      'Showcases Jerusalem venues: Skyline, Papagayo, Mojo\'s, Pizza Domino, Harvey\'s Smokehouse',
      'Includes OU-certified hotels: Skyline Hotel Jerusalem, Ramada Jerusalem, Jerusalem Gate',
      'Custom GSAP SVG FunLoader animation and seamless EN/HE language switching',
      'Unified table booking, Shabbat meal selection, and delivery/pickup cart'
    ],
    archNodes: [
      { layer: 'UI Layer', tech: 'React + Vite (EN / עברית)', detail: 'Bilingual directory cards, venue filters & instant cart drawer' },
      { layer: 'Motion', tech: 'GSAP SVG FunLoader', detail: 'Custom vector preloader and smooth micro-interactions' },
      { layer: 'Client State', tech: 'Bookings & Cart Sync', detail: 'Connected to OU Kosher Backend API endpoints' }
    ]
  }
];

export const ARCH_DETAILS = {
  frontend: {
    title: 'Front End & Motion Craft',
    desc: 'High-contrast, responsive interfaces built with React, Vite, and Tailwind CSS—with source maps disabled in production.',
    pills: ['React', 'Vite', 'Tailwind CSS', 'Bootstrap 5', 'GSAP SVG', 'Bilingual RTL/LTR'],
    bullets: [
      'Production Vite builds disable sourcemaps (sourcemap: false) and strip console/debugger calls',
      'Custom GSAP SVG animations (OU Eats FunLoader) for memorable brand polish',
      'Sanitized HTML/document rendering using mammoth + DOMPurify for rich halachic texts'
    ]
  },
  backend: {
    title: 'Back End & Data Engineering',
    desc: 'Clean, modular REST APIs in Node.js/Express and Python/FastAPI backed by SQLite and MongoDB Atlas.',
    pills: ['Node.js', 'Express', 'Python FastAPI', 'SQLite', 'MongoDB Atlas', 'node-cron'],
    bullets: [
      'Lightweight SQLite databases (klal_wire.db, corridor.db) for fast single-container deploys',
      'MongoDB Atlas collections for community announcements and event CRUD (/api/announcements)',
      'Scheduled background jobs via node-cron and transactional alerts via nodemailer'
    ]
  },
  ai: {
    title: 'AI Pipelines & Automation',
    desc: 'Production Gemini AI integrations combining private document retrieval with live multi-source web search.',
    pills: ['Gemini AI', 'gemini-3.5-flash-lite', '2-Stage RAG', 'Serper API', 'Google Drive API', 'YouTube API'],
    bullets: [
      'Ask KosherEd AI: Stage 1 Drive/YouTube retrieval, Stage 2 parallel Serper search across 8 agencies',
      'Klal Wire: Automated scraping of 13+ sources synthesized into 4–7 paragraph briefings',
      'Structured source-link attribution (up to 12 verified links per synthesized answer)'
    ]
  },
  devops: {
    title: 'Security & Cloud Deployment',
    desc: 'Defense-in-depth middleware and streamlined CI/CD across Vercel, Render, and Docker.',
    pills: ['Docker', 'Render', 'Vercel', 'Helmet', 'Strict CORS', 'SSRF Guards', 'Rate Limiting'],
    bullets: [
      'Per-IP rate limiting, timing-safe X-Admin-Token routes, and SSRF validation',
      'Zero-IAM-role Google service accounts with Viewer-only folder access and parent verification',
      'Single-container Dockerfile + render.yaml blueprints for reproducible cloud deployments'
    ]
  }
};
