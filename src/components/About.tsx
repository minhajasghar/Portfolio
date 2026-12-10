"use client";

import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";

const stats = [
  { value: "3", label: "Production AI systems" },
  { value: "4", label: "Messaging platforms automated" },
  { value: "3", label: "Internships completed" },
  { value: "2027", label: "BS Artificial Intelligence" },
];

const profile = [
  { key: "Base", value: "Lahore, Pakistan" },
  { key: "Current", value: "AI Engineer — TNT Innovations" },
  { key: "Focus", value: "Computer vision · Multi-agent systems" },
  { key: "Also", value: "Full-stack — Next.js, FastAPI, Laravel" },
  { key: "Studying", value: "BS AI, Superior University (final year)" },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeader
          index="01"
          kicker="About"
          title="Where models meet products"
        />

        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xl leading-relaxed text-zinc-300 md:text-2xl">
              I&apos;m an <span className="font-semibold text-white">AI Engineer at TNT Innovations</span>,
              working where models meet products: multi-agent systems, computer-vision pipelines, and the
              backend and interfaces that make them usable.
            </p>
            <p className="mt-6 text-lg leading-relaxed text-zinc-400">
              I like owning a project end to end — from the first prototype to something people actually
              use. That means a camera feed becoming attendance records, a customer message becoming an
              order-aware reply, and a brand website becoming ready-to-post content. I&apos;m also a
              final-year <span className="text-zinc-200">BS Artificial Intelligence</span> student at
              Superior University, Lahore.
            </p>

            <dl className="mt-12 grid grid-cols-2 border border-white/10 lg:grid-cols-4">
              {stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className={`p-5 md:p-6 ${i !== 0 ? "border-l border-white/10" : ""} ${
                    i >= 2 ? "max-lg:border-t max-lg:border-white/10" : ""
                  } ${i === 2 ? "max-lg:border-l-0" : ""}`}
                >
                  <dd className="font-display text-4xl font-bold text-signal-bright md:text-5xl">
                    {stat.value}
                  </dd>
                  <dt className="mt-2 font-mono text-[10px] uppercase leading-relaxed tracking-[0.2em] text-zinc-400">
                    {stat.label}
                  </dt>
                </div>
              ))}
            </dl>
          </motion.div>

          <motion.aside
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="bbox h-fit border border-white/10 bg-panel"
            aria-label="Profile summary"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3 font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-400">
              <span>System profile</span>
              <span className="flex items-center gap-2 text-signal-bright">
                <span className="h-1.5 w-1.5 rounded-full bg-signal animate-pulse" aria-hidden="true" />
                Online
              </span>
            </div>
            <dl>
              {profile.map((row) => (
                <div
                  key={row.key}
                  className="grid grid-cols-[96px_1fr] gap-4 border-b border-white/5 px-5 py-4 last:border-b-0"
                >
                  <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                    {row.key}
                  </dt>
                  <dd className="text-sm font-medium leading-relaxed text-zinc-100">{row.value}</dd>
                </div>
              ))}
            </dl>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
