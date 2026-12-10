"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail, MapPin, Send } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { Github, Linkedin, Whatsapp } from "./SocialIcons";

const contactLinks = [
  {
    icon: <Mail size={20} />,
    label: "Email",
    value: "minhajasghar5@gmail.com",
    href: "mailto:minhajasghar5@gmail.com",
    chip: "from-blue-500 to-cyan-400",
  },
  {
    icon: <Whatsapp size={20} />,
    label: "WhatsApp",
    value: "+92 332 0271743",
    href: "https://wa.me/923320271743",
    chip: "from-emerald-400 to-teal-400",
  },
  {
    icon: <Github size={20} />,
    label: "GitHub",
    value: "github.com/minhajasghar",
    href: "https://github.com/minhajasghar",
    chip: "from-violet-500 to-fuchsia-400",
  },
  {
    icon: <Linkedin size={20} />,
    label: "LinkedIn",
    value: "linkedin.com/in/minhajasghar",
    href: "https://linkedin.com/in/minhajasghar",
    chip: "from-sky-500 to-indigo-400",
  },
];

const inputClasses =
  "w-full rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-3.5 text-zinc-50 placeholder:text-zinc-500 outline-none transition-colors focus:border-violet-400/60";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus("idle");

    const formData = new FormData(event.currentTarget);
    formData.append("access_key", process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setStatus("success");
        (event.target as HTMLFormElement).reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden py-24 md:py-36">
      <div
        className="pointer-events-none absolute bottom-[-30%] right-[-10%] h-[480px] w-[480px] rounded-full bg-violet-600/15 blur-[140px]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeader
          kicker="Contact"
          title="Let's build something great"
          subtitle="Interested in collaborating, hiring, or just want to talk AI? My inbox is open."
        />

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-4">
            {contactLinks.map((link, index) => (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                aria-label={`${link.label}: ${link.value}`}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: index * 0.07, duration: 0.45 }}
                className="group flex items-center gap-5 rounded-3xl border border-white/10 bg-white/[0.03] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.05]"
              >
                <span
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-white ${link.chip}`}
                >
                  {link.icon}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">
                    {link.label}
                  </span>
                  <span className="mt-1 block truncate font-medium text-zinc-100">{link.value}</span>
                </span>
                <ArrowUpRight
                  size={18}
                  className="shrink-0 text-zinc-600 transition-all group-hover:translate-x-0.5 group-hover:text-cyan-300"
                />
              </motion.a>
            ))}

            <div className="flex items-center gap-5 rounded-3xl border border-white/10 bg-white/[0.03] p-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-white">
                <MapPin size={20} />
              </span>
              <span>
                <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">
                  Location
                </span>
                <span className="mt-1 block font-medium text-zinc-100">Lahore, Pakistan</span>
              </span>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
            className="h-fit rounded-[2rem] border border-white/10 bg-panel p-7 md:p-9"
          >
            <p className="mb-7 font-display text-xl font-semibold text-white">Send a message</p>
            <form onSubmit={onSubmit} className="space-y-5">
              <div>
                <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-zinc-300">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  className={inputClasses}
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-zinc-300">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className={inputClasses}
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-zinc-300">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  className={`${inputClasses} resize-y`}
                  placeholder="How can I help you?"
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500 py-4 font-display font-semibold text-white shadow-[0_16px_44px_rgba(124,92,240,0.4)] transition-all hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
                <Send size={18} />
              </button>

              {status === "success" && (
                <p role="status" className="text-center text-sm font-medium text-cyan-300">
                  Message sent successfully! I&apos;ll get back to you soon.
                </p>
              )}
              {status === "error" && (
                <p role="alert" className="text-center text-sm font-medium text-red-400">
                  Something went wrong. Please try again, or email me directly.
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
