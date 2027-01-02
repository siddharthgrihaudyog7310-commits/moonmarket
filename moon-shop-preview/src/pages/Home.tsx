import { motion } from 'motion/react';
import { MessageCircle, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PRODUCTS, CATEGORIES, PALETTE, CATEGORY_COLORS } from '../data';
import { Product } from '../types';
import ErrorBoundary from '../components/ErrorBoundary';
import IntroSplash from '../components/IntroSplash';
import StoryVideo from '../components/StoryVideo';
import ProductCard from '../components/ProductCard';

export default function Home({ onAddToCart }: { onAddToCart: (product: Product) => void }) {
  return (
    <div className="bg-brand-cream min-h-screen">
      <ErrorBoundary>
        <IntroSplash />
      </ErrorBoundary>
      {/* Trust Stats Bar */}
      <div className="bg-gradient-to-r from-[#CBA253] via-brand-gold to-[#CBA253] text-brand-green text-center py-2.5 px-4 mt-20">
        <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.25em] whitespace-nowrap overflow-x-auto scrollbar-hide">
          Hygienically Packed &nbsp;·&nbsp; Pan-India Delivery
        </p>
      </div>

      {/* Category Icon Row */}
      <div className="bg-brand-green py-7">
        <div className="max-w-[1400px] mx-auto px-4">
          <div className="flex items-center gap-7 sm:gap-10 overflow-x-auto sm:justify-center sm:flex-wrap scrollbar-hide">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.name}
                to={`/shop?category=${cat.name}`}
                className="flex flex-col items-center gap-2.5 group shrink-0"
              >
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white/10 group-hover:bg-white/20 flex items-center justify-center p-2.5 transition-colors">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    decoding="async"
                    className="w-full h-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <span className="text-white/80 group-hover:text-brand-gold text-[8px] sm:text-[9px] font-bold uppercase tracking-wider text-center leading-tight max-w-[70px] transition-colors">
                  {cat.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Hero Banner — text-only, no product photography, generous whitespace */}
      <section className="relative bg-brand-cream py-24 sm:py-32 overflow-hidden">
        <div
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full opacity-40 blur-3xl"
          style={{ background: 'radial-gradient(closest-side, rgba(193,143,88,0.25), rgba(193,143,88,0))' }}
        />
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 relative">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl mx-auto text-center border-t border-b border-brand-green/15 py-16 sm:py-20"
          >
            <span className="inline-block text-brand-gold font-bold tracking-[0.3em] uppercase text-[10px] mb-6">
              Moon Spices &amp; Groceries, Lucknow
            </span>
            <h1 className="font-sans font-extrabold text-brand-green text-4xl sm:text-5xl lg:text-6xl leading-[1.05] mb-6">
              Hand-picked. Hand-packed. Nothing vague about it.
            </h1>
            <p className="text-brand-green/70 text-sm sm:text-base max-w-lg mx-auto mb-10">
              No shortcuts, no filler, no unnamed "premium" claims — what's listed on this site is exactly what ships to your door.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/shop"
                className="bg-brand-green text-white px-8 py-4 font-bold uppercase text-[10px] tracking-[0.3em] hover:bg-brand-gold transition-colors"
              >
                Shop the Catalog
              </Link>
              <a
                href="https://wa.me/917054578781?text=Hi%2C%20I%27m%20interested%20in%20placing%20a%20bulk%20order."
                target="_blank"
                rel="noopener noreferrer"
                className="border border-brand-green text-brand-green px-8 py-4 font-bold uppercase text-[10px] tracking-[0.3em] hover:bg-brand-green hover:text-white transition-colors"
              >
                Order on WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Value props — grounded in how the shop actually operates, not invented claims */}
      <section className="bg-brand-green py-10 lg:py-12">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-6 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
            {[
              { title: 'Weighed by hand', body: 'Every pack is portioned and sealed in front of us, not pulled off a factory line.' },
              { title: 'Sourced, not resold', body: 'We buy from farms and mills we deal with directly, so we know where a pack actually came from.' },
              { title: 'One shop, one standard', body: "If it's not something we'd buy for our own kitchen, it doesn't go up on the site." },
            ].map((item, i) => (
              <div key={item.title} className={`pt-8 sm:pt-0 ${i > 0 ? 'sm:pl-6' : ''}`}>
                <h3 className="text-white font-sans font-bold text-base mb-2">{item.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Shop by Category Section */}
      <section className="pt-20 lg:pt-28 pb-20 lg:pb-28 bg-brand-cream">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between gap-6 border-b border-brand-green/15 pb-6 mb-8">
            <h2 className="font-sans font-extrabold text-brand-green text-2xl sm:text-3xl">What We Stock</h2>
            <Link
              to="/shop"
              className="hidden sm:inline text-brand-green/60 hover:text-brand-gold text-[10px] font-bold uppercase tracking-[0.3em] transition-colors"
            >
              View All
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
            {CATEGORIES.map((cat, idx) => {
              return (
                <Link
                  key={cat.name}
                  to={`/shop?category=${cat.name}`}
                  className="group rounded-2xl p-6 sm:p-8 flex flex-col items-center gap-4 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1.5"
                  style={{ backgroundColor: PALETTE[idx % PALETTE.length] }}
                >
                  <img
                    src={cat.image}
                    alt={cat.name}
                    loading="lazy"
                    decoding="async"
                    className="w-16 h-16 sm:w-20 sm:h-20 object-contain group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <span className="text-brand-green text-[10px] font-bold uppercase tracking-wider text-center leading-tight">
                    {cat.name}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bestsellers — real isBestseller-flagged products, horizontal scroll for a livelier feel */}
      <section className="py-20 lg:py-28 bg-[#F1E3A8]/20">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between gap-6 border-b border-brand-green/15 pb-6 mb-8">
            <h2 className="font-sans font-extrabold text-brand-green text-2xl sm:text-3xl">Bestsellers</h2>
            <Link
              to="/shop"
              className="hidden sm:inline text-brand-green/60 hover:text-brand-gold text-[10px] font-bold uppercase tracking-[0.3em] transition-colors"
            >
              View All
            </Link>
          </div>

          <div className="flex gap-5 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-hide">
            {PRODUCTS.filter((p) => p.isBestseller).map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="snap-start shrink-0 w-[240px] sm:w-[260px]"
              >
                <ProductCard product={product} onAddToCart={onAddToCart} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <StoryVideo />

      {/* Bulk Orders CTA Banner */}
      <section className="relative bg-brand-green py-16 lg:py-20 overflow-hidden">
        <div
          className="pointer-events-none absolute top-1/2 -right-40 -translate-y-1/2 w-[500px] h-[500px] rounded-full opacity-20 blur-3xl"
          style={{ background: 'radial-gradient(closest-side, rgba(193,143,88,0.6), rgba(193,143,88,0))' }}
        />
        <div className="max-w-[1400px] mx-auto px-6 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left relative">
          <div>
            <span className="text-brand-gold text-[10px] font-black uppercase tracking-[0.5em] block mb-3">For Shops, Events &amp; Gifting</span>
            <h3 className="font-sans font-extrabold text-2xl md:text-3xl text-white leading-tight">
              Ordering for a shop, event, or as a gift? Message us directly.
            </h3>
          </div>
          <a
            href="https://wa.me/917054578781?text=Hi%2C%20I%27m%20interested%20in%20placing%20a%20bulk%20order."
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-4 bg-brand-gold text-white px-10 py-5 font-black uppercase text-[11px] tracking-[0.3em] hover:bg-white hover:text-brand-green transition-colors shrink-0"
          >
            <MessageCircle size={16} />
            Chat With Us on WhatsApp
          </a>
        </div>
      </section>

      {/* Whole Spices Section */}
      <section className="bg-[#D8E2E0]/30 py-24 lg:py-32 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8 border-b border-brand-green/15 pb-6">
            <div className="space-y-4">
              <span className="text-brand-gold text-[10px] font-black uppercase tracking-[0.3em] block">Whole Spices</span>
              <h2 className="font-sans font-extrabold text-brand-green text-3xl md:text-4xl leading-tight">Buy it whole. Grind it at home.</h2>
            </div>
            <p className="text-brand-green/70 text-base max-w-sm">
              Pre-ground spice loses its aroma within weeks of being cracked open. Whole spice keeps it until you grind it — that's the whole reason we sell it this way.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-14">
            {PRODUCTS.filter(p => p.category === 'Whole Spices').slice(0, 6).map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <div
                  className="group relative aspect-[4/5] overflow-hidden mb-6 border border-brand-green/5 shadow-xl p-6 sm:p-8"
                  style={{ backgroundColor: CATEGORY_COLORS['Whole Spices'] }}
                >
                  <Link to={`/product/${product.id}`} className="block h-full">
                    <div className="absolute inset-0 bg-brand-green translate-y-full group-hover:translate-y-0 transition-transform duration-700 z-10 opacity-10 pointer-events-none" />
                    <img
                      src={product.image}
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-1000"
                      alt={product.name}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                    />
                  </Link>
                  <div className="absolute bottom-0 left-0 right-0 p-8 z-20 bg-gradient-to-t from-brand-green/90 to-transparent sm:translate-y-full sm:group-hover:translate-y-0 transition-transform duration-500">
                    <button
                      onClick={() => onAddToCart(product)}
                      className="w-full py-4 bg-brand-gold text-white font-bold uppercase text-[10px] tracking-[0.3em] hover:bg-white hover:text-brand-gold transition-colors"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
                <div className="flex justify-between items-start gap-2">
                  <div className="min-w-0 flex-1">
                    <Link to={`/product/${product.id}`}>
                      <h4 className="text-sm sm:text-base font-sans font-semibold text-brand-green group-hover:text-brand-gold transition-colors leading-tight mb-1 truncate">{product.name}</h4>
                    </Link>
                    <p className="text-[9px] font-bold uppercase tracking-widest text-brand-green/30">{product.category}</p>
                  </div>
                  <p className="shrink-0 text-sm sm:text-base font-sans font-bold text-brand-green/60 uppercase tracking-wider">₹{product.price}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-24 text-center">
            <Link
              to="/shop?category=Whole Spices"
              className="group relative inline-block bg-brand-green text-white px-16 py-7 rounded-none font-black uppercase text-[10px] tracking-[0.5em] overflow-hidden shadow-2xl"
            >
              <span className="relative z-10">See All Whole Spices</span>
              <div className="absolute inset-0 bg-brand-gold translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
            </Link>
          </div>
        </div>
      </section>

      {/* Dry Fruits Section */}
      <section className="bg-[#F0D9C7]/30 py-24 lg:py-32 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8 border-b border-brand-green/15 pb-6">
            <div className="space-y-4">
              <span className="text-brand-gold text-[10px] font-black uppercase tracking-[0.3em] block">Dry Fruits</span>
              <h2 className="font-sans font-extrabold text-brand-green text-3xl md:text-4xl leading-tight">Almonds, cashews, dates, done right.</h2>
            </div>
            <p className="text-brand-green/70 text-base max-w-sm">
              Hand-sorted for size and quality, weighed fresh for every order — not sitting pre-packed on a shelf for months.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-14">
            {PRODUCTS.filter(p => p.category === 'Dry Fruits').slice(0, 6).map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <div
                  className="group relative aspect-[4/5] overflow-hidden mb-6 border border-brand-green/5 shadow-xl p-6 sm:p-8"
                  style={{ backgroundColor: CATEGORY_COLORS['Dry Fruits'] }}
                >
                  <Link to={`/product/${product.id}`} className="block h-full">
                    <div className="absolute inset-0 bg-brand-green translate-y-full group-hover:translate-y-0 transition-transform duration-700 z-10 opacity-10 pointer-events-none" />
                    <img
                      src={product.image}
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-1000"
                      alt={product.name}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                    />
                  </Link>
                  <div className="absolute bottom-0 left-0 right-0 p-8 z-20 bg-gradient-to-t from-brand-green/90 to-transparent sm:translate-y-full sm:group-hover:translate-y-0 transition-transform duration-500">
                    <button
                      onClick={() => onAddToCart(product)}
                      className="w-full py-4 bg-brand-gold text-white font-bold uppercase text-[10px] tracking-[0.3em] hover:bg-white hover:text-brand-gold transition-colors"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
                <div className="flex justify-between items-start gap-2">
                  <div className="min-w-0 flex-1">
                    <Link to={`/product/${product.id}`}>
                      <h4 className="text-sm sm:text-base font-sans font-semibold text-brand-green group-hover:text-brand-gold transition-colors leading-tight mb-1 truncate">{product.name}</h4>
                    </Link>
                    <p className="text-[9px] font-bold uppercase tracking-widest text-brand-green/30">{product.category}</p>
                  </div>
                  <p className="shrink-0 text-sm sm:text-base font-sans font-bold text-brand-green/60 uppercase tracking-wider">₹{product.price}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-24 text-center">
            <Link
              to="/shop?category=Dry Fruits"
              className="group relative inline-block bg-brand-green text-white px-16 py-7 rounded-none font-black uppercase text-[10px] tracking-[0.5em] overflow-hidden shadow-2xl"
            >
              <span className="relative z-10">See All Dry Fruits</span>
              <div className="absolute inset-0 bg-brand-gold translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
            </Link>
          </div>
        </div>
      </section>

      {/* Instagram follow — real handle, no fabricated posts or reviews */}
      <section className="bg-brand-cream py-16 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left border-t border-b border-brand-green/15 py-12">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-brand-green/5 flex items-center justify-center shrink-0">
              <Instagram className="text-brand-green" size={20} strokeWidth={1.5} />
            </div>
            <div>
              <h3 className="font-sans font-extrabold text-brand-green text-xl">Follow along on Instagram</h3>
              <p className="text-brand-green/60 text-sm">New arrivals, restocks and what's happening in the store.</p>
            </div>
          </div>
          <a
            href="https://www.instagram.com/moon_spices_groceries"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-brand-green text-brand-green px-8 py-4 font-bold uppercase text-[10px] tracking-[0.3em] hover:bg-brand-green hover:text-white transition-colors shrink-0"
          >
            @moon_spices_groceries
          </a>
        </div>
      </section>

      {/* Ticker - Minimalist Style */}
      <div className="fixed bottom-0 left-0 w-full h-8 bg-brand-green text-white/80 flex items-center justify-center overflow-hidden z-40 font-bold text-[9px] uppercase tracking-[0.4em] shadow-2xl backdrop-blur-sm">
        <motion.div
          animate={{ x: [0, -1000] }}
          transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
          className="flex items-center gap-24 whitespace-nowrap px-12"
        >
          {[1,2,3,4].map(i => (
            <div key={i} className="flex items-center gap-24">
              <span>Hygienically Packed</span>
              <span className="opacity-30">/</span>
              <span>Pan-India Delivery</span>
              <span className="opacity-30">/</span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
