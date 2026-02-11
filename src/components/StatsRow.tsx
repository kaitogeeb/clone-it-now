const stats = [
  { icon: "🐉", label: "Born from Toly", value: "Origin" },
  { icon: "◎", label: "Solana Native", value: "SOL" },
  { icon: "∞", label: "Silly Energy", value: "Infinite" },
  { icon: "🚀", label: "To The Moon", value: "Mission" },
];

const StatsRow = () => {
  return (
    <section className="py-12 border-y border-border/50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center gap-2 rounded-xl bg-card border border-border/50 p-6 text-center glow-card transition-transform hover:scale-105"
            >
              <span className="text-3xl">{stat.icon}</span>
              <span className="text-sm font-semibold text-primary">{stat.value}</span>
              <span className="text-xs text-muted-foreground">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsRow;
