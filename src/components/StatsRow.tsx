const stats = [
  { icon: "🛰️", label: "Launch Sequence", value: "Phase 1" },
  { icon: "🌍", label: "Orbit Stabilization", value: "Phase 2" },
  { icon: "🌌", label: "Deep Space Ops", value: "Phase 3" },
  { icon: "🪐", label: "Unknown Territory", value: "Phase 4" },
];

const StatsRow = () => {
  return (
    <section className="py-12 border-y border-border/50">
      <div className="container mx-auto px-4">
        <p className="text-center text-muted-foreground text-sm mb-6">
          Every holder is a Pegonaut. Every Pegonaut is part of the crew.
        </p>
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
