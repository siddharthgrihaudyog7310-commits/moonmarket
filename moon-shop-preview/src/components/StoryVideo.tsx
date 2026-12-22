export default function StoryVideo() {
  return (
    <section className="bg-gradient-to-br from-[#E6CFD6]/50 via-brand-cream to-[#DCE3C8]/50 py-24 lg:py-32">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="space-y-6 text-center lg:text-left">
            <div className="flex flex-col items-center lg:items-start space-y-4">
              <div className="w-12 h-px bg-brand-gold" />
              <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-brand-gold">From Our Shelves</span>
            </div>
            <h3 className="text-4xl md:text-5xl font-serif italic text-brand-green leading-[1.1]">
              Hear It, See It, <br />Straight From Moon
            </h3>
            <p className="text-brand-green/70 text-base md:text-lg leading-relaxed max-w-md mx-auto lg:mx-0">
              A quick look at what makes it to your table — real packs, real nuts, real freshness.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[340px] aspect-[640/1148] bg-black shadow-2xl overflow-hidden">
            <video
              src="/videos/our-story.mp4"
              poster="/videos/our-story-poster.jpg"
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
