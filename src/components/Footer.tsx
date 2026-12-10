import { ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-ink pb-28 pt-12 text-ivory md:pb-12">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-5 px-5 md:flex-row md:items-center md:px-8">
        <p className="font-display text-2xl font-semibold">
          Minhaj <span className="italic text-mustard">Asghar</span>
          <span className="mt-1 block font-sans text-sm font-normal text-ivory/70">
            © {new Date().getFullYear()} — AI Engineer, Lahore, Pakistan.
          </span>
        </p>
        <a
          href="#top"
          className="inline-flex items-center gap-2 rounded-full border border-ivory/25 px-5 py-2.5 text-sm font-medium text-ivory transition-colors hover:border-vermilion hover:bg-vermilion hover:text-white"
        >
          Back to top <ArrowUp size={15} />
        </a>
      </div>
    </footer>
  );
}
