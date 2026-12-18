import React, { useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Cpu,
  Database,
  Globe,
  Layers,
  Layout,
  Mail,
  MapPin,
  Menu,
  Server,
  ShieldCheck,
  Sparkles,
  X,
  Zap
} from 'lucide-react';
import zandrLogo from './assets/zandr-logo.jpg';
import heroArt from './assets/hero-art.jpg';
import { ARCH_DETAILS, PROJECTS } from './data/projects.js';

const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');
  const [activeArch, setActiveArch] = useState('frontend');
  const [selectedProject, setSelectedProject] = useState(null);
  const [modalTab, setModalTab] = useState('overview');

  // Inquiry state
  const [inqName, setInqName] = useState('');
  const [inqEmail, setInqEmail] = useState('');
  const [inqScope, setInqScope] = useState('Full-Stack Web App');
  const [inqTimeline, setInqTimeline] = useState('2–4 Weeks (Sprint)');
  const [inqMsg, setInqMsg] = useState('');
  const [inqLoading, setInqLoading] = useState(false);
  const [inqError, setInqError] = useState('');
  const [inqSuccess, setInqSuccess] = useState('');

  // Modal sandbox states
  const [keTopic, setKeTopic] = useState('castiron');
  const [keResult, setKeResult] = useState(null);
  const [corridorRoute, setCorridorRoute] = useState('JFK → TLV');
  const [corridorDay, setCorridorDay] = useState('Thursday Night');
  const [ouEndpoint, setOuEndpoint] = useState('partner');
  const [ouLang, setOuLang] = useState('en');
  const [ouCartCount, setOuCartCount] = useState(2);

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(activeFilter));

  const archData = ARCH_DETAILS[activeArch];

  async function runKeDemo(topic) {
    setKeTopic(topic);
    if (API_BASE) {
      try {
        const res = await fetch(`${API_BASE}/api/demo/koshered`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ topic })
        });
        if (res.ok) {
          setKeResult(await res.json());
          return;
        }
      } catch {
        // fallback below
      }
    }
    const local = {
      castiron: {
        stage1: 'Matched KosherEd Drive Chabura: "Pre-Seasoned Cast Iron Skillets"',
        stage2: 'Cross-referenced 8 agencies (OU, OK, cRc, KOF-K, Star-K, COR, MK, KF).',
        body: 'Factory pre-seasoning typically uses soy or vegetable oil polymerized onto raw iron. KosherEd presents both sides of the halachic discussion for Asei Lecha Rav.'
      },
      strawberries: {
        stage1: 'Matched KosherEd Drive Chabura: "Strawberries (Yoreh De\'ah 84:8)"',
        stage2: 'Cross-referenced OU, Star-K, and cRc produce inspection protocols.',
        body: 'Presents the metzius of thrips/mites alongside differing agency protocols without arbitrating between poskim.'
      },
      sherry: {
        stage1: 'Matched KosherEd Drive Chabura: "Stam Yaynam & Sherry-Cask Spirits"',
        stage2: 'Cross-referenced OU, OK, Star-K, and cRc liquor advisories.',
        body: 'Outlines barrel-reconditioning metzius and key halachic variables for consumer clarity.'
      }
    };
    setKeResult(local[topic]);
  }

  async function handleInquirySubmit(e) {
    e.preventDefault();
    setInqError('');
    setInqLoading(true);
    try {
      if (API_BASE) {
        const res = await fetch(`${API_BASE}/api/inquiries`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: inqName,
            email: inqEmail,
            scope: inqScope,
            timeline: inqTimeline,
            message: inqMsg
          })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Submission failed');
        setInqSuccess(data.summary);
      } else {
        setInqSuccess(
          `Thanks, ${inqName}. Your ${inqScope} brief (${inqTimeline}) is ready for Zevi & Rivka at Zandr Media Group.`
        );
      }
    } catch (err) {
      setInqError(err.message || 'Unable to submit inquiry.');
    } finally {
      setInqLoading(false);
    }
  }

  function openModal(project) {
    setSelectedProject(project);
    setModalTab('overview');
    if (project.id === 'koshered') runKeDemo('castiron');
  }

  return (
    <div className="min-h-screen bg-[#040711] bg-grid-architectural text-slate-50 selection:bg-blue-500/30 selection:text-cyan-200">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#040711]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <a href="#top" className="flex items-center gap-3 group">
            <div className="h-10 w-10 overflow-hidden rounded-xl border border-white/15 bg-white p-0.5 shadow-lg shadow-blue-500/10">
              <img src={zandrLogo} alt="Zandr Media Group Logo" className="h-full w-full rounded-lg object-cover" />
            </div>
            <div>
              <span className="block text-sm font-bold tracking-wider text-white">ZANDR</span>
              <span className="block text-[10px] font-medium tracking-[0.22em] text-cyan-400">MEDIA GROUP</span>
            </div>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            <a href="#work" className="text-sm font-medium text-slate-300 transition hover:text-white">Selected Work</a>
            <a href="#architecture" className="text-sm font-medium text-slate-300 transition hover:text-white">Architecture</a>
            <a href="#studio" className="text-sm font-medium text-slate-300 transition hover:text-white">The Studio</a>
            <a href="#contact" className="rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:brightness-110">
              Start a Project
            </a>
          </nav>

          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-white/5 p-2 text-slate-300 hover:text-white md:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>

        {mobileOpen && (
          <div className="border-t border-white/10 bg-[#060b19] px-4 py-4 md:hidden">
            <div className="flex flex-col gap-3">
              <a href="#work" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 hover:bg-white/5">Selected Work</a>
              <a href="#architecture" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 hover:bg-white/5">Architecture</a>
              <a href="#studio" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 hover:bg-white/5">The Studio</a>
              <a href="#contact" onClick={() => setMobileOpen(false)} className="rounded-lg bg-blue-600 px-3 py-2 text-center text-sm font-semibold text-white">Start a Project</a>
            </div>
          </div>
        )}
      </header>

      {/* Hero */}
      <section id="top" className="relative pt-12 pb-16 sm:pt-20 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3.5 py-1.5 text-xs font-medium text-cyan-300">
                <span className="h-2 w-2 rounded-full bg-cyan-400" />
                Jerusalem Full-Stack Studio • Founded by Zevi &amp; Rivka Carlebach
              </div>

              <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl leading-[1.08]">
                <span className="gradient-text">Full-stack systems</span>
                <span className="mt-1 block text-white">designed with architectural clarity.</span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Zandr Media Group pairs precision back-end engineering with high-contrast front-end craft—shipping AI-powered knowledge platforms, real-time aggregators, observant travel tools, and hospitality engines.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a href="#work" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-slate-950 shadow-xl shadow-white/10 transition hover:bg-cyan-50">
                  Explore 5 Flagship Builds
                  <ArrowDownRight className="h-4 w-4" />
                </a>
                <a href="#architecture" className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10">
                  <Layers className="h-4 w-4 text-cyan-400" />
                  Inspect Tech Stack
                </a>
              </div>

              <div className="mt-12 grid grid-cols-3 gap-4 border-t border-white/10 pt-8">
                <div>
                  <div className="text-2xl font-bold text-white sm:text-3xl">5</div>
                  <div className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-400">Production Systems</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-cyan-400 sm:text-3xl">AI + API</div>
                  <div className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-400">RAG &amp; Cron Pipelines</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-white sm:text-3xl">EN / עב</div>
                  <div className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-400">Bilingual Hospitality</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-2xl border border-white/15 bg-[#080d1a] p-2 shadow-2xl shadow-blue-950/60">
                <div className="relative overflow-hidden rounded-xl">
                  <img src={heroArt} alt="Zandr Media Group Architectural Digital Art" className="h-72 w-full object-cover sm:h-96" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#040711] via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 space-y-2">
                    <div className="glass-panel flex items-center justify-between rounded-xl px-3.5 py-2.5">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-500/20 text-blue-400">
                          <Sparkles className="h-4 w-4" />
                        </span>
                        <div>
                          <div className="text-xs font-semibold text-white">Ask KosherEd AI</div>
                          <div className="text-[11px] text-slate-400">2-Stage RAG • 8 Kashrus Agencies</div>
                        </div>
                      </div>
                      <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">LIVE</span>
                    </div>
                    <div className="glass-panel flex items-center justify-between rounded-xl px-3.5 py-2.5">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-500/20 text-cyan-400">
                          <Server className="h-4 w-4" />
                        </span>
                        <div>
                          <div className="text-xs font-semibold text-white">Klal Wire &amp; OU Eats APIs</div>
                          <div className="text-[11px] text-slate-400">FastAPI + Express • Hardened CORS</div>
                        </div>
                      </div>
                      <span className="font-mono text-[10px] text-cyan-300">200 OK</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Work Showcase */}
      <section id="work" className="border-t border-white/10 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">01 / Portfolio</span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">Flagship Full-Stack Builds</h2>
              <p className="mt-2 max-w-xl text-sm text-slate-400 sm:text-base">
                Click any project to open its architecture breakdown and interactive live sandbox.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                ['all', 'All (5)'],
                ['fullstack', 'Full-Stack'],
                ['ai', 'AI & Data'],
                ['backend', 'Backend & APIs'],
                ['frontend', 'Front End & UX']
              ].map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveFilter(key)}
                  className={
                    activeFilter === key
                      ? 'rounded-full border border-blue-500/50 bg-blue-600/20 px-4 py-1.5 text-xs font-semibold text-white'
                      : 'rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-slate-300 hover:border-white/25 hover:text-white'
                  }
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((p) => {
              const colSpan = activeFilter === 'all' && p.featured ? 'lg:col-span-2' : '';
              return (
                <article
                  key={p.id}
                  onClick={() => openModal(p)}
                  className={`${colSpan} flex cursor-pointer flex-col justify-between rounded-2xl border border-white/10 bg-slate-900/60 p-6 transition hover:-translate-y-1 hover:border-blue-500/45`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-cyan-400">{p.num}</span>
                      <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] font-medium text-slate-300">{p.deploy}</span>
                    </div>
                    <h3 className="mt-4 text-xl font-bold text-white">{p.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">{p.tagline}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {p.stack.slice(0, 5).map((s) => (
                        <span key={s} className="rounded-md border border-blue-500/20 bg-blue-500/10 px-2 py-0.5 text-[11px] font-medium text-blue-200">{s}</span>
                      ))}
                      {p.stack.length > 5 && (
                        <span className="rounded-md bg-white/5 px-2 py-0.5 text-[11px] text-slate-400">+{p.stack.length - 5}</span>
                      )}
                    </div>
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                    <span className="font-mono text-[11px] text-slate-400">{p.repo}</span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300">
                      Inspect &amp; Demo
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Architecture */}
      <section id="architecture" className="border-t border-white/10 bg-[#050916] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">02 / Engineering</span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">Full-Stack Architecture Matrix</h2>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <div className="flex flex-col gap-3 lg:col-span-4">
              {[
                ['frontend', 'Front End & Motion', 'React, Vite, Tailwind CSS, GSAP', Layout],
                ['backend', 'Back End & Databases', 'Node/Express, Python FastAPI, SQLite, MongoDB', Database],
                ['ai', 'AI Pipelines & Automation', 'Gemini RAG, Serper Search, Node-Cron', Cpu],
                ['devops', 'Security & Deployment', 'Docker, Render, Vercel, Helmet, SSRF Guards', ShieldCheck]
              ].map(([key, title, sub, Icon]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveArch(key)}
                  className={
                    activeArch === key
                      ? 'flex items-center justify-between rounded-xl border border-blue-500/50 bg-blue-600/15 p-4 text-left'
                      : 'flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-4 text-left hover:border-white/20'
                  }
                >
                  <div>
                    <div className="text-sm font-bold text-white">{title}</div>
                    <div className="mt-0.5 text-xs text-slate-400">{sub}</div>
                  </div>
                  <Icon className={`h-5 w-5 ${activeArch === key ? 'text-cyan-400' : 'text-slate-400'}`} />
                </button>
              ))}
            </div>

            <div className="glass-panel rounded-2xl p-6 sm:p-8 lg:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-xl font-bold text-white">{archData.title}</h3>
                <span className="font-mono rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3 py-1 text-[11px] text-cyan-300">PRODUCTION STACK</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">{archData.desc}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {archData.pills.map((pill) => (
                  <span key={pill} className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white">{pill}</span>
                ))}
              </div>
              <ul className="mt-6 space-y-3 border-t border-white/10 pt-5">
                {archData.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Studio */}
      <section id="studio" className="border-t border-white/10 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">03 / Z &amp; R</span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">Built by a husband-and-wife studio in Jerusalem.</h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                Zandr Media Group combines deep full-stack software engineering with disciplined project management, hospitality operations, and brand design.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
              <div className="glass-panel rounded-2xl p-6">
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-600/20 text-lg font-bold text-blue-400">Z</span>
                  <span className="font-mono text-[11px] text-cyan-400">ENGINEERING</span>
                </div>
                <h3 className="mt-5 text-lg font-bold text-white">Zevi Carlebach</h3>
                <p className="text-xs font-medium text-blue-300">Co-Founder &amp; Full-Stack Architect</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  Architects Node.js/Express &amp; Python/FastAPI backends, React/Vite front ends, Gemini AI retrieval pipelines, and kashrus &amp; hospitality platforms.
                </p>
              </div>
              <div className="glass-panel rounded-2xl p-6">
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/20 text-lg font-bold text-cyan-300">R</span>
                  <span className="font-mono text-[11px] text-cyan-400">DESIGN &amp; OPS</span>
                </div>
                <h3 className="mt-5 text-lg font-bold text-white">Rivka Carlebach</h3>
                <p className="text-xs font-medium text-cyan-300">Co-Founder &amp; Operations / Design Lead</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  Leads project management, vendor &amp; partner relations, graphic design, and brand growth—keeping every build on schedule and aligned with real-world operations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="border-t border-white/10 bg-[#050916] py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="glass-panel rounded-3xl p-6 sm:p-10">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">04 / Connect</span>
                <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">Launch your next build with Zandr.</h2>
                <div className="mt-6 space-y-3 text-sm text-slate-300">
                  <div className="flex items-center gap-3"><Mail className="h-4 w-4 text-cyan-400" /><span>zeviandrivka@gmail.com</span></div>
                  <div className="flex items-center gap-3"><MapPin className="h-4 w-4 text-cyan-400" /><span>Jerusalem, Israel</span></div>
                  <div className="flex items-center gap-3"><Globe className="h-4 w-4 text-cyan-400" /><span>zevicarlebach.com</span></div>
                </div>
              </div>

              <div className="lg:col-span-7">
                {inqSuccess ? (
                  <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-center">
                    <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-400" />
                    <h3 className="mt-3 text-lg font-bold text-white">Inquiry Logged</h3>
                    <p className="mt-1 text-sm text-slate-300">{inqSuccess}</p>
                    <button
                      type="button"
                      onClick={() => { setInqSuccess(''); setInqName(''); setInqEmail(''); setInqMsg(''); }}
                      className="mt-4 rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleInquirySubmit} className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <input type="text" required value={inqName} onChange={(e) => setInqName(e.target.value)} placeholder="Your Name" className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none" />
                      <input type="email" required value={inqEmail} onChange={(e) => setInqEmail(e.target.value)} placeholder="Email Address" className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none" />
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <select value={inqScope} onChange={(e) => setInqScope(e.target.value)} className="w-full rounded-xl border border-white/15 bg-[#0b1120] px-3.5 py-2.5 text-sm text-white">
                        <option>Full-Stack Web App</option>
                        <option>AI / RAG Platform</option>
                        <option>Hospitality / Booking Engine</option>
                        <option>Brand &amp; Front-End Redesign</option>
                      </select>
                      <select value={inqTimeline} onChange={(e) => setInqTimeline(e.target.value)} className="w-full rounded-xl border border-white/15 bg-[#0b1120] px-3.5 py-2.5 text-sm text-white">
                        <option>2–4 Weeks (Sprint)</option>
                        <option>1–2 Months</option>
                        <option>Flexible / Ongoing</option>
                      </select>
                    </div>
                    <textarea rows={3} required value={inqMsg} onChange={(e) => setInqMsg(e.target.value)} placeholder="Project Brief..." className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none" />
                    {inqError && <p className="text-xs text-rose-400">{inqError}</p>}
                    <button type="submit" disabled={inqLoading} className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/25 hover:brightness-110 disabled:opacity-60">
                      {inqLoading ? 'Sending...' : 'Send Project Inquiry'}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-8 text-center text-xs text-slate-500">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row">
          <span>&copy; 2026 Zandr Media Group. Founded by Zevi &amp; Rivka Carlebach.</span>
          <span className="font-mono text-slate-400">Vercel Frontend • Render API • Zero Sourcemaps</span>
        </div>
      </footer>

      {/* Project Modal */}
      {selectedProject && (
        <div
          onClick={(e) => { if (e.target === e.currentTarget) setSelectedProject(null); }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md"
        >
          <div className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#070c18] shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <div className="flex items-center gap-3">
                <span className="font-mono rounded-lg border border-blue-500/30 bg-blue-600/20 px-2.5 py-1 text-xs font-bold text-cyan-300">{selectedProject.num}</span>
                <div>
                  <h3 className="text-lg font-bold text-white">{selectedProject.title}</h3>
                  <p className="text-xs text-slate-400">{selectedProject.deploy}</p>
                </div>
              </div>
              <button type="button" onClick={() => setSelectedProject(null)} className="rounded-lg border border-white/10 bg-white/5 p-2 text-slate-400 hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex gap-2 border-b border-white/10 bg-[#050914] px-6 py-2.5">
              {['overview', 'architecture', 'sandbox'].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setModalTab(t)}
                  className={
                    modalTab === t
                      ? 'rounded-lg border border-blue-500/40 bg-blue-600/20 px-3.5 py-1.5 text-xs font-semibold capitalize text-white'
                      : 'rounded-lg px-3.5 py-1.5 text-xs font-medium capitalize text-slate-400 hover:text-white'
                  }
                >
                  {t === 'sandbox' ? 'Interactive Demo' : t}
                </button>
              ))}
            </div>

            <div className="space-y-6 overflow-y-auto p-6">
              {modalTab === 'overview' && (
                <>
                  <p className="text-sm leading-relaxed text-slate-200 sm:text-base">{selectedProject.summary}</p>
                  <ul className="space-y-2.5">
                    {selectedProject.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/5 p-3 text-sm text-slate-200">
                        <Zap className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </>
              )}

              {modalTab === 'architecture' && (
                <div className="grid gap-4 sm:grid-cols-3">
                  {selectedProject.archNodes.map((n, i) => (
                    <div key={n.layer} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <div className="font-mono text-[11px] font-bold text-cyan-400">TIER 0{i + 1} • {n.layer.toUpperCase()}</div>
                      <div className="mt-2 text-sm font-bold text-white">{n.tech}</div>
                      <p className="mt-2 text-xs leading-relaxed text-slate-300">{n.detail}</p>
                    </div>
                  ))}
                </div>
              )}

              {modalTab === 'sandbox' && (
                <div className="rounded-2xl border border-white/10 bg-[#040711] p-5 space-y-4">
                  {selectedProject.id === 'koshered' && (
                    <>
                      <div className="flex flex-wrap gap-2">
                        {[['castiron', 'Pre-seasoned cast iron'], ['strawberries', 'Strawberries (YD 84:8)'], ['sherry', 'Sherry cask aging']].map(([k, lbl]) => (
                          <button key={k} type="button" onClick={() => runKeDemo(k)} className={`rounded-lg px-3 py-1.5 text-xs font-medium ${keTopic === k ? 'border border-blue-500/40 bg-blue-600/20 text-white' : 'border border-white/10 bg-white/5 text-slate-300'}`}>{lbl}</button>
                        ))}
                      </div>
                      {keResult && (
                        <div className="space-y-2 rounded-xl border border-white/10 bg-white/5 p-4 text-xs text-slate-200">
                          <div className="font-mono text-[11px] text-cyan-400">{keResult.stage1}</div>
                          <div className="font-mono text-[11px] text-blue-300">{keResult.stage2}</div>
                          <p>{keResult.body}</p>
                        </div>
                      )}
                    </>
                  )}
                  {selectedProject.id === 'klal-wire' && (
                    <div className="text-xs text-slate-300 space-y-2">
                      <div className="font-mono text-emerald-400">SSRF Guard: ACTIVE • Per-IP Rate Limit: ON • X-Admin-Token: REQUIRED</div>
                      <p>Scrapes 13+ sources into <code className="text-cyan-300">klal_wire.db</code> and synthesizes 4–7 paragraph briefings via <code className="text-cyan-300">gemini-3.5-flash-lite</code>.</p>
                    </div>
                  )}
                  {selectedProject.id === 'ny-tlv' && (
                    <div className="space-y-3">
                      <div className="grid gap-3 sm:grid-cols-2">
                        <select value={corridorRoute} onChange={(e) => setCorridorRoute(e.target.value)} className="rounded-xl border border-white/15 bg-[#0b1120] px-3 py-2 text-xs text-white">
                          <option>JFK → TLV</option>
                          <option>EWR → TLV</option>
                          <option>TLV → JFK</option>
                        </select>
                        <select value={corridorDay} onChange={(e) => setCorridorDay(e.target.value)} className="rounded-xl border border-white/15 bg-[#0b1120] px-3 py-2 text-xs text-white">
                          <option>Thursday Night</option>
                          <option>Friday Afternoon</option>
                          <option>Sunday Morning</option>
                        </select>
                      </div>
                      <div className="rounded-xl border border-white/10 bg-white/5 p-3 text-xs text-slate-200">
                        {corridorDay.includes('Friday')
                          ? `⚠ Shabbos Window Alert (${corridorRoute}): ${corridorDay} arrivals risk landing after candle-lighting.`
                          : `✓ Observant Window Verified (${corridorRoute}): ${corridorDay} clears Shabbos & Yom Tov buffers.`}
                      </div>
                    </div>
                  )}
                  {selectedProject.id === 'ou-backend' && (
                    <div className="space-y-3">
                      <div className="flex flex-wrap gap-2">
                        <button type="button" onClick={() => setOuEndpoint('partner')} className={`rounded-lg px-3 py-1.5 font-mono text-[11px] ${ouEndpoint === 'partner' ? 'border border-blue-500/40 bg-blue-600/20 text-white' : 'border border-white/10 bg-white/5 text-slate-300'}`}>PATCH /api/ingredients/:id/status</button>
                        <button type="button" onClick={() => setOuEndpoint('reserve')} className={`rounded-lg px-3 py-1.5 font-mono text-[11px] ${ouEndpoint === 'reserve' ? 'border border-blue-500/40 bg-blue-600/20 text-white' : 'border border-white/10 bg-white/5 text-slate-300'}`}>GET /api/health (MongoDB)</button>
                      </div>
                      <pre className="overflow-x-auto rounded-xl border border-white/10 bg-[#070c18] p-3 font-mono text-[11px] text-cyan-300">
                        {ouEndpoint === 'partner'
                          ? '{\n  "action": "Re-Allow (אשר מחדש)",\n  "status": "approved",\n  "recallAlert": "cleared",\n  "role": "Mifakeach / Rav Hamachshir",\n  "persistedTo": "MongoDB Atlas (ou_kosher_israel)"\n}'
                          : '{\n  "status": "ok",\n  "mongoConnected": true,\n  "database": "ou_kosher_israel",\n  "collections": ["hechsherim (118)", "ingredients", "establishments"]\n}'}
                      </pre>
                    </div>
                  )}
                  {selectedProject.id === 'ou-frontend' && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <button type="button" onClick={() => setOuLang(ouLang === 'en' ? 'he' : 'en')} className="rounded-lg border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-1 text-xs font-semibold text-cyan-300">
                          {ouLang === 'en' ? 'Switch to עברית' : 'Switch to English'}
                        </button>
                        <span className="rounded-lg bg-blue-600/20 px-2.5 py-1 text-xs font-semibold text-white">Cart: {ouCartCount}</span>
                      </div>
                      <div className="grid gap-2 sm:grid-cols-2">
                        {[
                          ['Skyline', 'סקייליין', '4 Vilnay St'],
                          ['Papagayo Jerusalem', 'פאפאגאיו ירושלים', '3 Yad Harutsim St'],
                          ["Mojo's", "מוג'וס", '1 Shlomtzion HaMalka St'],
                          ["Harvey's Smokehouse", 'הרוויס סמוקהאוס', '33 Jaffa St']
                        ].map(([en, he, addr]) => (
                          <div key={en} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-3">
                            <div>
                              <div className="text-xs font-bold text-white">{ouLang === 'en' ? en : he}</div>
                              <div className="text-[11px] text-slate-400">{addr}</div>
                            </div>
                            <button type="button" onClick={() => setOuCartCount((c) => c + 1)} className="rounded-lg bg-blue-600 px-2.5 py-1 text-[11px] font-semibold text-white">+ Reserve</button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
