interface SectionHeaderProps {
  kicker: string;
  title: string;
  subtitle?: string;
}

export default function SectionHeader({ kicker, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="mb-14 md:mb-20">
      <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-vermilion">
        <span className="h-[2px] w-8 rounded-full bg-vermilion" aria-hidden="true" />
        {kicker}
      </p>
      <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.15] tracking-tight text-ink md:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-cocoa">{subtitle}</p>
      )}
    </div>
  );
}
