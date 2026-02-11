const galleryImages = [
  "https://sillydragon.wtf/gallery/1.png",
  "https://sillydragon.wtf/gallery/2.png",
  "https://sillydragon.wtf/gallery/3.png",
  "https://sillydragon.wtf/gallery/4.png",
  "https://sillydragon.wtf/gallery/5.png",
  "https://sillydragon.wtf/gallery/6.png",
  "https://sillydragon.wtf/gallery/7.png",
  "https://sillydragon.wtf/gallery/8.png",
];

const GallerySection = () => {
  return (
    <section id="gallery" className="py-20 border-t border-border/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="text-gradient-gold">Gallery</span>
          </h2>
          <p className="text-muted-foreground">
            The finest Silly Dragon art from the community
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {galleryImages.map((src, i) => (
            <div
              key={i}
              className="group relative aspect-square rounded-xl overflow-hidden bg-card border border-border/50 hover:border-primary/30 transition-all hover:scale-[1.02]"
            >
              <img
                src={src}
                alt={`Silly Dragon gallery ${i + 1}`}
                className="w-full h-full object-cover transition-transform group-hover:scale-110"
                loading="lazy"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "/placeholder.svg";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
