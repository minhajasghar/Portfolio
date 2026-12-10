"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, MapPin } from "lucide-react";
import { Github, Gmail, Linkedin, Whatsapp } from "./SocialIcons";

const socials = [
  {
    label: "GitHub — minhajasghar",
    href: "https://github.com/minhajasghar",
    icon: <Github size={20} />,
    hover: "hover:bg-[#171515] hover:text-white",
  },
  {
    label: "LinkedIn — minhajasghar",
    href: "https://linkedin.com/in/minhajasghar",
    icon: <Linkedin size={20} />,
    hover: "hover:bg-[#0a66c2] hover:text-white",
  },
  {
    label: "WhatsApp — +92 332 0271743",
    href: "https://wa.me/923320271743",
    icon: <Whatsapp size={20} />,
    hover: "hover:bg-[#25d366] hover:text-white",
  },
  {
    label: "Email — minhajasghar5@gmail.com",
    href: "mailto:minhajasghar5@gmail.com",
    icon: <Gmail size={20} />,
    hover: "hover:bg-[#ea4335] hover:text-white",
  },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-36 pt-28 md:pb-32 md:pt-44">
      {/* soft warm glows on ivory */}
      <div
        className="pointer-events-none absolute -top-48 right-[-8%] h-[560px] w-[560px] rounded-full bg-mustard/30 blur-[150px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-[-12%] top-1/3 h-[460px] w-[460px] rounded-full bg-vermilion/15 blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <p className="inline-flex items-center rounded-full border border-vermilion/35 bg-vermilion/10 px-4 py-1.5 text-sm font-semibold text-vermilion-dark">
              AI Engineer @ TNT Innovations
            </p>

            {/*
              Editorial serif headline. leading-[1.12] + pb on the surname
              line give the "g" descender full room — no clipping.
            */}
            <h1 className="mt-8 font-display text-6xl font-semibold leading-[1.12] tracking-tight text-ink sm:text-7xl lg:text-8xl">
              Minhaj
              <span className="block pb-3 font-medium italic text-vermilion">Asghar</span>
            </h1>

            <p className="mt-4 text-xl font-semibold text-pine md:text-2xl">
              AI/ML Engineer &amp; Full-Stack Developer
            </p>

            <p className="mt-5 max-w-xl text-lg leading-relaxed text-cocoa md:text-xl">
              I build multi-agent AI systems, computer vision pipelines, and full-stack
              products — from model to deployment.
            </p>

            <p className="mt-5 flex items-center gap-1.5 text-[15px] font-medium text-cocoa">
              <MapPin size={16} className="text-vermilion" /> Lahore, Pakistan
            </p>

            <div className="mt-9 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-vermilion px-6 py-3.5 sm:px-8 sm:py-4 font-semibold text-white shadow-[0_16px_40px_rgba(228,87,46,0.35)] transition-all hover:-translate-y-0.5 hover:bg-vermilion-dark hover:shadow-[0_20px_48px_rgba(228,87,46,0.45)]"
              >
                View Projects
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="/Minhaj_Asghar_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border-2 border-ink/80 bg-transparent px-6 py-3 sm:px-8 sm:py-[14px] font-semibold text-ink transition-colors hover:bg-ink hover:text-ivory"
              >
                View CV
                <Download size={18} />
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-3 pr-16 sm:pr-0">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className={`flex h-11 w-11 items-center justify-center rounded-full border border-sand bg-cream text-ink shadow-[0_6px_18px_rgba(23,21,18,0.06)] transition-all hover:-translate-y-0.5 ${s.hover}`}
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
            {/* warm offset frame behind the clean photo — nothing on the picture */}
            <div
              className="absolute -inset-3 rotate-2 rounded-[2.25rem] bg-mustard/50"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-[2rem] border-4 border-cream shadow-[0_32px_70px_rgba(23,21,18,0.22)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/me.jpeg"
                alt="Minhaj Asghar"
                className="aspect-[4/5] w-full object-cover object-[center_18%]"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
