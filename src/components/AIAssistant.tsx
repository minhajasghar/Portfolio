"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Bot, Loader2 } from "lucide-react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

const SUGGESTIONS = [
  "What has Minhaj built at TNT?",
  "Tell me about Stafflytics AI",
  "What is Brandflux?",
  "How can I contact Minhaj?",
];

const KNOWLEDGE_BASE = {
  about:
    "Minhaj Asghar is an AI Engineer at TNT Innovations and a final-year BS Artificial Intelligence student at Superior University, Lahore (2023–2027, CGPA 3.39). He builds computer-vision systems, multi-agent automation, and full-stack AI products.",
  education:
    "Minhaj is in his final year of a BS in Artificial Intelligence at Superior University, Lahore (2023–2027), with a CGPA of 3.39 / 4.0.",
  projects:
    "His three production systems: Stafflytics AI (real-time restaurant intelligence — YOLOv11, InsightFace, ByteTrack over RTSP/WebRTC), Chaty-Waty (CrewAI multi-agent customer service across Facebook, Instagram, WhatsApp and Lazada, built at TNT Innovations), and Brandflux (autonomous brand-content platform, live at brandflux.tntinnov.com).",
  stafflytics:
    "Stafflytics AI turns existing IP cameras into restaurant business intelligence: real-time staff tracking, automated attendance, customer footfall counting, and performance analytics. Stack: YOLOv11, InsightFace, ByteTrack, OpenCV, MySQL, Tailscale VPN, MediaMTX, WebRTC and RTSP. It is also his final-year project.",
  brandflux:
    "Brandflux is a live autonomous content-generation platform: clients log in, submit their brand website and app, and receive ready-to-post content for Instagram, Facebook, and LinkedIn. Built with Next.js, TypeScript, Supabase, FastAPI, and Gemini AI. Live at brandflux.tntinnov.com.",
  skills:
    "Minhaj works across computer vision (OpenCV, YOLOv8/YOLO11, face recognition, real-time video), GenAI and agents (CrewAI, LangChain & RAG, Gemini API), full-stack development (Next.js, FastAPI, Laravel, Meta & REST APIs), data (MySQL, Supabase, Pandas/NumPy), and deployment (Vercel, Railway, Contabo VPS, PM2/Nginx).",
  contact:
    "You can reach Minhaj via the contact form on this page, by email at minhajasghar5@gmail.com, on WhatsApp at +92 332 0271743, or through GitHub (github.com/minhajasghar) and LinkedIn (linkedin.com/in/minhajasghar).",
  experience:
    "Minhaj is an AI Engineer & Full-Stack Developer at TNT Innovations (onsite, since April 2026), designing real-time video-analytics pipelines and deploying CV models on edge hardware. Before that he completed internships at Elevvo Pathways (ML), Digital Empowerment Pakistan (AI research), and Digicon Valley Software House (data science).",
};

