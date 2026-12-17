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
  "What is Brandflux?",
  "Tell me about Stafflytics AI",
  "How can I contact Minhaj?",
];

const KNOWLEDGE_BASE = {
  about:
    "Minhaj Asghar is an AI Engineer at TNT Innovations and a final-year BS Artificial Intelligence student at Superior University, Lahore (2023–2027, CGPA 3.39). He has built 10+ projects across computer vision, multi-agent automation, and full-stack AI products.",
  education:
    "Minhaj is in his final year of a BS in Artificial Intelligence at Superior University, Lahore (2023–2027), with a CGPA of 3.39 / 4.0.",
  projects:
    "Minhaj has built 10+ projects. Featured first is Brandflux, a live AI social-media automation SaaS that scans a client's website into a brand kit, generates branded posts, and auto-publishes them to Instagram, Facebook, LinkedIn, X, TikTok and YouTube Shorts (brandflux.tntinnov.com). Then Stafflytics AI, his flagship final-year project (real-time restaurant intelligence — YOLOv11, InsightFace, ByteTrack over RTSP/WebRTC), and Chaty-Waty (CrewAI multi-agent customer service across Facebook, Instagram, WhatsApp and Lazada, built at TNT Innovations).",
  stafflytics:
    "Stafflytics AI turns existing IP cameras into restaurant business intelligence: real-time staff tracking, automated attendance, customer footfall counting, and performance analytics. Stack: YOLOv11, InsightFace, ByteTrack, OpenCV, MySQL, Tailscale VPN, MediaMTX, WebRTC and RTSP. It is also his final-year project.",
  brandflux:
    "Brandflux is a live AI social-media automation SaaS — it doesn't just create content, it posts it too. It scans the client's website to build a reusable brand kit (voice, colours, offerings, logo with background removed and composited onto designs), generates two branded post variants with platform-tailored captions and hashtags from a quick daily check-in, and then auto-publishes: one-click Post Now, or schedule on the content calendar and a background agent publishes to Instagram, Facebook, LinkedIn, X, TikTok and YouTube Shorts. It also has team approver accounts, engagement analytics with AI recommendations, and autopilot planning on higher tiers. Built with Next.js, TypeScript, Supabase, FastAPI, and Gemini AI. Live at brandflux.tntinnov.com.",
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
  return "Good question! Minhaj is an AI Engineer at TNT Innovations and a final-year BS Artificial Intelligence student at Superior University, Lahore. Ask me about his projects (Brandflux, Stafflytics AI, Chaty-Waty), skills, or experience.";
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
          title="Ask Minhaj's AI"
          className="group fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] z-50 flex h-14 w-14 items-center justify-center rounded-full bg-vermilion text-sm font-semibold text-white shadow-[0_16px_40px_rgba(228,87,46,0.45)] transition-all hover:-translate-y-0.5 hover:bg-vermilion-dark active:scale-95 sm:h-auto sm:w-auto sm:gap-2.5 sm:py-3.5 sm:pl-5 sm:pr-6 md:bottom-6 md:right-6"
        >
          <MessageSquare size={22} />
          <span className="hidden sm:inline">Ask Minhaj&apos;s AI</span>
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
            className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] z-50 flex h-[min(560px,calc(100dvh-2rem))] w-[calc(100vw-2rem)] max-w-[400px] flex-col overflow-hidden rounded-[1.75rem] border border-sand bg-ivory shadow-[0_32px_80px_rgba(23,21,18,0.28)] md:bottom-6 md:right-6"
          >
            <div className="flex items-center justify-between border-b border-sand bg-cream px-4 py-3.5">
              <div className="flex items-center gap-3">
                <span className="rounded-2xl bg-pine p-2.5 text-white">
                  <Bot size={18} />
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold text-ink">Minhaj&apos;s Assistant</h3>
                  <p className="text-xs font-medium text-cocoa">Ask me about Minhaj</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
                className="p-1.5 text-cocoa transition-colors hover:text-vermilion"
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
                    className={`max-w-[85%] rounded-3xl px-4 py-3 text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "rounded-br-lg bg-vermilion text-white"
                        : "rounded-bl-lg border border-sand bg-cream text-ink/90"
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
                      className="rounded-full border border-vermilion/40 bg-vermilion/10 px-4 py-2 text-left text-[13px] font-medium text-vermilion-dark transition-colors hover:bg-vermilion hover:text-white"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="rounded-3xl rounded-bl-lg border border-sand bg-cream px-4 py-3">
                    <Loader2 size={16} className="animate-spin text-vermilion" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <form
              className="border-t border-sand bg-cream p-3.5"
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
                  className="min-w-0 flex-grow rounded-full border border-sand bg-ivory px-4 py-2.5 text-sm text-ink outline-none transition-colors placeholder:text-cocoa/60 focus:border-vermilion"
                />
                <button
                  type="submit"
                  disabled={isTyping || !input.trim()}
                  aria-label="Send message"
                  className="shrink-0 rounded-full bg-vermilion p-3 text-white transition-all hover:-translate-y-0.5 hover:bg-vermilion-dark disabled:cursor-not-allowed disabled:opacity-40"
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
