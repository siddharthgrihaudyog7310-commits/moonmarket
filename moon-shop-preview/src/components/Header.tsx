import { useState, useEffect } from 'react';
import { ShoppingCart, Search, Menu, X, User, ChevronDown, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { CATEGORIES, PRODUCTS, CATEGORY_COLORS } from '../data';
import { useAuth } from '../context/AuthContext';

export default function Header({ cartCount, onOpenCart }: { cartCount: number, onOpenCart: () => void }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [activeMegaCategory, setActiveMegaCategory] = useState(CATEGORIES[0].name);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();

  // The header persists across route changes (it lives outside <Routes>),
  // so navigating away — e.g. clicking the account icon — must explicitly
  // close any open menu, or it stays open and overlaps the new page.
  useEffect(() => {
    setIsMegaMenuOpen(false);
    setIsMenuOpen(false);
  }, [location.pathname]);

  // Built from the real catalog so this never drifts out of sync with what's
  // actually for sale (previously a hardcoded list that went stale the
  // moment the catalog changed).
  const categories = Object.fromEntries(
    CATEGORIES.map((cat) => [cat.name, PRODUCTS.filter((p) => p.category === cat.name).map((p) => p.name)])
  );

  const navLinks = [
    { name: 'Shop Categories', path: '/shop', hasMega: true },
    { name: 'New Launches', path: '/shop' },
    { name: 'Combos', path: '/shop?category=Combos' },
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchQuery.trim();
    if (!query) return;
    navigate(`/shop?search=${encodeURIComponent(query)}`);
    setSearchQuery('');
    setIsMenuOpen(false);
  };

  return (
    <header 
      className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-xl border-b border-brand-green/10 text-brand-green shadow-sm shadow-brand-green/5"
      onMouseLeave={() => setIsMegaMenuOpen(false)}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center group">
            <div className="relative mix-blend-multiply transition-all duration-500 group-hover:scale-105">
              <img
                src="/logo-full.webp"
                alt="Moon Spices & Groceries Logo"
                fetchPriority="high"
                decoding="async"
                className="h-14 md:h-16 w-auto object-contain"
              />
            </div>
          </Link>

          {/* Nav Links */}
          <nav className="hidden lg:flex space-x-12 items-center h-full">
            {navLinks.map((link) =>
              link.hasMega ? (
                <div key={link.name} className="h-full flex items-center">
                  <button
                    onClick={() => setIsMegaMenuOpen((open) => !open)}
                    className="text-[10px] uppercase font-bold tracking-[0.25em] text-brand-green/50 hover:text-brand-green transition-all relative group py-8"
                  >
                    {link.name}
                    <ChevronDown size={11} className={`inline-block ml-1 opacity-30 group-hover:opacity-100 transition-transform ${isMegaMenuOpen ? 'rotate-180' : ''}`} />
                    <span className="absolute bottom-[28px] left-0 w-0 h-[1.5px] bg-brand-gold transition-all duration-500 group-hover:w-full"></span>
                  </button>
                </div>
              ) : (
                <div key={link.name} className="h-full flex items-center">
                  <Link
                    to={link.path}
                    className="text-[10px] uppercase font-bold tracking-[0.25em] text-brand-green/50 hover:text-brand-green transition-all relative group py-8"
                  >
                    {link.name}
                    <span className="absolute bottom-[28px] left-0 w-0 h-[1.5px] bg-brand-gold transition-all duration-500 group-hover:w-full"></span>
                  </Link>
                </div>
              )
            )}
          </nav>

          {/* Right Section */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            <form
              onSubmit={handleSearchSubmit}
              className="hidden md:flex items-center bg-brand-green/5 px-4 py-2 rounded-lg border border-brand-green/10 w-48 lg:w-64 focus-within:border-brand-gold transition-all"
            >
              <button type="submit" aria-label="Search">
                <Search size={14} className="text-brand-green/40 mr-2" />
              </button>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="SEARCH COLLECTION"
                className="bg-transparent border-none text-[10px] font-bold tracking-widest w-full focus:outline-none placeholder:text-brand-green/20 text-brand-green uppercase"
              />
            </form>

            <div className="flex items-center space-x-1 sm:space-x-2">
              <Link to={user ? '/account' : '/login'} className="p-2 hover:text-brand-gold transition-colors" aria-label={user ? 'My Account' : 'Log In'}>
                <User size={18} strokeWidth={2} />
              </Link>
              <button 
                onClick={onOpenCart}
                className="p-2 hover:text-brand-gold transition-colors relative"
                id="header-cart-button"
              >
                <ShoppingCart size={18} strokeWidth={2} />
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 h-4 w-4 bg-brand-gold text-white text-[9px] rounded-full flex items-center justify-center font-black">
                    {cartCount}
                  </span>
                )}
              </button>
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden p-2 text-brand-green"
              >
                {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isMegaMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-20 left-0 w-full bg-white border-b border-brand-green/10 z-40 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.1)]"
          >
            <div className="max-w-[1400px] mx-auto flex">
              {/* Category rail */}
              <div className="w-64 shrink-0 border-r border-brand-green/10 py-6">
                {CATEGORIES.map((cat) => {
                  const isActive = activeMegaCategory === cat.name;
                  return (
                    <button
                      key={cat.name}
                      onMouseEnter={() => setActiveMegaCategory(cat.name)}
                      onClick={() => {
                        navigate(`/shop?category=${cat.name}`);
                        setIsMegaMenuOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 px-8 py-4 text-left transition-colors ${
                        isActive ? 'text-brand-green' : 'text-brand-green/50 hover:text-brand-green'
                      }`}
                      style={{ backgroundColor: isActive ? CATEGORY_COLORS[cat.name] : undefined }}
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: CATEGORY_COLORS[cat.name] }}
                      />
                      <span className="text-[11px] font-black uppercase tracking-[0.2em]">{cat.name}</span>
                    </button>
                  );
                })}
              </div>

              {/* Items panel */}
              <div
                className="flex-grow p-12 transition-colors"
                style={{ backgroundColor: `${CATEGORY_COLORS[activeMegaCategory]}33` }}
              >
                <div className="grid grid-cols-3 gap-x-10 gap-y-4">
                  {(categories[activeMegaCategory] || []).map((item) => (
                    <Link
                      key={item}
                      to={`/shop?category=${activeMegaCategory}`}
                      onClick={() => setIsMegaMenuOpen(false)}
                      className="text-[11px] font-bold text-brand-green/60 hover:text-brand-green transition-colors uppercase tracking-widest"
                    >
                      {item}
                    </Link>
                  ))}
                </div>

                {/* Mega Menu Footer Accent */}
                <div className="mt-12 pt-8 border-t border-brand-green/10 flex justify-between items-center">
                  <p className="text-[8px] text-brand-green/40 uppercase font-bold tracking-[0.2em]">New Season Harvest Arriving Weekly</p>
                  <Link to={`/shop?category=${activeMegaCategory}`} onClick={() => setIsMegaMenuOpen(false)} className="text-[10px] text-brand-green font-bold uppercase tracking-widest flex items-center hover:text-brand-gold transition-colors">
                    Explore Full Grid <ArrowRight size={12} className="ml-2" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="lg:hidden fixed inset-0 top-20 bg-brand-green z-40 p-6 flex flex-col space-y-6 text-white"
          >
            <form onSubmit={handleSearchSubmit} className="flex items-center bg-white/10 px-4 py-3 rounded-lg border border-white/10">
              <button type="submit" aria-label="Search">
                <Search size={16} className="text-white/50 mr-3" />
              </button>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="SEARCH COLLECTION"
                className="bg-transparent border-none text-xs font-bold tracking-widest w-full focus:outline-none placeholder:text-white/30 text-white uppercase"
              />
            </form>
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path} 
                onClick={() => setIsMenuOpen(false)}
                className="text-lg font-medium border-b border-white/10 pb-2"
              >
                {link.name}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
