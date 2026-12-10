"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Mail, Menu, X } from "lucide-react";
import { Github, Linkedin, Whatsapp } from "./SocialIcons";

const navItems = [
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

const socials = [
  { label: "GitHub — minhajasghar", href: "https://github.com/minhajasghar", icon: <Github size={19} /> },
  { label: "LinkedIn — minhajasghar", href: "https://linkedin.com/in/minhajasghar", icon: <Linkedin size={19} /> },
  { label: "WhatsApp — +92 332 0271743", href: "https://wa.me/923320271743", icon: <Whatsapp size={19} /> },
  { label: "Email — minhajasghar5@gmail.com", href: "mailto:minhajasghar5@gmail.com", icon: <Mail size={19} /> },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      aria-label="Primary"
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-all duration-300",
        scrolled || open
          ? "border-white/10 bg-ink/85 py-3 backdrop-blur-xl"
          : "border-transparent bg-transparent py-5"
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 md:px-8">
        <a
          href="#top"
          aria-label="Minhaj Asghar — back to top"
          className="font-display text-2xl font-bold tracking-tight text-white"
        >
          M<span className="text-gradient">A</span>
          <span className="text-zinc-500">.</span>
        </a>

        <div className="hidden items-center gap-9 md:flex">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-[15px] font-medium text-zinc-400 transition-colors hover:text-white"
            >
              {item.name}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden items-center gap-4 sm:flex">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="text-zinc-400 transition-colors hover:text-cyan-300"
              >
                {s.icon}
              </a>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="rounded-full border border-white/10 p-2 text-zinc-200 md:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-white/5 px-5 pb-5 pt-3 md:hidden">
          <div className="flex flex-col">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-white/5 py-3.5 text-base font-medium text-zinc-200"
              >
                {item.name}
              </a>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-5">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="text-zinc-300"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
