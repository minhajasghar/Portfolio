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
    chip: "bg-vermilion text-white shadow-[0_10px_26px_rgba(228,87,46,0.35)]",
  },
  {
    category: "Computer Vision",
    icon: Cpu,
    items: ["OpenCV", "YOLOv8 / YOLO11", "CNNs", "Face Recognition", "Real-time Video Processing"],
    chip: "bg-pine text-white shadow-[0_10px_26px_rgba(14,90,86,0.35)]",
  },
  {
    category: "GenAI & Automation",
    icon: PenTool,
    items: ["CrewAI & Multi-Agent Systems", "LangChain & RAG", "AI Agents", "Gemini API", "Prompt Engineering"],
    chip: "bg-ink text-mustard shadow-[0_10px_26px_rgba(23,21,18,0.3)]",
  },
  {
    category: "Full-Stack Development",
    icon: Terminal,
    items: ["Next.js", "FastAPI", "Laravel", "Node.js / Express", "Meta & REST APIs"],
    chip: "bg-mustard text-ink shadow-[0_10px_26px_rgba(233,180,76,0.45)]",
  },
  {
    category: "Data & Databases",
    icon: Database,
    items: ["MySQL", "SQLite", "Prisma", "Supabase", "Pandas / NumPy"],
    chip: "bg-pine text-white shadow-[0_10px_26px_rgba(14,90,86,0.35)]",
  },
  {
    category: "Deployment & Tools",
    icon: Layout,
    items: ["Vercel", "Railway", "Contabo VPS", "PM2 / Nginx", "GitHub"],
    chip: "bg-vermilion text-white shadow-[0_10px_26px_rgba(228,87,46,0.35)]",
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

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.category}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: (index % 3) * 0.08, duration: 0.5 }}
              className="group min-w-0 rounded-3xl border border-sand bg-cream p-6 sm:p-8 shadow-[0_14px_36px_rgba(23,21,18,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_rgba(23,21,18,0.1)]"
            >
              <span
                className={`inline-flex rounded-2xl p-3 transition-transform duration-300 group-hover:scale-110 ${skill.chip}`}
              >
                <skill.icon size={22} />
              </span>
              <h3 className="mt-6 font-display text-xl font-semibold text-ink">{skill.category}</h3>
              <ul className="mt-5 space-y-3">
                {skill.items.map((item) => (
                  <li key={item} className="text-[15px] leading-relaxed text-cocoa">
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
