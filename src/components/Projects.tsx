"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { Github } from "./SocialIcons";

/* ---------- In-code visual panels (stylized system views, not screenshots) ---------- */

function PanelShell({
  title,
  status,
  children,
}: {
  title: string;
  status: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bbox border border-white/10 bg-panel shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400 md:tracking-[0.25em]">
        <span className="truncate">{title}</span>
        <span className="flex shrink-0 items-center gap-2 whitespace-nowrap text-signal-bright">
          <span className="h-1.5 w-1.5 rounded-full bg-signal animate-pulse" aria-hidden="true" />
          {status}
        </span>
      </div>
      {children}
    </div>
  );
}

function PersonFigure({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 40 90" className={className} aria-hidden="true" fill="currentColor">
      <circle cx="20" cy="10" r="8" />
      <path d="M20 20c-7 0-11 5-11 12v18h6V36h2v50h6V58h-2v28h6V36h2v14h6V32c0-7-4-12-11-12z" opacity="0.9" />
    </svg>
  );
}

function StafflyticsVisual() {
  return (
    <PanelShell title="Stafflytics · Cam 01 — Dining Hall" status="Live feed">
      <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-b from-[#0d1526] via-[#0a101f] to-[#060a14]">
        <div className="bg-blueprint absolute inset-0 opacity-60" aria-hidden="true" />
        {/* floor perspective lines */}
        <svg className="absolute inset-0 h-full w-full" aria-hidden="true" preserveAspectRatio="none" viewBox="0 0 100 62">
          <path d="M0 62 L38 34 M100 62 L62 34 M20 62 L44 34 M80 62 L56 34" stroke="rgba(94,162,255,0.18)" strokeWidth="0.4" />
          <path d="M0 46 H100 M0 54 H100" stroke="rgba(94,162,255,0.12)" strokeWidth="0.4" />
        </svg>
        <div
          className="animate-scanline pointer-events-none absolute left-0 right-0 h-px bg-signal-bright/70 shadow-[0_0_16px_rgba(94,162,255,0.8)]"
          aria-hidden="true"
        />

        {/* tracked staff */}
        <div className="animate-boxpulse absolute left-[14%] top-[26%] h-[58%] w-[17%] border-2">
          <span className="absolute -top-6 left-[-2px] whitespace-nowrap bg-signal px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-widest text-white">
            Staff · tracked
          </span>
          <PersonFigure className="absolute bottom-1 left-1/2 h-[86%] -translate-x-1/2 text-zinc-200/85" />
        </div>
        {/* counted customer */}
        <div className="absolute right-[16%] top-[34%] h-[48%] w-[15%] border-2 border-dashed border-zinc-400/70">
          <span className="absolute -top-6 right-[-2px] whitespace-nowrap bg-zinc-700 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-widest text-zinc-100">
            Customer<span className="hidden sm:inline"> · counted</span>
          </span>
          <PersonFigure className="absolute bottom-1 left-1/2 h-[86%] -translate-x-1/2 text-zinc-400/80" />
        </div>
        {/* second staff, smaller / farther */}
        <div className="animate-boxpulse absolute left-[46%] top-[20%] h-[38%] w-[11%] border-2" style={{ animationDelay: "0.9s" }}>
          <span className="absolute -top-6 left-[-2px] whitespace-nowrap bg-signal px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-widest text-white">
            Staff
          </span>
          <PersonFigure className="absolute bottom-1 left-1/2 h-[86%] -translate-x-1/2 text-zinc-300/75" />
        </div>
      </div>

      <div className="grid grid-cols-3 divide-x divide-white/10 border-t border-white/10">
        {[
          { k: "Attendance", v: "Automated" },
          { k: "Footfall", v: "Counted live" },
          { k: "Analytics", v: "Per-shift" },
        ].map((cell) => (
          <div key={cell.k} className="px-4 py-3">
            <p className="font-mono text-[9px] uppercase tracking-[0.25em] text-zinc-500">{cell.k}</p>
            <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-zinc-100">
              <CheckCircle2 size={14} className="text-signal-bright" /> {cell.v}
            </p>
          </div>
        ))}
      </div>
    </PanelShell>
  );
}

function ChatyVisual() {
  const platforms = ["WhatsApp", "Instagram", "Facebook", "Lazada"];
  return (
    <PanelShell title="Chaty-Waty · Agent Console" status="4 channels">
      <div className="bg-gradient-to-b from-[#0a101f] to-[#060a14] p-4 md:p-5">
        <div className="flex flex-wrap gap-2">
          {platforms.map((p) => (
            <span
              key={p}
              className="flex items-center gap-1.5 border border-signal/30 bg-signal/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-signal-bright"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
              {p}
            </span>
          ))}
        </div>

        <div className="mt-5 space-y-3">
          <div className="max-w-[78%] border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm text-zinc-200">
            <p className="mb-1 font-mono text-[9px] uppercase tracking-[0.25em] text-zinc-500">
              Customer · WhatsApp
            </p>
            Hi, where is my order? I placed it yesterday.
          </div>
          <div className="ml-auto max-w-[82%] border border-signal/40 bg-signal/15 px-3.5 py-2.5 text-sm text-zinc-50">
            <p className="mb-1 font-mono text-[9px] uppercase tracking-[0.25em] text-signal-bright">
              Chaty-Waty agent
            </p>
            Let me check that for you — pulling up your order details now.
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-zinc-400">
          <span className="border border-white/10 bg-white/[0.03] px-2.5 py-1.5">Message in</span>
          <span className="text-signal-bright" aria-hidden="true">→</span>
          <span className="border border-signal/40 bg-signal/10 px-2.5 py-1.5 text-signal-bright">CrewAI agents</span>
          <span className="text-signal-bright" aria-hidden="true">→</span>
          <span className="border border-white/10 bg-white/[0.03] px-2.5 py-1.5">Gemini reasoning</span>
          <span className="text-signal-bright" aria-hidden="true">→</span>
          <span className="border border-white/10 bg-white/[0.03] px-2.5 py-1.5">Order-aware reply</span>
        </div>
      </div>
    </PanelShell>
  );
}

function BrandfluxVisual() {
  const posts = [
    { platform: "Instagram", tone: "from-signal/70 to-signal/20", lines: ["w-4/5", "w-3/5"] },
    { platform: "Facebook", tone: "from-signal-bright/60 to-signal/10", lines: ["w-3/5", "w-4/5"] },
    { platform: "LinkedIn", tone: "from-blue-300/50 to-signal/20", lines: ["w-2/3", "w-1/2"] },
  ];
  return (
    <PanelShell title="Brandflux · Content Pipeline" status="Live product">
      <div className="bg-gradient-to-b from-[#0a101f] to-[#060a14] p-4 md:p-5">
        <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-zinc-400">
          <span className="border border-white/10 bg-white/[0.03] px-2.5 py-1.5">Brand website + app</span>
          <span className="text-signal-bright" aria-hidden="true">→</span>
          <span className="border border-signal/40 bg-signal/10 px-2.5 py-1.5 text-signal-bright">Gemini generation</span>
          <span className="text-signal-bright" aria-hidden="true">→</span>
          <span className="border border-white/10 bg-white/[0.03] px-2.5 py-1.5">Ready to post</span>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-3">
          {posts.map((post) => (
            <div key={post.platform} className="border border-white/10 bg-white/[0.02] p-2.5">
              <div className={`aspect-square bg-gradient-to-br ${post.tone} relative overflow-hidden`}>
                <span className="absolute bottom-1.5 left-1.5 h-1.5 w-1.5 rotate-45 bg-white/80" aria-hidden="true" />
              </div>
              <p className="mt-2.5 font-mono text-[9px] uppercase tracking-[0.2em] text-signal-bright">
                {post.platform}
              </p>
              <div className="mt-2 space-y-1.5" aria-hidden="true">
                {post.lines.map((w, i) => (
                  <div key={i} className={`h-1.5 ${w} bg-zinc-700/80`} />
                ))}
              </div>
              <p className="mt-2.5 flex items-center gap-1 text-[11px] font-medium text-zinc-300">
                <CheckCircle2 size={12} className="text-signal-bright" /> Ready
              </p>
            </div>
          ))}
        </div>
      </div>
    </PanelShell>
  );
}

/* ---------- Project data ---------- */

interface Project {
  index: string;
  label: string;
  title: string;
  subtitle: string;
  description: string;
  points: string[];
  tags: string[];
  githubUrl: string;
  liveUrl?: string;
  agentRepoUrl?: string;
  visual: React.ReactNode;
}

const projects: Project[] = [
  {
    index: "01",
    label: "Flagship · Final Year Project",
    title: "Stafflytics AI",
    subtitle: "Real-Time Restaurant Business Intelligence",
    description:
      "Existing IP cameras become a business-intelligence system: staff are tracked and recognised in real time, attendance is automated, and owners get performance analytics instead of guesswork.",
    points: [
      "Real-time staff tracking and automated attendance from camera feeds",
      "Customer footfall counting and per-shift performance analytics",
      "Secure remote camera access over Tailscale, streamed via MediaMTX / WebRTC",
    ],
    tags: ["YOLOv11", "InsightFace", "ByteTrack", "OpenCV", "MySQL", "Tailscale VPN", "MediaMTX", "WebRTC", "RTSP"],
    githubUrl: "https://github.com/minhajasghar/Stafflytics-AI",
    visual: <StafflyticsVisual />,
  },
  {
    index: "02",
    label: "Multi-Agent System · Built at TNT",
    title: "Chaty-Waty",
    subtitle: "AI Customer Service Across 4 Platforms",
    description:
      "One AI support system answering customers on Facebook, Instagram, WhatsApp, and Lazada — a CrewAI multi-agent architecture with Gemini producing context-aware, order-aware replies.",
    points: [
      "Automated support across Facebook, Instagram, WhatsApp, and Lazada",
      "CrewAI agents reason over conversation context and order data",
      "Meta APIs and Laravel / MySQL backend built at TNT Innovations",
    ],
    tags: ["CrewAI", "Python", "Gemini API", "Meta APIs", "Laravel", "MySQL"],
    githubUrl: "https://github.com/minhajasghar/chaty-waty",
    agentRepoUrl: "https://github.com/minhajasghar/CrewAI-MySQL-Agent",
    visual: <ChatyVisual />,
  },
  {
    index: "03",
    label: "Live Product",
    title: "Brandflux",
    subtitle: "Autonomous Brand Content Platform",
    description:
      "Clients log in, submit their brand website and app, and receive ready-to-post content for Instagram, Facebook, and LinkedIn — generated autonomously, no manual design queue.",
    points: [
      "Client login with brand website and app onboarding",
      "Autonomous content generation for Instagram, Facebook, and LinkedIn",
      "Live in production — open it and see the product itself",
    ],
    tags: ["Next.js", "React 18", "TypeScript", "Supabase", "FastAPI", "Gemini AI", "Web Scraping"],
    githubUrl: "https://github.com/minhajasghar/Brandflux",
    liveUrl: "https://brandflux.tntinnov.com",
    visual: <BrandfluxVisual />,
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative scroll-mt-24 py-24 md:py-32">
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-signal/[0.07] blur-[130px]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeader
          index="02"
          kicker="Projects"
          title="Systems, not demos"
          subtitle="Three production systems — computer vision, multi-agent automation, and a live content platform. Each one built end to end."
        />

        <div className="space-y-20 md:space-y-28">
          {projects.map((project, i) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.65 }}
              className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
                i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              <div>{project.visual}</div>

              <div>
                <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] text-signal-bright">
                  <span className="text-zinc-500">{project.index}</span>
                  {project.label}
                </p>
                <h3 className="mt-4 font-display text-4xl font-bold tracking-tight text-zinc-50 md:text-5xl">
                  {project.title}
                </h3>
                <p className="mt-2 font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
                  {project.subtitle}
                </p>
                <p className="mt-5 text-lg leading-relaxed text-zinc-300">{project.description}</p>

                <ul className="mt-6 space-y-2.5">
                  {project.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-zinc-400">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-signal" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 bg-signal px-5 py-3 font-display text-sm font-semibold text-white shadow-[0_0_28px_rgba(47,123,255,0.35)] transition-all hover:-translate-y-0.5 hover:bg-signal-bright"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" aria-hidden="true" />
                      Live product
                      <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  )}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} on GitHub`}
                    className="inline-flex items-center gap-2 border border-white/15 px-5 py-3 font-display text-sm font-semibold text-zinc-100 transition-colors hover:border-signal/60 hover:bg-signal/10"
                  >
                    <Github size={16} /> GitHub
                  </a>
                  {project.agentRepoUrl && (
                    <a
                      href={project.agentRepoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Chaty-Waty AI agent sub-repository on GitHub"
                      className="inline-flex items-center gap-2 border border-white/15 px-5 py-3 font-display text-sm font-semibold text-zinc-100 transition-colors hover:border-signal/60 hover:bg-signal/10"
                    >
                      <Github size={16} /> AI Agent repo
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
