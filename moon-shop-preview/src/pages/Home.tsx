import { motion, Variants } from 'motion/react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PRODUCTS, CATEGORIES } from '../data';
import ProductCard from '../components/ProductCard';
import { Product } from '../types';
import ErrorBoundary from '../components/ErrorBoundary';
import IntroSplash from '../components/IntroSplash';
import StoryVideo from '../components/StoryVideo';

export default function Home({ onAddToCart }: { onAddToCart: (product: Product) => void }) {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: 'spring', damping: 20, stiffness: 100 }
    }
  };

  return (
    <div className="bg-brand-cream min-h-screen">
      <ErrorBoundary>
        <IntroSplash />
      </ErrorBoundary>
      {/* Trust Stats Bar */}
      <div className="bg-gradient-to-r from-[#CBA253] via-brand-gold to-[#CBA253] text-brand-green text-center py-2.5 px-4 mt-20">
        <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.25em] whitespace-nowrap overflow-x-auto scrollbar-hide">
          Since 1996 &nbsp;·&nbsp; 100% Natural &nbsp;·&nbsp; Hygienically Packed &nbsp;·&nbsp; Pan-India Delivery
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

      {/* Hero Banner */}
      <section className="bg-brand-cream py-10 sm:py-16">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-gradient-to-br from-[#FBF3E3] to-[#F2E1BC] grid grid-cols-1 lg:grid-cols-2 items-center gap-8 p-8 sm:p-12 lg:p-16"
          >
            <div className="text-center lg:text-left">
              <span className="inline-block text-brand-gold font-bold tracking-[0.3em] uppercase text-[9px] sm:text-[10px] mb-4">
                Premium Dry Fruit Collection
              </span>
              <h1 className="font-serif font-semibold text-brand-green text-3xl sm:text-4xl lg:text-5xl leading-tight mb-4">
                Healthy Snacking, <br />
                <span className="text-brand-gold italic">starts here.</span>
              </h1>
              <p className="text-brand-green/70 text-sm sm:text-base max-w-md mx-auto lg:mx-0 mb-8">
                Hand-picked almonds, cashews, dates and spices — sourced with care, packed fresh, delivered pan-India since 1996.
              </p>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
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
                  Bulk Orders
                </a>
              </div>
            </div>
            <div className="relative flex justify-center lg:justify-end">
              <div className="w-full max-w-[280px] sm:max-w-sm border border-brand-gold/40 bg-white/40 backdrop-blur-sm rounded-2xl px-6 py-8 sm:px-8 sm:py-10">
                <div className="flex items-center justify-center gap-3 mb-8">
                  <span className="h-px w-8 bg-brand-gold/60" />
                  <span className="text-brand-gold text-[9px] font-bold uppercase tracking-[0.3em]">Why Moon</span>
                  <span className="h-px w-8 bg-brand-gold/60" />
                </div>
                <div className="grid grid-cols-2 gap-x-6 gap-y-8 text-center">
                  <div>
                    <p className="font-serif italic text-brand-green text-3xl sm:text-4xl">1996</p>
                    <p className="mt-1 text-brand-green/70 text-[9px] font-bold uppercase tracking-[0.2em]">Est. Since</p>
                  </div>
                  <div>
                    <p className="font-serif italic text-brand-green text-3xl sm:text-4xl">27+</p>
                    <p className="mt-1 text-brand-green/70 text-[9px] font-bold uppercase tracking-[0.2em]">Products</p>
                  </div>
                  <div>
                    <p className="font-serif italic text-brand-green text-3xl sm:text-4xl">100%</p>
                    <p className="mt-1 text-brand-green/70 text-[9px] font-bold uppercase tracking-[0.2em]">Natural</p>
                  </div>
                  <div>
                    <p className="font-serif italic text-brand-green text-3xl sm:text-4xl">Pan</p>
                    <p className="mt-1 text-brand-green/70 text-[9px] font-bold uppercase tracking-[0.2em]">India Delivery</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories Horizontal Scroll/Grid Section */}
      <section className="py-24 lg:py-32 bg-brand-cream/30 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-8 mb-16 text-center">
          <span className="text-brand-gold text-[10px] font-bold uppercase tracking-[0.4em] block mb-4">The Collection</span>
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-serif font-medium italic text-brand-green">Moon Selection</h2>
          <div className="w-16 h-[2px] bg-brand-gold mx-auto mt-8" />
        </div>

        <div className="max-w-[1400px] mx-auto px-6 sm:px-8">
          <div className="flex flex-wrap justify-center gap-10 md:gap-14 lg:gap-20">
            {CATEGORIES.map((cat, idx) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="group cursor-pointer"
              >
                <Link to={`/shop?category=${cat.name}`} className="block w-32 md:w-40 lg:w-44">
                  <div className="relative aspect-square overflow-hidden mb-5 bg-white shadow-[0_15px_35px_rgba(0,0,0,0.05)] rounded-full border-2 border-white group-hover:border-brand-gold transition-all duration-700 p-6">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-contain group-hover:scale-110 transition-all duration-1000"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-brand-green/10 group-hover:bg-transparent transition-colors duration-500" />
                  </div>
                  <h4 className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.3em] text-center text-brand-green/80 group-hover:text-brand-gold transition-colors">
                    {cat.name}
                  </h4>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <StoryVideo />

      {/* Brand Elevation Section */}
      <section className="bg-brand-green py-32 lg:py-48 overflow-hidden relative">
        <div className="absolute inset-0 opacity-40">
          <img
            src="/products/jeera-250g.png"
            className="w-full h-full object-cover scale-110 blur-sm"
            alt=""
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-brand-green/80 mix-blend-multiply" />
        </div>
        <div className="max-w-[1400px] mx-auto px-6 sm:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="order-2 lg:order-1"
            >
               <div className="aspect-[16/9] bg-black/40 backdrop-blur-3xl border border-white/10 relative group overflow-hidden shadow-2xl rounded-sm">
                 <div className="absolute inset-0 bg-gradient-to-br from-brand-gold/20 via-transparent to-brand-green/40 z-10 opacity-30 mix-blend-overlay" />
                 <img
                    src="/products/combo-almonds-cashews.png"
                    className="w-full h-full object-contain p-8 bg-white group-hover:scale-105 transition-transform duration-1000 ease-out"
                    alt="Premium Selection"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-brand-green/10 group-hover:bg-transparent transition-all duration-700 z-10" />
                  
                  {/* Subtle shimmer effect without the redundant text box since the image already contains it */}
                  <div className="absolute inset-0 pointer-events-none overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-100%] group-hover:animate-[shimmer_3s_infinite]" />
                  </div>
               </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="order-1 lg:order-2 space-y-10"
            >
              <div className="space-y-4">
                <span className="text-brand-gold text-[10px] font-black uppercase tracking-[0.8em] block">The Moon Presence</span>
                <h2 className="text-5xl md:text-7xl font-serif italic text-white leading-tight">Elevating Every Culinary Moment</h2>
              </div>
              <p className="text-white/80 text-lg leading-relaxed font-normal max-w-lg">
                Witness the obsession behind the selection. Our hand-selection process ensures that only the most pristine, nutrient-dense dry fruits make it into our signature collections. Every piece is a testament to our commitment to excellence.
              </p>
              <Link 
                to="/shop"
                className="group relative inline-block bg-white text-brand-green px-12 py-6 rounded-none font-black uppercase text-[10px] tracking-[0.5em] hover:bg-brand-gold hover:text-white transition-all shadow-2xl"
              >
                Discover the Collection
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Product Grid Section */}
      <section className="bg-white py-24 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-8 mb-24 lg:mb-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-end">
            <div>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-block mb-6"
              >
                <span className="text-brand-gold text-[10px] md:text-[11px] uppercase tracking-[0.6em] font-black">Signature Selections</span>
              </motion.div>
              <h2 className="text-4xl md:text-6xl font-serif italic text-brand-green mt-4 leading-tight">Seasonal Jewels</h2>
            </div>
            <div className="lg:pl-20 border-l border-brand-green/5">
              <p className="text-brand-green/70 font-normal text-base md:text-lg leading-relaxed">
                Our collectors travel across the sub-continent to secure the first harvest of each season. This carousel represents the absolute peak of current variety.
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-[1400px] mx-auto px-6 sm:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 lg:gap-x-12 gap-y-16 lg:gap-y-24"
          >
            {PRODUCTS.filter(p => p.isBestseller).slice(0, 4).map(product => (
              <motion.div key={product.id} variants={itemVariants}>
                <ProductCard 
                  product={product} 
                  onAddToCart={onAddToCart} 
                />
              </motion.div>
            ))}
          </motion.div>

          <div className="mt-16 text-center">
            <Link to="/shop" className="group inline-flex items-center space-x-8 text-[11px] font-black text-brand-green uppercase tracking-[0.6em] transition-all">
              <span className="group-hover:text-brand-gold transition-colors">Enter the Full Vault</span>
              <div className="flex items-center">
                <div className="w-16 h-[1.5px] bg-brand-gold group-hover:w-24 transition-all duration-700 ease-in-out" />
                <ArrowRight size={18} className="text-brand-gold -ml-1 group-hover:translate-x-2 transition-transform duration-500" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Bulk Orders CTA Banner */}
      <section className="bg-brand-green py-16 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <div>
            <span className="text-brand-gold text-[10px] font-black uppercase tracking-[0.5em] block mb-3">For Shops, Events & Gifting</span>
            <h3 className="text-2xl md:text-3xl font-serif italic text-white leading-tight">Looking to order in bulk?</h3>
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

      {/* Spices Section - "Authentic Aromatic Masale" */}
      <section className="bg-brand-cream/50 py-24 lg:py-32 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <div className="space-y-6">
              <span className="text-brand-gold text-[10px] font-black uppercase tracking-[0.6em] block">The Spice Harvest</span>
              <h2 className="text-4xl md:text-6xl font-serif italic text-brand-green leading-tight">Authentic <br className="hidden md:block" /> Aromatic Masale</h2>
            </div>
            <p className="text-brand-green/70 text-lg font-normal max-w-sm">
              Discover our obsidian-grade spices, stone-ground to preserve heritage aromas and medicinal potency.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20">
            {PRODUCTS.filter(p => p.category === 'Whole Spices').slice(0, 6).map((product, idx) => (
              <motion.div 
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <div className="group relative aspect-[4/5] bg-white overflow-hidden mb-8 border border-brand-green/5 shadow-xl p-10">
                  <Link to={`/product/${product.id}`} className="block h-full">
                    <div className="absolute inset-0 bg-brand-green translate-y-full group-hover:translate-y-0 transition-transform duration-700 z-10 opacity-10 pointer-events-none" />
                    <img
                      src={product.image}
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-1000"
                      alt={product.name}
                      referrerPolicy="no-referrer"
                    />
                  </Link>
                  <div className="absolute bottom-0 left-0 right-0 p-8 z-20 bg-gradient-to-t from-brand-green/90 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                    <button 
                      onClick={() => onAddToCart(product)}
                      className="w-full py-4 bg-brand-gold text-white font-bold uppercase text-[10px] tracking-[0.3em] hover:bg-white hover:text-brand-gold transition-colors"
                    >
                      Add to Harvest
                    </button>
                  </div>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <Link to={`/product/${product.id}`}>
                      <h4 className="text-lg font-sans font-semibold text-brand-green group-hover:text-brand-gold transition-colors leading-tight mb-1 truncate">{product.name}</h4>
                    </Link>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-brand-green/30">{product.category}</p>
                  </div>
                  <p className="text-base font-sans font-bold text-brand-green/60 uppercase tracking-wider">₹{product.price}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-24 text-center">
            <Link 
              to="/shop?category=Whole Spices"
              className="group relative inline-block bg-brand-green text-white px-16 py-7 rounded-none font-black uppercase text-[10px] tracking-[0.5em] overflow-hidden shadow-2xl"
            >
              <span className="relative z-10">Explore All Masale</span>
              <div className="absolute inset-0 bg-brand-gold translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
            </Link>
          </div>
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
              <span>100% Natural</span>
              <span className="opacity-30">/</span>
              <span>Hygienically Packed</span>
              <span className="opacity-30">/</span>
              <span>Pan-India Delivery</span>
              <span className="opacity-30">/</span>
              <span>Since 1996</span>
              <span className="opacity-30">/</span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
