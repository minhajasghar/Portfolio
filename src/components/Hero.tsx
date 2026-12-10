"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Download, MapPin } from "lucide-react";

const ticker = [
  "Computer Vision",
  "Multi-Agent Systems",
  "YOLOv11",
  "CrewAI",
  "Real-Time Video Analytics",
  "Gemini API",
  "Edge Deployment",
  "Next.js",
  "FastAPI",
  "RTSP / WebRTC",
];

const proofChips = [
  { label: "Stafflytics AI", detail: "real-time CV monitoring" },
  { label: "Chaty-Waty", detail: "agents on 4 platforms" },
  { label: "Brandflux", detail: "live content platform" },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 md:pt-36">
      <div className="bg-blueprint pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-40 right-[-10%] h-[560px] w-[560px] rounded-full bg-signal/15 blur-[140px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-[-15%] h-[420px] w-[420px] rounded-full bg-signal/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid items-center gap-14 pb-16 lg:grid-cols-[1.25fr_1fr] lg:gap-10 lg:pb-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <p className="inline-flex items-center gap-2.5 border border-signal/40 bg-signal/10 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.25em] text-signal-bright">
              <span className="h-1.5 w-1.5 rounded-full bg-signal animate-pulse" aria-hidden="true" />
              AI Engineer @ TNT Innovations
            </p>

            <h1 className="mt-7 font-display text-[17vw] font-bold leading-[0.92] tracking-tight sm:text-7xl lg:text-8xl xl:text-[7.5rem]">
              MINHAJ
              <span className="text-outline block">ASGHAR</span>
            </h1>

            <p className="mt-7 max-w-xl text-xl leading-relaxed text-zinc-300 md:text-2xl">
              I build AI that runs in the real world —{" "}
              <span className="text-white">cameras tracking staff</span>,{" "}
              <span className="text-white">agents answering customers</span>,{" "}
              <span className="text-white">systems shipping content daily</span>.
            </p>
            <p className="mt-4 font-mono text-xs uppercase tracking-[0.25em] text-zinc-500">
              AI/ML Engineer &amp; Full-Stack Developer — Lahore, Pakistan
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 bg-signal px-7 py-3.5 font-display font-semibold text-white shadow-[0_0_36px_rgba(47,123,255,0.35)] transition-all hover:-translate-y-0.5 hover:bg-signal-bright"
              >
                See the systems
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="/Minhaj_Asghar_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 border border-white/15 px-7 py-3.5 font-display font-semibold text-zinc-100 transition-colors hover:border-signal/60 hover:bg-signal/10"
              >
                View CV
                <Download size={18} className="text-zinc-400 transition-colors group-hover:text-signal-bright" />
              </a>
            </div>

            <ul className="mt-10 flex flex-wrap gap-2.5" aria-label="Production systems">
              {proofChips.map((chip) => (
                <li
                  key={chip.label}
                  className="flex items-center gap-2 border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-zinc-300"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
                  <span className="font-semibold text-white">{chip.label}</span>
                  <span className="text-zinc-500">{chip.detail}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.25 }}
            className="relative mx-auto w-full max-w-[420px] lg:justify-self-end"
          >
            <div className="bbox border border-white/10 bg-panel">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-400">
                <span className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-signal animate-pulse" aria-hidden="true" />
                  Subject detected
                </span>
                <span>Cam 01</span>
              </div>
              <div className="relative aspect-[4/5] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/me.jpeg"
                  alt="Minhaj Asghar"
                  className="h-full w-full object-cover object-[center_18%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-ink/10" aria-hidden="true" />
                <div
                  className="animate-scanline pointer-events-none absolute left-0 right-0 h-px bg-signal-bright/80 shadow-[0_0_18px_rgba(94,162,255,0.9)]"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-signal-bright">
                      M. Asghar — AI Engineer
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-sm text-zinc-200">
                      <MapPin size={14} className="text-signal-bright" /> Lahore, Pakistan
                    </p>
                  </div>
                  <span className="border border-signal/50 bg-ink/70 px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-signal-bright">
                    Tracking
                  </span>
                </div>
              </div>
            </div>

            <div className="animate-floaty absolute -left-3 top-16 hidden border border-white/10 bg-ink/90 px-3 py-2 font-mono text-[10px] uppercase tracking-widest text-zinc-300 shadow-xl backdrop-blur sm:block lg:-left-10">
              YOLOv11 · ByteTrack
            </div>
            <div
              className="animate-floaty absolute -right-2 bottom-24 hidden border border-white/10 bg-ink/90 px-3 py-2 font-mono text-[10px] uppercase tracking-widest text-zinc-300 shadow-xl backdrop-blur sm:block lg:-right-6"
              style={{ animationDelay: "1.4s" }}
            >
              CrewAI · Gemini
            </div>
          </motion.div>
        </div>
      </div>

      <div className="relative overflow-hidden border-y border-white/10 bg-panel/70 py-3.5" aria-hidden="true">
        <div className="animate-marquee flex w-max items-center gap-8 pr-8">
          {[...ticker, ...ticker].map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="flex items-center gap-8 whitespace-nowrap font-mono text-xs uppercase tracking-[0.3em] text-zinc-400"
            >
              {item}
              <span className="h-1.5 w-1.5 rotate-45 bg-signal" />
            </span>
          ))}
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-20 right-6 hidden text-zinc-500 transition-colors hover:text-signal-bright lg:block"
      >
        <ArrowDown size={20} className="animate-bounce" />
      </a>
    </section>
  );
}
