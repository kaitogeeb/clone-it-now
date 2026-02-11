import { ExternalLink, Heart, MessageCircle, Repeat2 } from "lucide-react";

const tweets = [
  {
    text: "The silly dragon is the spirit animal of Solana. It represents the fun, the chaos, and the innovation that makes this ecosystem special.",
    likes: "12.4K",
    retweets: "3.2K",
    replies: "892",
    url: "https://x.com/aaboronkov",
    date: "Nov 2023",
  },
  {
    text: "Every chain needs its mascot. Bitcoin has the laser eyes. Ethereum has the unicorn. Solana has the silly dragon. And it's perfect.",
    likes: "8.7K",
    retweets: "2.1K",
    replies: "634",
    url: "https://x.com/aaboronkov",
    date: "Dec 2023",
  },
  {
    text: "I didn't create the silly dragon. The community did. That's the beauty of decentralized culture. The silly dragon created itself.",
    likes: "15.2K",
    retweets: "4.8K",
    replies: "1.2K",
    url: "https://x.com/aaboronkov",
    date: "Jan 2024",
  },
];

const TolySection = () => {
  return (
    <section id="toly" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Blessed by <span className="text-gradient-gold">Toly</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Anatoly Yakovenko, co-founder of Solana, has embraced the Silly Dragon
            as the cultural icon of the ecosystem.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {tweets.map((tweet, i) => (
            <div
              key={i}
              className="rounded-2xl bg-card border border-border/50 p-6 flex flex-col justify-between glow-card hover:border-primary/30 transition-colors"
            >
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-sm font-bold">
                    AY
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Anatoly Yakovenko</p>
                    <p className="text-xs text-muted-foreground">@aaboronkov · {tweet.date}</p>
                  </div>
                </div>
                <p className="text-sm text-foreground/90 leading-relaxed mb-4">{tweet.text}</p>
              </div>

              <div>
                <div className="flex items-center gap-6 text-xs text-muted-foreground mb-3">
                  <span className="flex items-center gap-1">
                    <MessageCircle className="w-3.5 h-3.5" /> {tweet.replies}
                  </span>
                  <span className="flex items-center gap-1">
                    <Repeat2 className="w-3.5 h-3.5" /> {tweet.retweets}
                  </span>
                  <span className="flex items-center gap-1">
                    <Heart className="w-3.5 h-3.5" /> {tweet.likes}
                  </span>
                </div>
                <a
                  href={tweet.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-primary hover:underline"
                >
                  View on X <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TolySection;
