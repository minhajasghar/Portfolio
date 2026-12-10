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
            className="absolute -inset-2 rotate-[-1deg] sm:-inset-3 rounded-[2.25rem] bg-mustard/30"
            aria-hidden="true"
          />
          <div className="relative grid grid-cols-1 gap-12 rounded-[2rem] border border-sand bg-cream p-6 sm:p-8 shadow-[0_24px_56px_rgba(23,21,18,0.1)] md:p-12 lg:grid-cols-2 lg:gap-16">
            <div className="min-w-0">
              <span className="inline-flex rounded-2xl bg-pine p-3.5 text-white shadow-[0_12px_30px_rgba(14,90,86,0.35)]">
                <GraduationCap size={28} />
              </span>
              <p className="mt-7 text-sm font-semibold uppercase tracking-[0.16em] text-vermilion">
                Final year · 2023 — 2027 (expected)
              </p>
              <h3 className="mt-3 font-display text-3xl font-semibold leading-[1.2] tracking-tight text-ink">
                BS Artificial Intelligence
              </h3>
              <p className="mt-2 text-lg font-medium text-pine">Superior University, Lahore</p>

              <p className="mt-6 leading-relaxed text-cocoa">
                Final-year Bachelor of Science in Artificial Intelligence, combining coursework in
                deep learning, computer vision, and agent architectures with active industry
                engineering as an AI Engineer at TNT Innovations. Cumulative GPA:{" "}
                <span className="font-semibold text-ink">3.39 / 4.0</span>.
              </p>
            </div>

            <div className="min-w-0">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-cocoa">
                Key coursework
              </p>
              <ul className="mt-5 flex flex-wrap gap-2.5">
                {coursework.map((course) => (
                  <li
                    key={course}
                    className="max-w-full break-words rounded-full border border-sand bg-ivory px-4 py-2.5 text-sm font-medium text-ink/85 transition-colors hover:border-vermilion/50"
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