const getLocalResponse = (query: string): string => {
  const q = query.toLowerCase();
  if (q.includes("stafflytics")) return KNOWLEDGE_BASE.stafflytics;
  if (q.includes("brandflux")) return KNOWLEDGE_BASE.brandflux;
  if (q.includes("project") || q.includes("built") || q.includes("work") || q.includes("chaty") || q.includes("tnt"))
    return KNOWLEDGE_BASE.projects;
  if (q.includes("education") || q.includes("university") || q.includes("gpa") || q.includes("degree") || q.includes("study") || q.includes("student"))
    return KNOWLEDGE_BASE.education;
  if (q.includes("skill") || q.includes("tech") || q.includes("language") || q.includes("stack"))
    return KNOWLEDGE_BASE.skills;
  if (q.includes("contact") || q.includes("email") || q.includes("hire") || q.includes("reach"))
    return KNOWLEDGE_BASE.contact;
  if (q.includes("experience") || q.includes("internship") || q.includes("job") || q.includes("role"))
    return KNOWLEDGE_BASE.experience;
  if (q.includes("about") || q.includes("who is") || q.includes("title")) return KNOWLEDGE_BASE.about;
  return "Good question! Minhaj is an AI Engineer at TNT Innovations and a final-year BS Artificial Intelligence student at Superior University, Lahore. Ask me about his projects (Stafflytics AI, Chaty-Waty, Brandflux), skills, or experience.";
};

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hi! I'm Minhaj's AI assistant. Ask me anything about his projects, skills, or experience — or tap a question below.",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping, isOpen]);

  const handleSend = async (text?: string) => {
    const userMessage = (text ?? input).trim();
    if (!userMessage || isTyping) return;

    setInput("");
    const nextMessages: Message[] = [...messages, { role: "user", content: userMessage }];
    setMessages(nextMessages);
    setIsTyping(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error ?? "Something went wrong.");
      }

      setMessages((prev) => [...prev, { role: "assistant", content: data.text }]);
    } catch (err) {
      console.error("AI chat unavailable, using local fallback:", err);
      setMessages((prev) => [...prev, { role: "assistant", content: getLocalResponse(userMessage) }]);
    } finally {
      setIsTyping(false);
    }
  };

  const showSuggestions = messages.length <= 1 && !isTyping;

  return (
    <>
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Ask Minhaj's AI assistant"
          className="group fixed bottom-4 right-4 z-50 flex items-center gap-2 bg-signal py-2.5 pl-3.5 pr-4 font-display text-[13px] font-semibold text-white shadow-[0_12px_36px_rgba(47,123,255,0.45)] transition-all hover:-translate-y-0.5 hover:bg-signal-bright active:scale-95 md:bottom-6 md:right-6 md:gap-2.5 md:py-3 md:pl-4 md:pr-5 md:text-sm"
        >
          <span className="relative">
            <MessageSquare size={20} />
            <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-white animate-pulse" aria-hidden="true" />
          </span>
          Ask Minhaj&apos;s AI
        </button>
      )}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            role="dialog"
            aria-label="Chat with Minhaj's AI assistant"
            className="fixed bottom-4 right-4 z-50 flex h-[min(560px,calc(100dvh-2rem))] w-[calc(100vw-2rem)] max-w-[400px] flex-col overflow-hidden border border-white/15 bg-ink shadow-2xl md:bottom-6 md:right-6"
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-panel px-4 py-3.5">
              <div className="flex items-center gap-3">
                <span className="border border-signal/30 bg-signal/10 p-2 text-signal-bright">
                  <Bot size={18} />
                </span>
                <div>
                  <h3 className="font-display text-sm font-semibold text-zinc-50">Minhaj&apos;s Assistant</h3>
                  <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
                    <span className="h-1.5 w-1.5 rounded-full bg-signal animate-pulse" aria-hidden="true" />
                    Online
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
                className="p-1.5 text-zinc-400 transition-colors hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-grow space-y-3.5 overflow-y-auto p-4">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: msg.role === "user" ? 16 : -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] px-3.5 py-2.5 text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "bg-signal text-white"
                        : "border border-white/10 bg-white/[0.04] text-zinc-200"
                    }`}
                  >
                    {msg.content}
                  </div>
                </motion.div>
              ))}

              {showSuggestions && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {SUGGESTIONS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => handleSend(q)}
                      className="border border-signal/40 bg-signal/10 px-3 py-2 text-left text-[13px] font-medium text-signal-bright transition-colors hover:bg-signal/20 hover:text-white"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="border border-white/10 bg-white/[0.04] px-3.5 py-2.5">
                    <Loader2 size={16} className="animate-spin text-signal-bright" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <form
              className="border-t border-white/10 bg-panel p-3.5"
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
            >
              <div className="flex gap-2">
                <label htmlFor="ai-chat-input" className="sr-only">
                  Ask about Minhaj&apos;s projects, skills, or experience
                </label>
                <input
                  id="ai-chat-input"
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about projects, skills..."
                  className="min-w-0 flex-grow border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-sm text-zinc-50 outline-none transition-colors placeholder:text-zinc-500 focus:border-signal"
                />
                <button
                  type="submit"
                  disabled={isTyping || !input.trim()}
                  aria-label="Send message"
                  className="shrink-0 bg-signal p-2.5 text-white transition-colors hover:bg-signal-bright disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Send size={18} />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
