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
    <section id="experience" className="scroll-mt-24 py-24 md:py-36">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeader
          kicker="Experience"
          title="From internships to production"
          subtitle="Three internships across ML, AI research, and data science — now engineering production AI at TNT Innovations."
        />

        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: index * 0.06, duration: 0.5 }}
              className={`grid gap-6 rounded-3xl border p-8 transition-colors md:grid-cols-[220px_1fr] md:gap-12 md:p-10 ${
                exp.isCurrent
                  ? "border-violet-400/25 bg-gradient-to-br from-violet-500/[0.08] to-cyan-500/[0.05]"
                  : "border-white/10 bg-white/[0.02] hover:bg-white/[0.04]"
              }`}
            >
              <div>
                <p className={`font-display text-lg font-semibold ${exp.isCurrent ? "text-cyan-300" : "text-zinc-200"}`}>
                  {exp.period}
                </p>
                <p className="mt-1.5 text-sm text-zinc-500">{exp.mode}</p>
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-white">
                    {exp.role}
                  </h3>
                  <span
                    className={`rounded-full px-3.5 py-1 text-xs font-semibold ${
                      exp.isCurrent
                        ? "bg-gradient-to-r from-blue-600 to-violet-600 text-white"
                        : "border border-white/15 text-zinc-400"
                    }`}
                  >
                    {exp.badge}
                  </span>
                </div>
                <p className="mt-2 text-lg font-medium text-zinc-300">{exp.company}</p>
                <ul className="mt-5 space-y-3">
                  {exp.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3 leading-relaxed text-zinc-400">
                      <span
                        className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-cyan-400 to-violet-400"
                        aria-hidden="true"
                      />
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
