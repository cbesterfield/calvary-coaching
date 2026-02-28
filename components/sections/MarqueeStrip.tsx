export default function MarqueeStrip() {
  const items = [
    "ENDURANCE RUNNING",
    "STRENGTH TRAINING",
    "HYROX",
    "ONLINE COACHING",
    "CALVARY COACHING",
    "RESULTS DRIVEN",
    "ENDURANCE RUNNING",
    "STRENGTH TRAINING",
    "HYROX",
    "ONLINE COACHING",
    "CALVARY COACHING",
    "RESULTS DRIVEN",
  ];

  return (
    <div className="relative overflow-hidden bg-accent py-4 border-y border-accent-dim">
      <div className="animate-marquee">
        {items.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-6 mx-6 font-display text-sm tracking-[0.2em] text-white whitespace-nowrap"
          >
            {item}
            <span className="w-1.5 h-1.5 rounded-full bg-white/50" />
          </span>
        ))}
      </div>
    </div>
  );
}
