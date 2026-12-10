"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, BarChart3, Check, CheckCircle2, ClipboardCheck, Image as ImageIcon, Sparkles, Users } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { Github } from "./SocialIcons";

/* ---------- Clean, colourful in-code visual panels ---------- */

function PersonFigure({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 40 90" className={className} aria-hidden="true" fill="currentColor">
      <circle cx="20" cy="10" r="8" />
      <path d="M20 20c-7 0-11 5-11 12v18h6V36h2v50h6V58h-2v28h6V36h2v14h6V32c0-7-4-12-11-12z" opacity="0.9" />
    </svg>
  );
}

function StafflyticsVisual() {
  const people = [
    { label: "Staff", tone: "border-cyan-400/60 bg-cyan-400/10", figure: "text-cyan-100" },
    { label: "Customer", tone: "border-white/25 bg-white/[0.04]", figure: "text-zinc-300" },
    { label: "Staff", tone: "border-blue-400/60 bg-blue-400/10", figure: "text-blue-100" },
  ];
  const cells = [
    { icon: ClipboardCheck, k: "Attendance", v: "Automated" },
    { icon: Users, k: "Footfall", v: "Counted live" },
    { icon: BarChart3, k: "Analytics", v: "Per-shift" },
  ];
  return (
    <div className="relative">
      <div
        className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-blue-600/30 to-cyan-500/25 blur-2xl"
        aria-hidden="true"
      />
      <div className="relative overflow-hidden rounded-[2rem] border border-cyan-400/20 bg-gradient-to-b from-[#0a1a3a] to-[#081026] p-6 shadow-[0_32px_80px_rgba(0,0,0,0.5)] md:p-8">
        <div className="grid grid-cols-3 items-end gap-4 md:gap-6">
          {people.map((person, i) => (
            <div key={i} className="text-center">
              <div
                className={`flex items-end justify-center rounded-3xl border-2 px-2 pb-2 pt-5 ${person.tone} ${
                  i === 1 ? "h-36 md:h-44" : "h-44 md:h-56"
                }`}
              >
                <PersonFigure className={`h-[88%] ${person.figure}`} />
              </div>
              <p className="mt-3 text-sm font-medium text-zinc-300">{person.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-3 gap-3 md:gap-4">
          {cells.map((cell) => (
            <div key={cell.k} className="rounded-2xl bg-white/[0.05] px-4 py-4 text-center">
              <cell.icon size={20} className="mx-auto text-cyan-300" aria-hidden="true" />
              <p className="mt-2 text-sm font-semibold text-white">{cell.v}</p>
              <p className="mt-0.5 text-xs text-zinc-400">{cell.k}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ChatyVisual() {
  const platforms = [
    { name: "WhatsApp", tone: "border-emerald-400/40 bg-emerald-400/10 text-emerald-200" },
    { name: "Instagram", tone: "border-fuchsia-400/40 bg-fuchsia-400/10 text-fuchsia-200" },
    { name: "Facebook", tone: "border-blue-400/40 bg-blue-400/10 text-blue-200" },
    { name: "Lazada", tone: "border-violet-400/40 bg-violet-400/10 text-violet-200" },
  ];
  return (
    <div className="relative">
      <div
        className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-violet-600/30 to-fuchsia-500/25 blur-2xl"
        aria-hidden="true"
      />
      <div className="relative overflow-hidden rounded-[2rem] border border-violet-400/20 bg-gradient-to-b from-[#1c0f3d] to-[#120826] p-6 shadow-[0_32px_80px_rgba(0,0,0,0.5)] md:p-8">
        <div className="flex flex-wrap gap-2.5">
          {platforms.map((p) => (
            <span
              key={p.name}
              className={`rounded-full border px-4 py-1.5 text-sm font-medium ${p.tone}`}
            >
              {p.name}
            </span>
          ))}
        </div>

        <div className="mt-8 space-y-4">
          <div className="max-w-[80%] rounded-3xl rounded-bl-lg bg-white/[0.07] px-5 py-4 text-[15px] leading-relaxed text-zinc-100">
            Hi, where is my order? I placed it yesterday.
          </div>
          <div className="ml-auto max-w-[85%] rounded-3xl rounded-br-lg bg-gradient-to-br from-violet-600 to-fuchsia-500 px-5 py-4 text-[15px] leading-relaxed text-white shadow-[0_16px_40px_rgba(168,85,247,0.35)]">
            Let me check that for you — pulling up your order details now.
          </div>
        </div>

        <p className="mt-8 text-center text-sm text-zinc-400">
          CrewAI agents · Gemini reasoning · order-aware replies
        </p>
      </div>
    </div>
  );
}

function BrandfluxVisual() {
  const posts = [
    { platform: "Instagram", tone: "from-fuchsia-500 via-pink-500 to-orange-400" },
    { platform: "Facebook", tone: "from-blue-500 to-cyan-400" },
    { platform: "LinkedIn", tone: "from-sky-500 to-indigo-500" },
  ];
  return (
    <div className="relative">
      <div
        className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-orange-500/30 to-amber-400/20 blur-2xl"
        aria-hidden="true"
      />
      <div className="relative overflow-hidden rounded-[2rem] border border-orange-400/20 bg-gradient-to-b from-[#2a1503] to-[#1a0d02] p-6 shadow-[0_32px_80px_rgba(0,0,0,0.5)] md:p-8">
        <p className="flex items-center justify-center gap-2 text-center text-sm text-zinc-300">
          <Sparkles size={16} className="text-amber-300" aria-hidden="true" />
          Brand website in — ready-to-post content out
        </p>

        <div className="mt-7 grid grid-cols-3 gap-4">
          {posts.map((post) => (
            <div key={post.platform} className="rounded-3xl bg-white/[0.05] p-3">
              <div
                className={`flex aspect-square items-center justify-center rounded-2xl bg-gradient-to-br ${post.tone}`}
                aria-hidden="true"
              >
                <ImageIcon size={30} className="text-white/85" />
              </div>
              <p className="mt-3 text-center text-sm font-semibold text-white">{post.platform}</p>
              <p className="mt-1 flex items-center justify-center gap-1 text-xs font-medium text-amber-300">
                <CheckCircle2 size={13} aria-hidden="true" /> Ready
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- Project data ---------- */

interface Accent {
  label: string;
  subtitle: string;
  check: string;
  tag: string;
  button: string;
}

interface Project {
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
  accent: Accent;
}

const projects: Project[] = [
  {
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
    accent: {
      label: "border-cyan-400/30 bg-cyan-400/10 text-cyan-200",
      subtitle: "text-cyan-300",
      check: "bg-cyan-400/15 text-cyan-300",
      tag: "hover:border-cyan-400/40",
      button: "from-blue-600 to-cyan-500 shadow-[0_14px_38px_rgba(34,211,238,0.35)]",
    },
  },
  {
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
    accent: {
      label: "border-violet-400/30 bg-violet-400/10 text-violet-200",
      subtitle: "text-violet-300",
      check: "bg-violet-400/15 text-violet-300",
      tag: "hover:border-violet-400/40",
      button: "from-violet-600 to-fuchsia-500 shadow-[0_14px_38px_rgba(168,85,247,0.35)]",
    },
  },
  {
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
    accent: {
      label: "border-amber-400/30 bg-amber-400/10 text-amber-200",
      subtitle: "text-amber-300",
      check: "bg-amber-400/15 text-amber-300",
      tag: "hover:border-amber-400/40",
      button: "from-orange-500 to-amber-400 shadow-[0_14px_38px_rgba(251,146,60,0.35)]",
    },
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative scroll-mt-24 py-24 md:py-36">
      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeader
          kicker="Projects"
          title="Systems, not demos"
          subtitle="Three production systems — computer vision, multi-agent automation, and a live content platform. Each one built end to end."
        />

        <div className="space-y-24 md:space-y-36">
          {projects.map((project, i) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.65 }}
              className={`grid items-center gap-12 lg:grid-cols-2 lg:gap-20 ${
                i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              <div>{project.visual}</div>

              <div>
                <p
                  className={`inline-flex items-center rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] ${project.accent.label}`}
                >
                  {project.label}
                </p>
                <h3 className="mt-6 font-display text-4xl font-bold tracking-tight text-white md:text-5xl">
                  {project.title}
                </h3>
                <p className={`mt-3 text-lg font-semibold ${project.accent.subtitle}`}>
                  {project.subtitle}
                </p>
                <p className="mt-5 text-lg leading-relaxed text-zinc-400">{project.description}</p>

                <ul className="mt-7 space-y-3.5">
                  {project.points.map((point) => (
                    <li key={point} className="flex items-start gap-3 leading-relaxed text-zinc-300">
                      <span
                        className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${project.accent.check}`}
                        aria-hidden="true"
                      >
                        <Check size={14} />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-[13px] text-zinc-300 transition-colors ${project.accent.tag}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-9 flex flex-wrap gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group inline-flex items-center gap-2 rounded-full bg-gradient-to-r px-6 py-3.5 font-display text-sm font-semibold text-white transition-all hover:-translate-y-0.5 ${project.accent.button}`}
                    >
                      Live product
                      <ArrowUpRight
                        size={16}
                        className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>
                  )}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} on GitHub`}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3.5 font-display text-sm font-semibold text-zinc-100 transition-colors hover:border-white/35 hover:bg-white/[0.06]"
                  >
                    <Github size={16} /> GitHub
                  </a>
                  {project.agentRepoUrl && (
                    <a
                      href={project.agentRepoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Chaty-Waty AI agent sub-repository on GitHub"
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3.5 font-display text-sm font-semibold text-zinc-100 transition-colors hover:border-white/35 hover:bg-white/[0.06]"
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
