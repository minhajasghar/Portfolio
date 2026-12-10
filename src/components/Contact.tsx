"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail, MapPin, Send } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { Github, Linkedin, Whatsapp } from "./SocialIcons";

const contactLinks = [
  { icon: <Mail size={20} />, label: "Email", value: "minhajasghar5@gmail.com", href: "mailto:minhajasghar5@gmail.com" },
  { icon: <Whatsapp size={20} />, label: "WhatsApp", value: "+92 332 0271743", href: "https://wa.me/923320271743" },
  { icon: <Github size={20} />, label: "GitHub", value: "github.com/minhajasghar", href: "https://github.com/minhajasghar" },
  { icon: <Linkedin size={20} />, label: "LinkedIn", value: "linkedin.com/in/minhajasghar", href: "https://linkedin.com/in/minhajasghar" },
];

const inputClasses =
  "w-full border border-white/10 bg-white/[0.03] px-4 py-3 text-zinc-50 placeholder:text-zinc-500 outline-none transition-colors focus:border-signal";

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
    <section id="contact" className="relative scroll-mt-24 overflow-hidden py-24 md:py-32">
      <div
        className="pointer-events-none absolute bottom-[-30%] right-[-10%] h-[480px] w-[480px] rounded-full bg-signal/10 blur-[130px]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeader
          index="06"
          kicker="Contact"
          title="Build something that ships"
          subtitle="Interested in collaborating, hiring, or just want to talk AI systems? My inbox is open."
        />

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <div className="border-t border-white/10">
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
                  className="group flex items-center gap-4 border-b border-white/10 py-5 transition-colors hover:bg-white/[0.015] md:px-3"
                >
                  <span className="border border-signal/30 bg-signal/10 p-2.5 text-signal-bright">
                    {link.icon}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
                      {link.label}
                    </span>
                    <span className="mt-0.5 block truncate font-medium text-zinc-100">{link.value}</span>
                  </span>
                  <ArrowUpRight
                    size={18}
                    className="shrink-0 text-zinc-600 transition-all group-hover:translate-x-0.5 group-hover:text-signal-bright"
                  />
                </motion.a>
              ))}

              <div className="flex items-center gap-4 border-b border-white/10 py-5 md:px-3">
                <span className="border border-white/10 bg-white/[0.03] p-2.5 text-zinc-400">
                  <MapPin size={20} />
                </span>
                <span>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
                    Location
                  </span>
                  <span className="mt-0.5 block font-medium text-zinc-100">Lahore, Pakistan</span>
                </span>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
            className="bbox h-fit border border-white/10 bg-panel p-6 md:p-8"
          >
            <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.25em] text-zinc-400">
              Send a message
            </p>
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
                className="flex w-full items-center justify-center gap-2 bg-signal py-4 font-display font-semibold text-white shadow-[0_0_28px_rgba(47,123,255,0.3)] transition-all hover:bg-signal-bright disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
                <Send size={18} />
              </button>

              {status === "success" && (
                <p role="status" className="text-center text-sm font-medium text-signal-bright">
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
