import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-primary/10 blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
            The{" "}
            <span className="text-gradient-gold">Silly Dragon</span>{" "}
            Powering{" "}
            <span className="text-gradient-solana">Solana</span>{" "}
            Culture
          </h1>
          <p className="text-lg text-muted-foreground max-w-lg">
            More than a meme — a movement. Born from Anatoly Yakovenko's vision,
            the Silly Dragon has become Solana's most iconic cultural symbol.
            Join thousands of believers shaping crypto culture.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button
              asChild
              className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-base font-semibold"
            >
              <a href="https://pump.fun" target="_blank" rel="noopener noreferrer">
                🐉 Get Silly
              </a>
            </Button>
            <Button
              variant="outline"
              className="rounded-full border-border text-foreground hover:bg-secondary px-8 py-6 text-base font-semibold"
              onClick={() => {
                document.querySelector("#meme")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              🎨 Create Meme
            </Button>
          </div>
        </div>

        <div className="relative flex justify-center">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-80 h-80 rounded-full bg-primary/15 blur-[80px]" />
          </div>
          <img
            src="https://sillydragon.wtf/hero-dragon.png"
            alt="Silly Dragon golden statue"
            className="relative z-10 w-full max-w-md animate-float drop-shadow-2xl"
            onError={(e) => {
              (e.target as HTMLImageElement).src = "/placeholder.svg";
            }}
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
