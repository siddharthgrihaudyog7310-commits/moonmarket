import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { ChevronDown, Check } from 'lucide-react';
import { PRODUCTS, CATEGORIES } from '../data';
import ProductCard from '../components/ProductCard';
import { Product } from '../types';
import { useSearchParams } from 'react-router-dom';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';

const SORT_LABELS: Record<SortOption, string> = {
  featured: 'Featured',
  'price-asc': 'Price: Low to High',
  'price-desc': 'Price: High to Low',
  'name-asc': 'Name: A to Z',
};

// Derived from the catalog so the slider never silently hides a product
// priced above a stale hardcoded ceiling.
const MAX_PRICE = Math.max(...PRODUCTS.map((p) => p.price));

export default function Shop({ onAddToCart }: { onAddToCart: (product: Product) => void }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('category') || 'All';
  const searchQuery = searchParams.get('search') || '';
  const [priceRange, setPriceRange] = useState([0, MAX_PRICE]);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [isSortOpen, setIsSortOpen] = useState(false);

  // A category with nothing in it yet isn't the same as filters matching
  // nothing — the empty state wording differs.
  const categoryIsEmpty =
    activeCategory !== 'All' && !PRODUCTS.some((product) => product.category === activeCategory);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const filtered = PRODUCTS.filter(product => {
      const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
      const matchesPrice = product.price <= priceRange[1];
      const matchesSearch = !query || product.name.toLowerCase().includes(query) || product.category.toLowerCase().includes(query);
      return matchesCategory && matchesPrice && matchesSearch;
    });

    switch (sortBy) {
      case 'price-asc':
        return [...filtered].sort((a, b) => a.price - b.price);
      case 'price-desc':
        return [...filtered].sort((a, b) => b.price - a.price);
      case 'name-asc':
        return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
      default:
        return filtered;
    }
  }, [activeCategory, priceRange, sortBy, searchQuery]);

  // Group variants of the same product type (e.g. every almond variety)
  // together, in the order each group first appears in the sorted list.
  const productSections = useMemo(() => {
    const order: string[] = [];
    const map = new Map<string, Product[]>();
    filteredProducts.forEach((product) => {
      const key = product.group ?? product.name;
      if (!map.has(key)) {
        map.set(key, []);
        order.push(key);
      }
      map.get(key)!.push(product);
    });
    return order.map((key) => ({ key, items: map.get(key)! }));
  }, [filteredProducts]);

  return (
    <div className="bg-brand-cream min-h-screen pt-32 pb-24">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12">
        {/* Top bar */}
        <div className="flex flex-col md:flex-row justify-between items-end md:items-center gap-6 mb-12 pb-8 border-b border-brand-green/15">
          <div className="flex items-center gap-3">
            <span className="text-brand-gold font-mono text-xs tracking-wider">01</span>
            <h1 className="font-serif font-semibold text-brand-green text-3xl lg:text-4xl">Shop</h1>
          </div>

          <div className="flex flex-wrap items-center gap-8 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-green/40">
            <span>{filteredProducts.length} Products</span>
            <div className="relative" onMouseLeave={() => setIsSortOpen(false)}>
              <button
                onClick={() => setIsSortOpen((v) => !v)}
                className="flex items-center space-x-4 transition-colors text-brand-green hover:text-brand-gold py-1 border-b border-brand-green/10"
              >
                <span>Sort: {SORT_LABELS[sortBy]}</span>
                <ChevronDown size={12} strokeWidth={3} className={`transition-transform ${isSortOpen ? 'rotate-180' : ''}`} />
              </button>
              {isSortOpen && (
                <div className="absolute right-0 top-full mt-2 w-56 bg-white border border-brand-green/10 shadow-xl z-30 py-2">
                  {(Object.keys(SORT_LABELS) as SortOption[]).map((option) => (
                    <button
                      key={option}
                      onClick={() => {
                        setSortBy(option);
                        setIsSortOpen(false);
                      }}
                      className={`w-full text-left px-5 py-3 text-[10px] font-bold uppercase tracking-widest transition-colors ${
                        sortBy === option ? 'text-brand-gold bg-brand-gold/5' : 'text-brand-green/60 hover:bg-brand-cream/60'
                      }`}
                    >
                      {SORT_LABELS[option]}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          {/* Sidebar Filters */}
          <aside className="lg:w-72 shrink-0 space-y-12">
            {/* Category Navigation */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <span className="text-brand-gold font-mono text-xs tracking-wider">02</span>
                <h3 className="font-serif font-semibold text-brand-green text-xl">Categories</h3>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {CATEGORIES.map(cat => {
                  const count = PRODUCTS.filter((p) => p.category === cat.name).length;
                  const isActive = activeCategory === cat.name;
                  return (
                    <button
                      key={cat.name}
                      onClick={() => setSearchParams({ category: cat.name })}
                      className={`flex flex-col items-start gap-2 px-4 py-3.5 border text-left transition-colors ${
                        isActive
                          ? 'bg-brand-green border-brand-green text-brand-cream'
                          : 'border-brand-green/15 text-brand-green/70 hover:border-brand-green/40'
                      }`}
                    >
                      <span className="text-[11px] font-bold uppercase tracking-[0.12em]">{cat.name}</span>
                      <span className={`font-mono text-[10px] ${isActive ? 'text-brand-cream/60' : 'text-brand-green/35'}`}>
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Price Filter */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <span className="text-brand-gold font-mono text-xs tracking-wider">03</span>
                <h3 className="font-serif font-semibold text-brand-green text-xl">Price</h3>
              </div>
              <div className="border-t border-brand-green/15 pt-6 space-y-5">
                <div className="flex items-baseline justify-between font-mono text-xs text-brand-green/40">
                  <span>₹0</span>
                  <span>Up to ₹{priceRange[1]}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max={MAX_PRICE}
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                  style={{
                    background: `linear-gradient(to right, #1B3022 ${(priceRange[1] / MAX_PRICE) * 100}%, rgba(27, 48, 34, 0.1) ${(priceRange[1] / MAX_PRICE) * 100}%)`
                  }}
                  className="w-full h-[2px] appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-none [&::-webkit-slider-thumb]:bg-brand-gold [&::-webkit-slider-thumb]:cursor-pointer"
                />
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-grow">
            {searchQuery && (
              <div className="flex items-center gap-3 mb-10 text-[11px] font-bold uppercase tracking-widest text-brand-green/60">
                <span>
                  Showing results for <span className="text-brand-green">"{searchQuery}"</span>
                </span>
                <button
                  onClick={() => {
                    const next = new URLSearchParams(searchParams);
                    next.delete('search');
                    setSearchParams(next);
                  }}
                  className="text-brand-gold hover:underline"
                >
                  Clear
                </button>
              </div>
            )}
            {filteredProducts.length > 0 ? (
              <div className="space-y-14">
                {productSections.map(({ key, items }) => (
                  <div key={key}>
                    <div className="flex items-baseline gap-3 mb-5 pb-3 border-b border-brand-green/10">
                      <h3 className="font-serif font-semibold text-brand-green text-lg">{key}</h3>
                      {items.length > 1 && (
                        <span className="font-mono text-[10px] text-brand-green/35 uppercase tracking-wider">
                          {items.length} varieties
                        </span>
                      )}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
                      {items.map((product) => {
                        const idx = filteredProducts.findIndex((p) => p.id === product.id);
                        return (
                          <motion.div
                            layout
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            key={product.id}
                          >
                            <ProductCard
                              product={product}
                              index={idx}
                              onAddToCart={onAddToCart}
                            />
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="border border-brand-green/15 p-20 text-center">
                {categoryIsEmpty ? (
                  <>
                    <p className="font-serif font-semibold text-brand-green text-2xl">This collection is coming soon.</p>
                    <p className="mt-4 text-brand-green/50 text-xs font-medium">
                      We're preparing this range — message us on{' '}
                      <a href="https://wa.me/917054578781" target="_blank" rel="noopener noreferrer" className="text-brand-gold underline">
                        WhatsApp
                      </a>{' '}
                      for availability.
                    </p>
                  </>
                ) : (
                  <>
                    <p className="font-serif font-semibold text-brand-green text-2xl">No items match your refined selection.</p>
                    <button
                      onClick={() => {
                        setPriceRange([0, MAX_PRICE]);
                        setSearchParams({});
                      }}
                      className="mt-8 text-brand-gold text-[10px] font-black uppercase tracking-widest border-b border-brand-gold/20 pb-1"
                    >
                      Clear All Filters
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
