"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin, Send } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { Github, Gmail, Linkedin, Whatsapp } from "./SocialIcons";

const contactLinks = [
  {
    icon: <Gmail size={20} />,
    label: "Email",
    value: "minhajasghar5@gmail.com",
    href: "mailto:minhajasghar5@gmail.com",
    chip: "bg-[#ea4335] text-white",
  },
  {
    icon: <Whatsapp size={20} />,
    label: "WhatsApp",
    value: "+92 332 0271743",
    href: "https://wa.me/923320271743",
    chip: "bg-[#25d366] text-white",
  },
  {
    icon: <Github size={20} />,
    label: "GitHub",
    value: "github.com/minhajasghar",
    href: "https://github.com/minhajasghar",
    chip: "bg-[#171515] text-white",
  },
  {
    icon: <Linkedin size={20} />,
    label: "LinkedIn",
    value: "linkedin.com/in/minhajasghar",
    href: "https://linkedin.com/in/minhajasghar",
    chip: "bg-[#0a66c2] text-white",
  },
];

const inputClasses =
  "w-full min-w-0 max-w-full rounded-2xl border border-sand bg-ivory px-5 py-3.5 text-ink placeholder:text-cocoa/60 outline-none transition-colors focus:border-vermilion";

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
    <section id="contact" className="relative scroll-mt-24 overflow-hidden pb-36 pt-24 md:py-36">
      <div
        className="pointer-events-none absolute bottom-[-30%] right-[-10%] h-[480px] w-[480px] rounded-full bg-mustard/25 blur-[140px]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeader
          kicker="Contact"
          title="Let's build something great"
          subtitle="Interested in collaborating, hiring, or just want to talk AI? My inbox is open."
        />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="min-w-0 space-y-4">
            {contactLinks.map((link, index) => (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                aria-label={`${link.label}: ${link.value}`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: index * 0.07, duration: 0.45 }}
                className="group flex w-full min-w-0 max-w-full items-center gap-4 rounded-3xl border border-sand bg-cream p-4 sm:gap-5 sm:p-5 shadow-[0_12px_32px_rgba(23,21,18,0.05)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(23,21,18,0.09)]"
              >
                <span
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${link.chip}`}
                >
                  {link.icon}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-cocoa">
                    {link.label}
                  </span>
                  <span className="mt-1 block truncate text-[15px] font-semibold text-ink sm:text-base">{link.value}</span>
                </span>
                <ArrowUpRight
                  size={18}
                  className="shrink-0 text-cocoa/60 transition-all group-hover:translate-x-0.5 group-hover:text-vermilion"
                />
              </motion.a>
            ))}

            <div className="flex w-full min-w-0 max-w-full items-center gap-4 rounded-3xl border border-sand bg-cream p-4 sm:gap-5 sm:p-5 shadow-[0_12px_32px_rgba(23,21,18,0.05)]">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-mustard text-ink">
                <MapPin size={20} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-cocoa">
                  Location
                </span>
                <span className="mt-1 block font-semibold text-ink">Lahore, Pakistan</span>
              </span>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
            className="h-fit min-w-0 rounded-[2rem] border border-sand bg-cream p-5 sm:p-7 shadow-[0_24px_56px_rgba(23,21,18,0.1)] md:p-9"
          >
            <p className="mb-7 font-display text-2xl font-semibold text-ink">Send a message</p>
            <form onSubmit={onSubmit} className="space-y-5">
              <div>
                <label htmlFor="contact-name" className="mb-2 block text-sm font-semibold text-ink">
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
                <label htmlFor="contact-email" className="mb-2 block text-sm font-semibold text-ink">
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
                <label htmlFor="contact-message" className="mb-2 block text-sm font-semibold text-ink">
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
                className="flex w-full items-center justify-center gap-2 rounded-full bg-vermilion py-4 font-semibold text-white shadow-[0_16px_40px_rgba(228,87,46,0.35)] transition-all hover:-translate-y-0.5 hover:bg-vermilion-dark disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
                <Send size={18} />
              </button>

              {status === "success" && (
                <p role="status" className="text-center text-sm font-semibold text-pine">
                  Message sent successfully! I&apos;ll get back to you soon.
                </p>
              )}
              {status === "error" && (
                <p role="alert" className="text-center text-sm font-semibold text-[#b3261e]">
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
