"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import SectionHeader from "./SectionHeader";

const coursework = [
  "Deep Learning & Neural Networks",
  "Computer Vision & Edge Inference",
  "Generative AI & Agent Architectures",
  "Data Structures & Algorithms",
  "Machine Learning & Pattern Recognition",
  "Database Systems & Cloud Deployments",
];

export default function Education() {
  return (
    <section id="education" className="scroll-mt-24 border-y border-white/5 bg-panel/40 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeader index="05" kicker="Education" title="Academic foundation" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="bbox grid gap-10 border border-white/10 bg-ink p-7 md:p-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16"
        >
          <div>
            <div className="flex items-start gap-4">
              <span className="border border-signal/30 bg-signal/10 p-3 text-signal-bright">
                <GraduationCap size={28} />
              </span>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-signal-bright">
                  Final year · 2023 — 2027 (expected)
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-zinc-50 md:text-3xl">
                  BS Artificial Intelligence
                </h3>
                <p className="mt-1 text-lg text-zinc-300">Superior University, Lahore</p>
              </div>
            </div>

            <p className="mt-7 leading-relaxed text-zinc-400">
              Final-year Bachelor of Science in Artificial Intelligence, combining coursework in deep
              learning, computer vision, and agent architectures with active industry engineering as an
              AI Engineer at TNT Innovations. Cumulative GPA:{" "}
              <span className="font-mono text-zinc-200">3.39 / 4.0</span>.
            </p>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-zinc-500">
              Key coursework
            </p>
            <ul className="mt-4 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2">
              {coursework.map((course) => (
                <li
                  key={course}
                  className="flex items-center gap-2.5 bg-ink px-4 py-3.5 text-sm text-zinc-300"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-signal" aria-hidden="true" />
                  {course}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
