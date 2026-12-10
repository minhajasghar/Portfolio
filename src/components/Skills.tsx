"use client";

import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import { Brain, Cpu, Database, Layout, PenTool, Terminal, type LucideIcon } from "lucide-react";

interface SkillGroup {
  category: string;
  icon: LucideIcon;
  items: string[];
  chip: string;
}

const skills: SkillGroup[] = [
  {
    category: "Machine Learning",
    icon: Brain,
    items: ["Supervised & Unsupervised Learning", "Feature Engineering", "Model Evaluation"],
    chip: "from-blue-500 to-cyan-400 shadow-[0_10px_28px_rgba(56,189,248,0.35)]",
  },
  {
    category: "Computer Vision",
    icon: Cpu,
    items: ["OpenCV", "YOLOv8 / YOLO11", "CNNs", "Face Recognition", "Real-time Video Processing"],
    chip: "from-cyan-400 to-teal-300 shadow-[0_10px_28px_rgba(45,212,191,0.35)]",
  },
  {
    category: "GenAI & Automation",
    icon: PenTool,
    items: ["CrewAI & Multi-Agent Systems", "LangChain & RAG", "AI Agents", "Gemini API", "Prompt Engineering"],
    chip: "from-violet-500 to-fuchsia-400 shadow-[0_10px_28px_rgba(192,132,252,0.35)]",
  },
  {
    category: "Full-Stack Development",
    icon: Terminal,
    items: ["Next.js", "FastAPI", "Laravel", "Node.js / Express", "Meta & REST APIs"],
    chip: "from-indigo-500 to-blue-400 shadow-[0_10px_28px_rgba(99,102,241,0.35)]",
  },
  {
    category: "Data & Databases",
    icon: Database,
    items: ["MySQL", "SQLite", "Prisma", "Supabase", "Pandas / NumPy"],
    chip: "from-sky-500 to-violet-400 shadow-[0_10px_28px_rgba(129,140,248,0.35)]",
  },
  {
    category: "Deployment & Tools",
    icon: Layout,
    items: ["Vercel", "Railway", "Contabo VPS", "PM2 / Nginx", "GitHub"],
    chip: "from-amber-400 to-orange-500 shadow-[0_10px_28px_rgba(251,146,60,0.35)]",
  },
];

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 py-24 md:py-36">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeader
          kicker="Skills"
          title="Tools, proven in production"
          subtitle="Every group below is tied to a system that actually shipped."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.category}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: (index % 3) * 0.08, duration: 0.5 }}
              className="group rounded-3xl border border-white/10 bg-white/[0.03] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.05]"
            >
              <span
                className={`inline-flex rounded-2xl bg-gradient-to-br p-3 text-white transition-transform duration-300 group-hover:scale-110 ${skill.chip}`}
              >
                <skill.icon size={22} />
              </span>
              <h3 className="mt-6 font-display text-xl font-semibold text-white">{skill.category}</h3>
              <ul className="mt-5 space-y-3">
                {skill.items.map((item) => (
                  <li key={item} className="text-[15px] leading-relaxed text-zinc-400">
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
