import { ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink pb-28 pt-10 md:pb-10">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-5 px-5 md:flex-row md:items-center md:px-8">
        <p className="text-sm text-zinc-400">
          © {new Date().getFullYear()} Minhaj Asghar — AI Engineer, Lahore, Pakistan.
        </p>
        <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.25em] text-zinc-500">
          <span className="h-1.5 w-1.5 rounded-full bg-signal animate-pulse" aria-hidden="true" />
          AI systems, live in production
        </p>
        <a
          href="#top"
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.25em] text-zinc-400 transition-colors hover:text-signal-bright"
        >
          Back to top <ArrowUp size={14} />
        </a>
      </div>
    </footer>
  );
}
