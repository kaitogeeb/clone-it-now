import pegonautLogo from "@/assets/pegonaut-logo.jpeg";

const TolySection = () => {
  return (
    <section id="mission" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            🚀 THE <span className="text-gradient-neon">MISSION</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Pegonaut isn't here to moon. Pegonaut is here to stabilize the vibes.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
          <div className="space-y-6">
            <p className="text-muted-foreground leading-relaxed">
              We explore crypto chaos, fix what we can, laugh at what we can't,
              and let the community carry the mission forward.
            </p>

            <div className="rounded-xl bg-card border border-border/50 p-6 space-y-3">
              <h3 className="text-lg font-semibold text-gradient-neon">
                🧑‍🚀 When pegs break…
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                When pegs break and charts lose gravity… Pegonauts deploy.
                No fake utility. No promises. Just a meme with a mission to
                re-peg the universe, one vibe at a time.
              </p>
            </div>
          </div>

          <div className="relative flex justify-center">
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-64 h-64 rounded-full bg-primary/10 blur-[80px]" />
            </div>
            <img
              src={pegonautLogo}
              alt="Pegonaut fixing broken pegs"
              className="relative z-10 w-full max-w-sm rounded-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default TolySection;
