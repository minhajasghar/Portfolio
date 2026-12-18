const words = [
  "Computer Vision",
  "GenAI Agents",
  "Full-Stack AI",
  "YOLOv11",
  "Multi-Agent Systems",
  "AI Automation",
  "Next.js",
  "FastAPI",
];

export default function Marquee() {
  const track = [...words, ...words];
  return (
    <div aria-hidden="true" className="overflow-hidden border-y-2 border-vermilion bg-ink py-4">
      <div className="marquee-track flex w-max items-center">
        {track.map((word, i) => (
          <span
            key={i}
            className="flex items-center gap-7 pr-7 font-display text-lg whitespace-nowrap text-ivory italic sm:text-xl"
          >
            {word}
            <span className={i % 2 ? "text-[10px] text-mustard not-italic" : "text-[10px] text-vermilion not-italic"}>
              ◆
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
