"use client";

import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";

const experiences = [
  {
    role: "AI Engineer & Full-Stack Developer",
    company: "TNT Innovations",
    period: "Apr 2026 — Present",
    mode: "Onsite",
    isCurrent: true,
    badge: "Current role",
    bullets: [
      "Designing end-to-end AI pipelines for real-time video analytics and automated monitoring.",
      "Deploying computer-vision models on edge hardware with the onsite engineering team.",
      "Optimising model inference for low-latency production environments.",
    ],
  },
  {
    role: "Machine Learning Intern",
    company: "Elevvo Pathways",
    period: "Sep 2025",
    mode: "Remote",
    isCurrent: false,
    badge: "Internship",
    bullets: [
      "Applied machine-learning models to large-scale datasets for predictive analytics.",
      "Used Scikit-learn and Pandas for feature engineering and performance optimisation.",
      "Ran hyperparameter tuning to improve model benchmarks.",
    ],
  },
  {
    role: "AI Research Intern",
    company: "Digital Empowerment Pakistan",
    period: "Jul 2024",
    mode: "Remote",
    isCurrent: false,
    badge: "Internship",
    bullets: [
      "Developed AI models for public-welfare and social-impact projects.",
      "Analysed demographic data in Python to surface insights for local communities.",
      "Contributed research and documentation on ethical AI implementation.",
    ],
  },
  {
    role: "Data Science Intern",
    company: "Digicon Valley Software House",
    period: "Apr 2024",
    mode: "Onsite",
    isCurrent: false,
    badge: "Internship",
    bullets: [
      "Streamlined data-preprocessing workflows for enterprise datasets.",
      "Built data visualisations and dashboards with Matplotlib and Seaborn.",
      "Performed exploratory data analysis to identify patterns and anomalies.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeader
          index="04"
          kicker="Experience"
          title="From internships to production"
          subtitle="Three internships across ML, AI research, and data science — now engineering production AI at TNT Innovations."
        />

        <div className="border-t border-white/10">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: index * 0.06, duration: 0.5 }}
              className="group grid gap-4 border-b border-white/10 py-8 transition-colors hover:bg-white/[0.015] md:grid-cols-[220px_1fr] md:gap-10 md:px-4"
            >
              <div>
                <p className="flex items-center gap-2.5 font-mono text-sm text-signal-bright">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      exp.isCurrent
                        ? "bg-signal shadow-[0_0_12px_rgba(47,123,255,0.9)] animate-pulse"
                        : "bg-zinc-600"
                    }`}
                    aria-hidden="true"
                  />
                  {exp.period}
                </p>
                <p className="mt-2 pl-[18px] font-mono text-[11px] uppercase tracking-[0.25em] text-zinc-500">
                  {exp.mode}
                </p>
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-zinc-50">
                    {exp.role}
                  </h3>
                  <span
                    className={`px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] ${
                      exp.isCurrent
                        ? "border border-signal/40 bg-signal/10 text-signal-bright"
                        : "border border-white/10 text-zinc-400"
                    }`}
                  >
                    {exp.badge}
                  </span>
                </div>
                <p className="mt-1.5 text-lg font-medium text-zinc-300">{exp.company}</p>
                <ul className="mt-4 grid gap-x-10 gap-y-2.5 lg:grid-cols-2">
                  {exp.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5 leading-relaxed text-zinc-400">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-signal" aria-hidden="true" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
