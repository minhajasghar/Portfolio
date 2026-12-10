import { ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 pb-28 pt-10 md:pb-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-5 px-5 md:flex-row md:items-center md:px-8">
        <p className="text-sm text-zinc-400">
          © {new Date().getFullYear()} Minhaj Asghar — AI Engineer, Lahore, Pakistan.
        </p>
        <a
          href="#top"
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-400 transition-colors hover:text-cyan-300"
        >
          Back to top <ArrowUp size={15} />
        </a>
      </div>
    </footer>
  );
}
