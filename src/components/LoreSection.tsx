import pegonautCrew from "@/assets/pegonaut-crew.jpeg";

const phases = [
  {
    icon: "🛰️",
    title: "Phase 1 — Launch Sequence",
    items: ["Deploy Pegonaut", "Establish Mission Control", "First Pegonauts onboard"],
  },
  {
    icon: "🌍",
    title: "Phase 2 — Orbit Stabilization",
    items: ["Memes intensify", "Lore spreads", "Pegonaut sightings increase"],
  },
  {
    icon: "🌌",
    title: "Phase 3 — Deep Space Operations",
    items: ["Community-driven chaos", "Broken pegs detected", "Pegonauts dispatched"],
  },
  {
    icon: "🪐",
    title: "Phase 4 — Unknown Territory",
    items: ["New missions appear", "Vibes remain stable", "The universe decides the rest"],
  },
];

const LoreSection = () => {
  return (
    <section id="roadmap" className="py-20 border-t border-border/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            🗺️ MISSION <span className="text-gradient-neon">ROADMAP</span>
          </h2>
          <p className="text-muted-foreground">(VERY SERIOUS)</p>
        </div>

        <div className="flex justify-center mb-10">
          <img
            src={pegonautCrew}
            alt="Pegonaut crew"
            className="w-full max-w-xs rounded-2xl"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {phases.map((phase) => (
            <div
              key={phase.title}
              className="rounded-2xl bg-card border border-border/50 p-6 glow-card hover:border-primary/30 transition-colors"
            >
              <h3 className="text-lg font-bold mb-4">
                <span className="mr-2">{phase.icon}</span>
                {phase.title}
              </h3>
              <ul className="space-y-2">
                {phase.items.map((item) => (
                  <li key={item} className="text-sm text-muted-foreground flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LoreSection;
