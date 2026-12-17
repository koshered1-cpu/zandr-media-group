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
    tagline: 'Automated Yeshivish news aggregator scraping 13+ sites with AI synthesis.',
    categories: ['fullstack', 'ai', 'backend'],
    featured: false,
    repo: 'zandrmedia-bot/Klal-wire',
    deploy: 'Single-Container Docker on Render',
    stack: ['Python FastAPI', 'SQLite', 'React', 'Vite', 'gemini-3.5-flash-lite', 'Docker'],
    summary: 'A high-throughput news aggregation engine that monitors 13+ community news sources, deduplicates stories into SQLite, and synthesizes clean 4–7 paragraph briefings.',
    highlights: [
      'Python FastAPI + SQLite (klal_wire.db) backend with automated scraping across 13+ sources',
      'Rewrites full 4–7 paragraph structured articles via gemini-3.5-flash-lite',
      'Single-container Docker (Dockerfile + render.yaml) deployment',
      'Protected with per-IP rate limiting, X-Admin-Token, SSRF checks, and restricted CORS'
    ],
    archNodes: [
      { layer: 'Frontend', tech: 'React + Vite', detail: 'Clean reader feed, source attribution, category filtering' },
      { layer: 'Backend', tech: 'Python FastAPI', detail: '13+ scrapers, SSRF guard, per-IP rate limiter, X-Admin-Token' },
      { layer: 'AI & Storage', tech: 'Gemini 3.5 Flash Lite + SQLite', detail: '4–7 paragraph synthesis stored in klal_wire.db' }
    ]
  },
  {
    id: 'ny-tlv',
    num: '03',
    title: 'NY–TLV Corridor',
    tagline: 'Shabbos- and Yom Tov-observant flight booking & automated fare-alert app.',
    categories: ['fullstack', 'backend'],
    featured: false,
    repo: 'koshered1-cpu/ny-ben-gurion-corridor',
    deploy: 'Node.js + SQLite + Cron',
    stack: ['Node.js', 'Express', 'SQLite', 'node-cron', 'nodemailer'],
    summary: 'Purpose-built for travelers on the JFK / EWR ↔ TLV corridor who need flight schedules and automated fare alerts that strictly respect Shabbos and Yom Tov windows.',
    highlights: [
      'Monitors JFK / EWR ↔ TLV itineraries with Shabbos & Yom Tov departure/arrival validation',
      'Persists traveler requests and fare thresholds in SQLite (corridor.db)',
      'Automated background fare checks via node-cron with instant nodemailer alerts'
    ],
    archNodes: [
      { layer: 'Interface', tech: 'Corridor Web Client', detail: 'Airport pair selector (JFK/EWR ↔ TLV) & fare-alert request form' },
      { layer: 'Scheduler', tech: 'Express + node-cron', detail: 'Periodic fare-check jobs & Shabbos/Yom Tov window filtering' },
      { layer: 'Storage & Alerts', tech: 'SQLite + nodemailer', detail: 'corridor.db persistence & automated email notifications' }
    ]
  },
  {
    id: 'ou-backend',
    num: '04',
    title: 'OU Kosher Backend',
    tagline: 'Core hospitality, reservation & partner onboarding API for OU Kosher Eats.',
    categories: ['backend'],
    featured: false,
    repo: 'ou-eats / server',
    deploy: 'Node.js / Express REST API',
    stack: ['Node.js', 'Express', 'REST API', 'Auth', 'Tabit / Ontopo / Wolt / Optima'],
    summary: 'The server-side backbone powering OU Kosher Eats—handling customer authentication, native table reservations, hotel room & Shabbat meal bookings, cart state, and partner onboarding.',
    highlights: [
      'Partner onboarding pipeline via POST /api/partners/apply for restaurants and hotels',
      'Native table reservations, hotel room & Shabbat meal booking workflows',
      'Delivery & pickup cart state management with customer authentication',
      'Architected for live integrations with Tabit, Ontopo, Wolt Drive, and Silverbyte Optima PMS'
    ],
    archNodes: [
      { layer: 'API Gateway', tech: 'Express Router & Auth', detail: 'Customer auth, session handling, and POST /api/partners/apply' },
      { layer: 'Booking Engine', tech: 'Dining & Hotel Logic', detail: 'Table reservations, Shabbat meal packages, delivery/pickup cart' },
      { layer: 'POS & PMS Bridge', tech: 'Tabit • Ontopo • Wolt • Optima', detail: 'Planned real-time sync with Jerusalem restaurant & hotel systems' }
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
