"use client";

import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import { Brain, Cpu, Database, Layout, PenTool, Terminal, type LucideIcon } from "lucide-react";

interface SkillGroup {
  category: string;
  icon: LucideIcon;
  items: string[];
  evidence: string;
}

const skills: SkillGroup[] = [
  {
    category: "Machine Learning",
    icon: Brain,
    items: ["Supervised & Unsupervised Learning", "Feature Engineering", "Model Evaluation"],
    evidence: "Shipped in Stafflytics AI analytics",
  },
  {
    category: "Computer Vision",
    icon: Cpu,
    items: ["OpenCV", "YOLOv8 / YOLO11", "CNNs", "Face Recognition", "Real-time Video Processing"],
    evidence: "Shipped in Stafflytics AI tracking",
  },
  {
    category: "GenAI & Automation",
    icon: PenTool,
    items: ["CrewAI & Multi-Agent Systems", "LangChain & RAG", "AI Agents", "Gemini API", "Prompt Engineering"],
    evidence: "Shipped in Chaty-Waty & Brandflux",
  },
  {
    category: "Full-Stack Development",
    icon: Terminal,
    items: ["Next.js", "FastAPI", "Laravel", "Node.js / Express", "Meta & REST APIs"],
    evidence: "Shipped in Brandflux & Chaty-Waty",
  },
  {
    category: "Data & Databases",
    icon: Database,
    items: ["MySQL", "SQLite", "Prisma", "Supabase", "Pandas / NumPy"],
    evidence: "MySQL & Supabase in production systems",
  },
  {
    category: "Deployment & Tools",
    icon: Layout,
    items: ["Vercel", "Railway", "Contabo VPS", "PM2 / Nginx", "GitHub"],
    evidence: "Brandflux is live for clients",
  },
];

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 border-y border-white/5 bg-panel/40 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeader
          index="03"
          kicker="Skills"
          title="Tools, proven in production"
          subtitle="Not a keyword list — every group below is tied to a system that actually shipped."
        />

        <div className="grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.category}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: (index % 3) * 0.08, duration: 0.5 }}
              className="group bg-ink p-6 transition-colors hover:bg-panel md:p-7"
            >
              <div className="flex items-start justify-between">
                <span className="border border-signal/30 bg-signal/10 p-2.5 text-signal-bright transition-transform group-hover:scale-110">
                  <skill.icon size={20} />
                </span>
                <span className="font-mono text-[11px] tracking-[0.25em] text-zinc-600">
                  /0{index + 1}
                </span>
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold text-zinc-50">{skill.category}</h3>
              <ul className="mt-4 space-y-2.5">
                {skill.items.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm text-zinc-400">
                    <span className="h-1 w-1 shrink-0 rotate-45 bg-signal" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-white/5 pt-4 font-mono text-[10px] uppercase leading-relaxed tracking-[0.18em] text-signal-bright/90">
                {skill.evidence}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
