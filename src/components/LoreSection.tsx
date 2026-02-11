import { Button } from "@/components/ui/button";

const LoreSection = () => {
  return (
    <section id="lore" className="py-20 border-t border-border/50">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-64 h-64 rounded-full bg-accent/10 blur-[80px]" />
            </div>
            <img
              src="https://sillydragon.wtf/lore-dragon.png"
              alt="Silly Dragon lore"
              className="relative z-10 w-full max-w-md mx-auto rounded-2xl"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "/placeholder.svg";
              }}
            />
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl sm:text-4xl font-bold">
              End the <span className="text-gradient-solana">Duopoly</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              The Silly Dragon isn't just a meme — it's a battle cry against the mobile duopoly.
              When Solana launched the Saga phone, it was a bold move to break free from
              Apple and Google's stranglehold on mobile. The Silly Dragon became the
              symbol of this revolution.
            </p>

            <div className="rounded-xl bg-card border border-border/50 p-6 space-y-3">
              <h3 className="text-lg font-semibold text-gradient-gold">
                🐉 Dragon With a Mission
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                From the Solana Breakpoint stage to Twitter timelines around the world,
                the Silly Dragon represents the community's spirit — playful yet determined,
                silly yet serious about decentralization.
              </p>
            </div>

            <Button
              asChild
              className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90 px-8 font-semibold"
            >
              <a href="https://pump.fun" target="_blank" rel="noopener noreferrer">
                Join the Revolution
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LoreSection;
