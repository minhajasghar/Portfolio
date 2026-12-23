"use client";

import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import CountUp from "./CountUp";

const stats: {
  end?: number;
  suffix?: string;
  value?: string;
  label: string;
  tone: string;
}[] = [
  { end: 10, suffix: "+", label: "Projects built", tone: "text-vermilion" },
  { end: 6, label: "Social platforms auto-published to", tone: "text-pine" },
  { end: 3, label: "Internships completed", tone: "text-[#9a6b14]" },
  { value: "2027", label: "BS Artificial Intelligence", tone: "text-ink" },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 py-24 md:py-36">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeader kicker="About" title="Where models meet products" />

        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-2 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xl leading-relaxed text-ink/85 md:text-2xl">
              I&apos;m an <span className="font-semibold text-ink">AI Engineer at TNT Innovations</span>,
              working where models meet products: multi-agent systems, computer-vision pipelines, and the
              backend and interfaces that make them usable.
            </p>
            <p className="mt-7 text-lg leading-relaxed text-cocoa">
              I like owning a project end to end — from the first prototype to something people
              actually use. I&apos;m also a final-year{" "}
              <span className="font-medium text-ink">BS Artificial Intelligence</span> student at Superior
              University, Lahore.
            </p>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="grid min-w-0 grid-cols-2 gap-4 sm:gap-5"
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="min-w-0 rounded-3xl border border-sand bg-cream p-5 sm:p-7 shadow-[0_14px_36px_rgba(23,21,18,0.06)] transition-transform duration-300 hover:-translate-y-1"
              >
                <dd className={`font-display text-4xl font-semibold sm:text-5xl leading-[1.1] ${stat.tone}`}>
                  {stat.end !== undefined ? (
                    <CountUp end={stat.end} suffix={stat.suffix ?? ""} />
                  ) : (
                    stat.value
                  )}
                </dd>
                <dt className="mt-3 text-[15px] leading-snug text-cocoa">{stat.label}</dt>
              </div>
            ))}
          </motion.dl>
        </div>
      </div>
    </section>
  );
}
