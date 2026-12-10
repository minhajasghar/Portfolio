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
    <section id="education" className="scroll-mt-24 py-24 md:py-36">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeader kicker="Education" title="Academic foundation" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div
            className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-blue-600/20 via-violet-600/20 to-cyan-500/15 blur-2xl"
            aria-hidden="true"
          />
          <div className="relative grid gap-12 rounded-[2rem] border border-white/10 bg-panel p-8 md:p-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <span className="inline-flex rounded-2xl bg-gradient-to-br from-blue-500 via-violet-500 to-cyan-400 p-3.5 text-white shadow-[0_12px_32px_rgba(124,92,240,0.4)]">
                <GraduationCap size={28} />
              </span>
              <p className="mt-7 text-sm font-semibold uppercase tracking-[0.16em] text-cyan-300">
                Final year · 2023 — 2027 (expected)
              </p>
              <h3 className="mt-3 font-display text-3xl font-bold tracking-tight text-white">
                BS Artificial Intelligence
              </h3>
              <p className="mt-2 text-lg text-zinc-300">Superior University, Lahore</p>

              <p className="mt-6 leading-relaxed text-zinc-400">
                Final-year Bachelor of Science in Artificial Intelligence, combining coursework in
                deep learning, computer vision, and agent architectures with active industry
                engineering as an AI Engineer at TNT Innovations. Cumulative GPA:{" "}
                <span className="font-semibold text-zinc-100">3.39 / 4.0</span>.
              </p>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-zinc-500">
                Key coursework
              </p>
              <ul className="mt-5 flex flex-wrap gap-2.5">
                {coursework.map((course) => (
                  <li
                    key={course}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm text-zinc-200 transition-colors hover:border-violet-400/40"
                  >
                    {course}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
