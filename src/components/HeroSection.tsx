import { Button } from "@/components/ui/button";
import pegonautLogo from "@/assets/pegonaut-logo.jpeg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-primary/10 blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
            🧑‍🚀{" "}
            <span className="text-gradient-neon">PEGONAUT</span>
          </h1>
          <p className="text-xl font-semibold text-foreground/90">
            Mission: Re-Peg the Universe
          </p>
          <p className="text-lg text-muted-foreground max-w-lg">
            In a universe full of broken pegs and panicked charts, Pegonauts are deployed.
            No fake utility. No promises. Just a meme with a mission.
          </p>
          <p className="text-base text-primary font-semibold">
            Lost peg? Mission accepted.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button
              asChild
              className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-base font-semibold"
            >
              <a href="https://pump.fun" target="_blank" rel="noopener noreferrer">
                🚀 Get Pegonaut
              </a>
            </Button>
            <Button
              variant="outline"
              className="rounded-full border-border text-foreground hover:bg-secondary px-8 py-6 text-base font-semibold"
              onClick={() => {
                document.querySelector("#mission")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              📡 Learn More
            </Button>
          </div>
        </div>

        <div className="relative flex justify-center">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-80 h-80 rounded-full bg-primary/15 blur-[80px]" />
          </div>
          <img
            src={pegonautLogo}
            alt="Pegonaut - Re-Peg the Universe"
            className="relative z-10 w-full max-w-md animate-float drop-shadow-2xl rounded-2xl"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
