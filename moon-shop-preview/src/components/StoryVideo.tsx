export default function StoryVideo({ index }: { index: string }) {
  return (
    <section className="bg-gradient-to-br from-[#E6CFD6]/50 via-brand-cream to-[#DCE3C8]/50 py-24 lg:py-32">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="space-y-6 text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start gap-3">
              <span className="text-brand-gold font-mono text-xs tracking-wider">{index}</span>
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-green/50">From Our Shelves</span>
            </div>
            <h3 className="font-serif font-semibold text-brand-green text-3xl sm:text-4xl leading-[1.1]">
              Hear it, see it, straight from Moon.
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
