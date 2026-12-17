"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, BarChart3, CalendarClock, Check, CheckCircle2, ClipboardCheck, Image as ImageIcon, Sparkles, Users } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { Facebook, Github, Instagram, Linkedin, Whatsapp } from "./SocialIcons";

/* ---------- Clean in-code visual panels: dark editorial panels on ivory ---------- */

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
    { label: "Staff", tone: "border-mustard/70 bg-mustard/10", figure: "text-[#f3d9a4]" },
    { label: "Customer", tone: "border-ivory/25 bg-ivory/[0.05]", figure: "text-ivory/80" },
    { label: "Staff", tone: "border-[#7fd1c8]/70 bg-[#7fd1c8]/10", figure: "text-[#bfe8e2]" },
  ];
  const cells = [
    { icon: ClipboardCheck, k: "Attendance", v: "Automated" },
    { icon: Users, k: "Footfall", v: "Counted live" },
    { icon: BarChart3, k: "Analytics", v: "Per-shift" },
  ];
  return (
    <div className="relative">
      <div
        className="absolute -inset-2 rotate-[-1.5deg] sm:-inset-4 rounded-[2.25rem] bg-pine/15"
        aria-hidden="true"
      />
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-b from-[#0e5a56] to-[#093f3c] p-5 sm:p-6 shadow-[0_32px_70px_rgba(14,90,86,0.35)] md:p-8">
        <div className="grid grid-cols-3 items-end gap-3 sm:gap-4 md:gap-6">
          {people.map((person, i) => (
            <div key={i} className="text-center">
              <div
                className={`flex items-end justify-center rounded-3xl border-2 px-2 pb-2 pt-5 ${person.tone} ${
                  i === 1 ? "h-36 md:h-44" : "h-44 md:h-56"
                }`}
              >
                <PersonFigure className={`h-[88%] ${person.figure}`} />
              </div>
              <p className="mt-3 text-sm font-medium text-ivory/90">{person.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-3 gap-3 md:gap-4">
          {cells.map((cell) => (
            <div key={cell.k} className="min-w-0 rounded-2xl bg-ivory/[0.08] px-2 py-4 text-center sm:px-4">
              <cell.icon size={20} className="mx-auto text-mustard" aria-hidden="true" />
              <p className="mt-2 break-words text-[13px] font-semibold text-white sm:text-sm">{cell.v}</p>
              <p className="mt-0.5 text-xs text-ivory/70">{cell.k}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ChatyVisual() {
  const platforms = [
    { name: "WhatsApp", icon: <Whatsapp size={16} />, tone: "text-[#128c4b]" },
    { name: "Instagram", icon: <Instagram size={16} />, tone: "text-[#d62976]" },
    { name: "Facebook", icon: <Facebook size={16} />, tone: "text-[#1877f2]" },
    { name: "Lazada", icon: null, tone: "text-[#0f146d]" },
  ];
  return (
    <div className="relative">
      <div
        className="absolute -inset-2 rotate-[1.5deg] sm:-inset-4 rounded-[2.25rem] bg-vermilion/15"
        aria-hidden="true"
      />
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-b from-[#241a14] to-[#171512] p-5 sm:p-6 shadow-[0_32px_70px_rgba(23,21,18,0.35)] md:p-8">
        <div className="flex flex-wrap gap-2.5">
          {platforms.map((p) => (
            <span
              key={p.name}
              className="inline-flex items-center gap-2 rounded-full bg-cream px-3.5 py-1.5 text-[13px] sm:px-4 sm:text-sm font-semibold text-ink"
            >
              {p.icon && <span className={p.tone}>{p.icon}</span>}
              {p.name}
            </span>
          ))}
        </div>

        <div className="mt-8 space-y-4">
          <div className="max-w-[80%] rounded-3xl rounded-bl-lg bg-ivory/[0.09] px-5 py-4 text-[15px] leading-relaxed text-ivory">
            Hi, where is my order? I placed it yesterday.
          </div>
          <div className="ml-auto max-w-[85%] rounded-3xl rounded-br-lg bg-vermilion px-5 py-4 text-[15px] leading-relaxed text-white shadow-[0_16px_40px_rgba(228,87,46,0.4)]">
            Let me check that for you — pulling up your order details now.
          </div>
        </div>

        <p className="mt-8 text-center text-sm text-ivory/70">
          CrewAI agents · Gemini reasoning · order-aware replies
        </p>
      </div>
    </div>
  );
}

function BrandfluxVisual() {
  const posts = [
    { platform: "Instagram", tone: "from-[#d62976] to-[#fa7e1e]", status: "Auto-published" },
    { platform: "Facebook", tone: "from-[#1877f2] to-[#0e5a56]", status: "Auto-published" },
    { platform: "LinkedIn", tone: "from-[#0a66c2] to-[#171512]", status: "Scheduled" },
  ];
  const platforms = [
    { name: "Instagram", icon: <Instagram size={14} />, tone: "text-[#d62976]" },
    { name: "Facebook", icon: <Facebook size={14} />, tone: "text-[#1877f2]" },
    { name: "LinkedIn", icon: <Linkedin size={14} />, tone: "text-[#0a66c2]" },
    { name: "X", icon: null, tone: "text-ink" },
    { name: "TikTok", icon: null, tone: "text-ink" },
    { name: "YouTube Shorts", icon: null, tone: "text-[#c4302b]" },
  ];
  return (
    <div className="relative">
      <div
        className="absolute -inset-2 rotate-[-1.5deg] sm:-inset-4 rounded-[2.25rem] bg-mustard/30"
        aria-hidden="true"
      />
      <div className="relative overflow-hidden rounded-[2rem] border border-sand bg-cream p-5 sm:p-6 shadow-[0_32px_70px_rgba(23,21,18,0.16)] md:p-8">
        <p className="flex items-center justify-center gap-2 text-center text-sm font-medium text-cocoa">
          <Sparkles size={16} className="text-vermilion" aria-hidden="true" />
          Brand kit in — posts published out, by itself
        </p>

        <div className="mt-7 grid grid-cols-3 gap-3 sm:gap-4">
          {posts.map((post) => (
            <div key={post.platform} className="min-w-0 rounded-3xl border border-sand bg-ivory p-2.5 sm:p-3">
              <div
                className={`flex aspect-square items-center justify-center rounded-2xl bg-gradient-to-br ${post.tone}`}
                aria-hidden="true"
              >
                <ImageIcon size={30} className="text-white/90" />
              </div>
              <p className="mt-3 break-words text-center text-[13px] font-semibold text-ink sm:text-sm">{post.platform}</p>
              <p className="mt-1 flex items-center justify-center gap-1 text-xs font-semibold text-pine">
                {post.status === "Scheduled" ? (
                  <CalendarClock size={13} aria-hidden="true" />
                ) : (
                  <CheckCircle2 size={13} aria-hidden="true" />
                )}{" "}
                {post.status}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {platforms.map((p) => (
            <span
              key={p.name}
              className="inline-flex items-center gap-1.5 rounded-full border border-sand bg-ivory px-3 py-1 text-xs font-semibold text-ink"
            >
              {p.icon && <span className={p.tone}>{p.icon}</span>}
              {p.name}
            </span>
          ))}
          <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-1 text-xs font-semibold text-ivory">
            <CalendarClock size={13} aria-hidden="true" /> Calendar auto-publishes
          </span>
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
    label: "Live Product · Auto-Publishing SaaS",
    title: "Brandflux",
    subtitle: "AI Social-Media Automation, End to End",
    description:
      "A live SaaS that runs a brand's social media for it: it scans the client's website into a reusable brand kit, generates branded posts from a quick daily check-in, and publishes them itself — on schedule — across Instagram, Facebook, LinkedIn, X, TikTok, and YouTube Shorts.",
    points: [
      "Website scan builds the brand kit — voice, colours and offerings, with the logo's background removed and composited onto every design",
      "A daily check-in generates two branded variants with platform-tailored captions and hashtags",
      "Post Now, or schedule on the content calendar — a background agent auto-publishes to all 6 platforms",
      "Team approver accounts and engagement analytics with AI recommendations; autopilot planning on higher tiers",
    ],
    tags: ["Next.js", "React 18", "TypeScript", "Supabase", "FastAPI", "Gemini AI", "Web Scraping"],
    githubUrl: "https://github.com/minhajasghar/Brandflux",
    liveUrl: "https://brandflux.tntinnov.com",
    visual: <BrandfluxVisual />,
    accent: {
      label: "border-mustard/60 bg-mustard/20 text-[#7a5510]",
      subtitle: "text-[#9a6b14]",
      check: "bg-mustard/25 text-[#7a5510]",
      tag: "hover:border-mustard",
      button: "bg-mustard text-ink shadow-[0_14px_36px_rgba(233,180,76,0.45)] hover:bg-[#dcab3e]",
    },
  },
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
      label: "border-pine/30 bg-pine/10 text-pine",
      subtitle: "text-pine",
      check: "bg-pine/10 text-pine",
      tag: "hover:border-pine/50",
      button: "bg-pine text-white shadow-[0_14px_36px_rgba(14,90,86,0.35)] hover:bg-[#0a4441]",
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
      label: "border-vermilion/35 bg-vermilion/10 text-vermilion-dark",
      subtitle: "text-vermilion",
      check: "bg-vermilion/10 text-vermilion-dark",
      tag: "hover:border-vermilion/50",
      button: "bg-vermilion text-white shadow-[0_14px_36px_rgba(228,87,46,0.35)] hover:bg-vermilion-dark",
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
          subtitle="A live auto-publishing SaaS, a computer-vision flagship, and a multi-agent support system — each one built end to end."
        />

        <div className="space-y-24 md:space-y-36">
          {projects.map((project, i) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.65 }}
              className={`grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20 ${
                i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              <div className="min-w-0">{project.visual}</div>

              <div className="min-w-0">
                <p
                  className={`inline-flex items-center rounded-full border px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] ${project.accent.label}`}
                >
                  {project.label}
                </p>
                <h3 className="mt-6 font-display text-4xl font-semibold leading-[1.15] tracking-tight text-ink md:text-5xl">
                  {project.title}
                </h3>
                <p className={`mt-3 text-lg font-semibold ${project.accent.subtitle}`}>
                  {project.subtitle}
                </p>
                <p className="mt-5 text-lg leading-relaxed text-cocoa">{project.description}</p>

                <ul className="mt-7 space-y-3.5">
                  {project.points.map((point) => (
                    <li key={point} className="flex items-start gap-3 leading-relaxed text-ink/85">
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
                      className={`rounded-full border border-sand bg-cream px-3.5 py-1.5 text-[13px] font-medium text-cocoa transition-colors ${project.accent.tag}`}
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
                      className={`group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all hover:-translate-y-0.5 ${project.accent.button}`}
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
                    className="inline-flex items-center gap-2 rounded-full border-2 border-ink/80 bg-transparent px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-ivory"
                  >
                    <Github size={16} /> GitHub
                  </a>
                  {project.agentRepoUrl && (
                    <a
                      href={project.agentRepoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Chaty-Waty AI agent sub-repository on GitHub"
                      className="inline-flex items-center gap-2 rounded-full border-2 border-ink/80 bg-transparent px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-ivory"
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
