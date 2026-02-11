import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import pegonautCrew from "@/assets/pegonaut-crew.jpeg";

const socials = [
  { label: "X / Twitter", url: "https://x.com/pspegn?s=21", icon: "𝕏" },
  { label: "Telegram", url: "https://t.me/PEGONAUT", icon: "✈️" },
  { label: "Pump.fun", url: "https://pump.fun/", icon: "🎰" },
];

const CommunitySection = () => {
  return (
    <section id="join" className="py-20 border-t border-border/50">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">
          📡 JOIN THE <span className="text-gradient-neon">CREW</span>
        </h2>
        <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
          When pegs break and charts lose gravity… Pegonauts deploy. 🧑‍🚀🚀
        </p>

        <div className="flex justify-center mb-10">
          <img
            src={pegonautCrew}
            alt="Pegonaut crew"
            className="w-full max-w-xs rounded-2xl"
          />
        </div>

        {/* Social Links */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {socials.map((s) => (
            <Button
              key={s.label}
              asChild
              variant="outline"
              className="rounded-full border-border text-foreground hover:bg-secondary hover:border-primary/30 px-6 font-semibold"
            >
              <a href={s.url} target="_blank" rel="noopener noreferrer">
                <span className="mr-2">{s.icon}</span> {s.label}
                <ExternalLink className="w-3 h-3 ml-2 opacity-50" />
              </a>
            </Button>
          ))}
        </div>

        {/* Footer */}
        <footer className="border-t border-border/50 pt-8">
          <p className="text-sm text-muted-foreground">
            <span className="text-gradient-neon font-semibold">PEGONAUT</span>{" "}
            — Re-Peg the Universe 🧑‍🚀
          </p>
          <p className="text-xs text-muted-foreground/50 mt-2">
            © 2026 Pegonaut. All rights reserved.
          </p>
        </footer>
      </div>
    </section>
  );
};

export default CommunitySection;
