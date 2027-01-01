import { useEffect, useRef, useState } from 'react';

export default function StoryVideo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '300px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="bg-[#F0D9C7]/40 py-24 lg:py-32">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="space-y-6 text-center lg:text-left">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-green/50">From the shop floor</span>
            <h3 className="font-sans font-extrabold text-brand-green text-3xl sm:text-4xl leading-[1.1]">
              What leaves our store, before it leaves our store.
            </h3>
            <p className="text-brand-green/70 text-base md:text-lg leading-relaxed max-w-md mx-auto lg:mx-0">
              Weighed, checked and sealed by hand — this is the same process every pack goes through, on camera or not.
            </p>
          </div>

          <div
            ref={containerRef}
            className="relative mx-auto w-full max-w-[340px] aspect-[640/1148] bg-black shadow-2xl overflow-hidden"
          >
            {inView ? (
              <video
                src="/videos/our-story.mp4"
                poster="/videos/our-story-poster.jpg"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                className="w-full h-full object-cover"
              />
            ) : (
              <img
                src="/videos/our-story-poster.jpg"
                alt="Moon Spices & Groceries — packing process"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
