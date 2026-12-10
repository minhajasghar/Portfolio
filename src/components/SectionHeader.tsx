interface SectionHeaderProps {
  kicker: string;
  title: string;
  subtitle?: string;
}

export default function SectionHeader({ kicker, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="mb-14 md:mb-20">
      <p className="inline-flex items-center rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">
        {kicker}
      </p>
      <h2 className="mt-6 font-display text-4xl font-bold tracking-tight text-white md:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-zinc-400">{subtitle}</p>
      )}
    </div>
  );
}
