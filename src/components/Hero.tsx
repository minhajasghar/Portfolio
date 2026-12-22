"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, Download, MapPin } from "lucide-react";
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

function CountUp({
  end,
  decimals = 0,
  suffix = "",
}: {
  end: number;
  decimals?: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(() =>
    reduceMotion ? end.toFixed(decimals) + suffix : (0).toFixed(decimals) + suffix,
  );

  useEffect(() => {
    if (reduceMotion) {
      setDisplay(end.toFixed(decimals) + suffix);
      return;
    }
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        observer.disconnect();
        const duration = 1200;
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          setDisplay((end * eased).toFixed(decimals) + suffix);
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [end, decimals, suffix, reduceMotion]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
    </span>
  );
}

export default function Hero() {
  // Stagger in as the intro curtain lifts (~1.5s); no delay for reduced motion.
  const reduceMotion = useReducedMotion();
  const base = reduceMotion ? 0 : 1.55;
  return (
    <section
      id="top"
      className="relative flex min-h-svh flex-col justify-center overflow-hidden pb-20 pt-28 md:pb-24 md:pt-36"
    >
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
            transition={{ duration: 0.7, ease: "easeOut", delay: base }}
          >
            {/*
              Editorial serif headline. leading-[1.12] + pb on the surname
              line give the "g" descender full room — no clipping.
            */}
            <h1 className="font-display text-7xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-8xl lg:text-[6.75rem]">
              Minhaj
              <span className="block pb-3 font-medium italic text-vermilion">Asghar</span>
            </h1>

            <p className="mt-6 text-3xl font-bold tracking-tight text-pine md:text-4xl">
              AI Engineer
            </p>
            <p className="mt-2 text-base font-medium text-cocoa md:text-lg">
              TNT Innovations · Full-Stack Developer
            </p>

            <p className="mt-5 max-w-xl text-lg leading-relaxed text-cocoa md:text-xl">
              Multi-agent systems, computer vision pipelines, and full-stack products —
              built end to end, shipped live, and measured in production.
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
            transition={{ duration: 0.8, ease: "easeOut", delay: base + 0.15 }}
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

        {/* honest proof strip — every figure checkable on this page */}
        <motion.dl
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: base + 0.3 }}
          className="mt-16 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-sand pt-8 md:mt-20 lg:grid-cols-4"
        >
          {[
            { end: 10, suffix: "+", decimals: 0, label: "Projects built" },
            { end: 6, suffix: "", decimals: 0, label: "Platforms Brandflux publishes to" },
            { end: 4, suffix: "", decimals: 0, label: "Platforms Chaty-Waty answers on" },
            { end: 3.39, suffix: "", decimals: 2, label: "CGPA · BS AI, final year" },
          ].map((stat) => (
            <div key={stat.label} className="flex min-w-0 flex-col">
              <dt className="order-2 mt-1 text-sm font-medium leading-snug text-cocoa">
                {stat.label}
              </dt>
              <dd className="order-1 font-display text-4xl font-semibold tracking-tight text-ink md:text-5xl">
                <CountUp end={stat.end} decimals={stat.decimals} suffix={stat.suffix} />
              </dd>
            </div>
          ))}
        </motion.dl>

        <a
          href="#about"
          className="group mt-12 inline-flex items-center gap-2 text-sm font-semibold text-cocoa transition-colors hover:text-vermilion"
        >
          <ArrowDown
            size={16}
            className="animate-bounce text-vermilion"
            aria-hidden="true"
          />
          Scroll — the work is below
        </a>
      </div>
    </section>
  );
}
