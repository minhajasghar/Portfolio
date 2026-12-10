interface SectionHeaderProps {
  index: string;
  kicker: string;
  title: string;
  subtitle?: string;
}

export default function SectionHeader({ index, kicker, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="mb-12 md:mb-16">
      <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] text-signal-bright">
        <span className="h-1.5 w-1.5 rounded-full bg-signal animate-pulse" aria-hidden="true" />
        <span>{index}</span>
        <span className="text-zinc-500">/</span>
        <span>{kicker}</span>
        <span className="h-px flex-1 bg-gradient-to-r from-signal/40 to-transparent" aria-hidden="true" />
      </div>
      <h2 className="mt-5 font-display text-4xl font-bold tracking-tight text-zinc-50 md:text-5xl">
        {title}
      </h2>
      {subtitle && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-zinc-400">{subtitle}</p>}
    </div>
  );
}
