import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Copy, Check, ExternalLink } from "lucide-react";
import pegonautCrew from "@/assets/pegonaut-crew.jpeg";

const CONTRACT_ADDRESS = "7gYp6yK5hbCPsS3oAQBijYMEMBP1bzdRRD1pCHBJpump";

const socials = [
  { label: "X / Twitter", url: "https://x.com/pegonaut", icon: "𝕏" },
  { label: "Telegram", url: "https://t.me/pegonaut", icon: "✈️" },
  { label: "Pump.fun", url: "https://pump.fun", icon: "🎰" },
];

const CommunitySection = () => {
  const [copied, setCopied] = useState(false);

  const copyAddress = () => {
    navigator.clipboard.writeText(CONTRACT_ADDRESS);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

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

        {/* Contract Address */}
        <div className="max-w-xl mx-auto mb-10">
          <p className="text-xs text-muted-foreground mb-2">Contract Address</p>
          <button
            onClick={copyAddress}
            className="w-full flex items-center justify-between gap-2 rounded-xl bg-card border border-border/50 px-4 py-3 text-sm font-mono text-foreground/80 hover:border-primary/30 transition-colors"
          >
            <span className="truncate">{CONTRACT_ADDRESS}</span>
            {copied ? (
              <Check className="w-4 h-4 text-primary shrink-0" />
            ) : (
              <Copy className="w-4 h-4 text-muted-foreground shrink-0" />
            )}
          </button>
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
