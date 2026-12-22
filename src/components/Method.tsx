"use client";

import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";

const stages = [
  {
    step: "01",
    title: "Find the bottleneck",
    body: "Every build starts with the work that is stuck: posts nobody has time to publish, attendance nobody trusts, customers waiting for a reply. If the problem is not clear, the AI will not be either.",
    proof: "Brandflux began as one question — why does a brand still post by hand?",
    tone: "text-vermilion",
    ring: "border-vermilion/40 bg-vermilion/10",
  },
  {
    step: "02",
    title: "Build the smallest working system",
    body: "Not a demo, not a slide deck — the smallest version that does the real job end to end. A camera feed that recognises staff. An agent that answers from order data. Something you can run, not just watch.",
    proof: "Stafflytics AI runs on existing IP cameras, not new hardware.",
    tone: "text-pine",
    ring: "border-pine/40 bg-pine/10",
  },
  {
    step: "03",
    title: "Ship it live",
    body: "A system earns its keep in production: real users, real platforms, real failure modes. Deployment, scheduling, approvals and error handling are part of the build, not an afterthought.",
    proof: "Brandflux publishes to 6 platforms by itself, on schedule.",
    tone: "text-[#9a6b14]",
    ring: "border-mustard/60 bg-mustard/15",
  },
  {
    step: "04",
    title: "Measure, then improve",
    body: "Once it is live, the numbers decide what changes next — engagement, footfall, response quality. I would rather improve a working system than promise a perfect one.",
    proof: "Chaty-Waty answers across 4 platforms from one agent system.",
    tone: "text-vermilion",
    ring: "border-vermilion/40 bg-vermilion/10",
  },
];

export default function Method() {
  return (
    <section id="method" className="relative scroll-mt-24 py-24 md:py-32">
      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeader
          kicker="The Method"
          title="How the work gets done"
          subtitle="Four stages, the same every time — whether the system watches a restaurant floor or answers a customer at midnight."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stages.map((stage, i) => (
            <motion.article
              key={stage.step}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              className="flex min-w-0 flex-col rounded-[1.75rem] border border-sand bg-cream p-6 shadow-[0_18px_44px_rgba(23,21,18,0.07)] md:p-7"
            >
              <p className={`font-display text-sm font-bold tracking-[0.22em] ${stage.tone}`}>
                {stage.step}
              </p>
              <h3 className="mt-4 font-display text-2xl font-semibold leading-snug tracking-tight text-ink">
                {stage.title}
              </h3>
              <p className="mt-3 flex-1 leading-relaxed text-cocoa">{stage.body}</p>
              <p
                className={`mt-6 rounded-2xl border px-4 py-3 text-sm font-medium leading-relaxed text-ink/85 ${stage.ring}`}
              >
                {stage.proof}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
