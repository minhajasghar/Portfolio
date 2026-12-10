"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, Mail, MapPin } from "lucide-react";
import { Github, Linkedin, Whatsapp } from "./SocialIcons";

const socials = [
  { label: "GitHub — minhajasghar", href: "https://github.com/minhajasghar", icon: <Github size={20} /> },
  { label: "LinkedIn — minhajasghar", href: "https://linkedin.com/in/minhajasghar", icon: <Linkedin size={20} /> },
  { label: "WhatsApp — +92 332 0271743", href: "https://wa.me/923320271743", icon: <Whatsapp size={20} /> },
  { label: "Email — minhajasghar5@gmail.com", href: "mailto:minhajasghar5@gmail.com", icon: <Mail size={20} /> },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-24 pt-32 md:pb-32 md:pt-44">
      {/* soft colour glows */}
      <div
        className="pointer-events-none absolute -top-48 right-[-8%] h-[560px] w-[560px] rounded-full bg-violet-600/25 blur-[150px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-[-12%] top-1/3 h-[460px] w-[460px] rounded-full bg-blue-600/20 blur-[140px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-[-20%] right-1/4 h-[380px] w-[380px] rounded-full bg-cyan-500/15 blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <p className="inline-flex items-center rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-1.5 text-sm font-medium text-violet-200">
              AI Engineer @ TNT Innovations
            </p>

            <h1 className="mt-8 font-display text-6xl font-bold leading-[0.95] tracking-tight text-white sm:text-7xl lg:text-8xl">
              Minhaj
              <span className="text-gradient animate-gradient block">Asghar</span>
            </h1>

            <p className="mt-7 text-xl font-semibold text-cyan-300 md:text-2xl">
              AI/ML Engineer &amp; Full-Stack Developer
            </p>

            <p className="mt-5 max-w-xl text-lg leading-relaxed text-zinc-400 md:text-xl">
              I build multi-agent AI systems, computer vision pipelines, and full-stack
              products — from model to deployment.
            </p>

            <p className="mt-5 flex items-center gap-1.5 text-[15px] text-zinc-500">
              <MapPin size={16} className="text-violet-400" /> Lahore, Pakistan
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500 px-8 py-4 font-display font-semibold text-white shadow-[0_16px_44px_rgba(124,92,240,0.45)] transition-all hover:-translate-y-0.5 hover:shadow-[0_20px_52px_rgba(124,92,240,0.6)]"
              >
                View Projects
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="/Minhaj_Asghar_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-8 py-4 font-display font-semibold text-zinc-100 transition-colors hover:border-violet-400/50 hover:bg-violet-500/10"
              >
                View CV
                <Download size={18} className="text-zinc-400 transition-colors group-hover:text-cyan-300" />
              </a>
            </div>

            <div className="mt-12 flex items-center gap-5">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="text-zinc-500 transition-colors hover:text-cyan-300"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="relative mx-auto w-full max-w-[400px] lg:justify-self-end"
          >
            {/* colourful glow behind the photo */}
            <div
              className="absolute -inset-8 rounded-[3rem] bg-gradient-to-br from-blue-600/40 via-violet-600/40 to-cyan-500/35 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative rounded-[2rem] bg-gradient-to-br from-blue-500 via-violet-500 to-cyan-400 p-[2px] shadow-[0_32px_80px_rgba(0,0,0,0.55)]">
              <div className="overflow-hidden rounded-[calc(2rem-2px)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/me.jpeg"
                  alt="Minhaj Asghar"
                  className="aspect-[4/5] w-full object-cover object-[center_18%]"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
