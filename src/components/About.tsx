"use client";

import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";

const stats = [
  { value: "3", label: "Production AI systems", gradient: "from-blue-500 to-cyan-400" },
  { value: "4", label: "Messaging platforms automated", gradient: "from-violet-500 to-fuchsia-400" },
  { value: "3", label: "Internships completed", gradient: "from-cyan-400 to-teal-300" },
  { value: "2027", label: "BS Artificial Intelligence", gradient: "from-amber-400 to-orange-500" },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 py-24 md:py-36">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeader kicker="About" title="Where models meet products" />

        <div className="grid items-start gap-14 lg:grid-cols-2 lg:gap-20">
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
            <p className="mt-7 text-lg leading-relaxed text-zinc-400">
              I like owning a project end to end — from the first prototype to something people
              actually use. I&apos;m also a final-year{" "}
              <span className="text-zinc-200">BS Artificial Intelligence</span> student at Superior
              University, Lahore.
            </p>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="grid grid-cols-2 gap-5"
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-3xl border border-white/10 bg-white/[0.03] p-7 transition-transform duration-300 hover:-translate-y-1"
              >
                <dd
                  className={`bg-gradient-to-br ${stat.gradient} bg-clip-text font-display text-5xl font-bold text-transparent`}
                >
                  {stat.value}
                </dd>
                <dt className="mt-3 text-[15px] leading-snug text-zinc-400">{stat.label}</dt>
              </div>
            ))}
          </motion.dl>
        </div>
      </div>
    </section>
  );
}
