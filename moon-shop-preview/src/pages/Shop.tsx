import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { ChevronDown, LayoutGrid, SlidersHorizontal, X } from 'lucide-react';
import { PRODUCTS, CATEGORIES, CATEGORY_COLORS } from '../data';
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

export default function Shop({ onAddToCart }: { onAddToCart: (product: Product) => void }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('category') || 'All';
  const searchQuery = searchParams.get('search') || '';
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  // A category with nothing in it yet isn't the same as filters matching
  // nothing — the empty state wording differs.
  const categoryIsEmpty =
    activeCategory !== 'All' &&
    activeCategory !== 'Bulk Items' &&
    !PRODUCTS.some((product) => product.category === activeCategory);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const filtered = PRODUCTS.filter(product => {
      const matchesCategory = activeCategory === 'All' || activeCategory === 'Bulk Items' || product.category === activeCategory;
      const matchesSearch = !query || product.name.toLowerCase().includes(query) || product.category.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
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
  }, [activeCategory, sortBy, searchQuery]);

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

  const CategoryList = ({ onSelect }: { onSelect?: () => void }) => (
    <nav className="flex flex-col">
      <button
        onClick={() => { setSearchParams({}); onSelect?.(); }}
        className={`group flex items-center justify-between gap-2 py-3 px-4 rounded-xl text-left transition-colors ${
          activeCategory === 'All' ? 'bg-brand-green text-white' : 'text-brand-green/70 hover:bg-brand-green/5'
        }`}
      >
        <span className="text-[13px] font-bold uppercase tracking-wider">All Products</span>
        <span className={`font-mono text-[10px] ${activeCategory === 'All' ? 'text-white/60' : 'text-brand-green/35'}`}>
          {PRODUCTS.length}
        </span>
      </button>
      <button
        onClick={() => { setSearchParams({ category: 'Bulk Items' }); onSelect?.(); }}
        className={`group flex items-center justify-between gap-2 py-3 px-4 rounded-xl text-left transition-colors ${
          activeCategory === 'Bulk Items' ? 'bg-brand-green text-white' : 'text-brand-green/70 hover:bg-brand-green/5'
        }`}
      >
        <span className="flex items-center gap-3">
          <span
            className="w-2.5 h-2.5 rounded-full shrink-0"
            style={{ backgroundColor: activeCategory === 'Bulk Items' ? '#fff' : CATEGORY_COLORS['Bulk Items'] }}
          />
          <span className="text-[13px] font-bold uppercase tracking-wider">Bulk Items</span>
        </span>
        <span className={`font-mono text-[10px] ${activeCategory === 'Bulk Items' ? 'text-white/60' : 'text-brand-green/35'}`}>
          {PRODUCTS.length}
        </span>
      </button>
      {CATEGORIES.map((cat) => {
        const count = PRODUCTS.filter((p) => p.category === cat.name).length;
        const isActive = activeCategory === cat.name;
        return (
          <button
            key={cat.name}
            onClick={() => { setSearchParams({ category: cat.name }); onSelect?.(); }}
            className={`group flex items-center justify-between gap-2 py-3 px-4 rounded-xl text-left transition-colors ${
              isActive ? 'bg-brand-green text-white' : 'text-brand-green/70 hover:bg-brand-green/5'
            }`}
          >
            <span className="flex items-center gap-3">
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: isActive ? '#fff' : CATEGORY_COLORS[cat.name] }}
              />
              <span className="text-[13px] font-bold uppercase tracking-wider">{cat.name}</span>
            </span>
            <span className={`font-mono text-[10px] ${isActive ? 'text-white/60' : 'text-brand-green/35'}`}>
              {count}
            </span>
          </button>
        );
      })}
    </nav>
  );

  return (
    <div className="bg-brand-cream min-h-screen pt-28 pb-24">
      {/* Category banner strip */}
      <div
        className="h-2 w-full transition-colors duration-500"
        style={{ backgroundColor: activeCategory !== 'All' ? CATEGORY_COLORS[activeCategory] ?? '#1B3022' : '#1B3022' }}
      />

      <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12">
        {/* Top bar */}
        <div className="flex flex-col md:flex-row justify-between items-end md:items-center gap-6 mt-10 mb-10 pb-8 border-b border-brand-green/15">
          <div>
            <span className="text-brand-gold text-[10px] font-black uppercase tracking-[0.3em] block mb-2">
              {activeCategory === 'All' ? 'Full Catalog' : activeCategory === 'Bulk Items' ? 'Stocking Up?' : activeCategory}
            </span>
            <h1 className="font-sans font-extrabold text-brand-green text-3xl lg:text-4xl">
              {activeCategory === 'All' ? 'Shop Everything' : activeCategory}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-green/40">
            <span>{filteredProducts.length} Products</span>
            <button
              onClick={() => setIsMobileFiltersOpen(true)}
              className="lg:hidden flex items-center gap-2 text-brand-green border border-brand-green/15 rounded-full px-4 py-2"
            >
              <SlidersHorizontal size={12} />
              Categories
            </button>
            <div className="relative" onMouseLeave={() => setIsSortOpen(false)}>
              <button
                onClick={() => setIsSortOpen((v) => !v)}
                className="flex items-center space-x-4 transition-colors text-brand-green hover:text-brand-gold py-1 border-b border-brand-green/10"
              >
                <span>Sort: {SORT_LABELS[sortBy]}</span>
                <ChevronDown size={12} strokeWidth={3} className={`transition-transform ${isSortOpen ? 'rotate-180' : ''}`} />
              </button>
              {isSortOpen && (
                <div className="absolute right-0 top-full mt-2 w-56 bg-white border border-brand-green/10 shadow-xl z-30 py-2 rounded-xl overflow-hidden">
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

        <div className="lg:grid lg:grid-cols-[220px_1fr] lg:gap-12">
          {/* Desktop sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-28 bg-white rounded-2xl p-3 shadow-sm">
              <div className="flex items-center gap-2 px-4 pt-2 pb-3 text-brand-green/40">
                <LayoutGrid size={14} />
                <span className="text-[11px] font-black uppercase tracking-[0.2em]">Categories</span>
              </div>
              <CategoryList />
            </div>
          </aside>

          {/* Mobile filter drawer */}
          {isMobileFiltersOpen && (
            <div className="fixed inset-0 z-50 lg:hidden">
              <div className="absolute inset-0 bg-black/40" onClick={() => setIsMobileFiltersOpen(false)} />
              <div className="absolute right-0 top-0 h-full w-[80%] max-w-sm bg-brand-cream p-6 overflow-y-auto">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-[11px] font-black uppercase tracking-[0.2em] text-brand-green/50">Categories</span>
                  <button onClick={() => setIsMobileFiltersOpen(false)} aria-label="Close filters">
                    <X size={20} className="text-brand-green" />
                  </button>
                </div>
                <CategoryList onSelect={() => setIsMobileFiltersOpen(false)} />
              </div>
            </div>
          )}

          {/* Product Grid */}
          <div>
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
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: CATEGORY_COLORS[items[0].category] }}
                      />
                      <h3 className="font-sans font-bold text-brand-green text-lg">{key}</h3>
                      {items.length > 1 && (
                        <span className="font-mono text-[10px] text-brand-green/35 uppercase tracking-wider">
                          {items.length} varieties
                        </span>
                      )}
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
                      {items.map((product) => (
                        <motion.div
                          layout
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          key={product.id}
                        >
                          <ProductCard
                            product={product}
                            onAddToCart={onAddToCart}
                          />
                        </motion.div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-2xl p-20 text-center">
                {categoryIsEmpty ? (
                  <>
                    <p className="font-sans font-extrabold text-brand-green text-2xl">This collection is coming soon.</p>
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
                    <p className="font-sans font-extrabold text-brand-green text-2xl">No items match your refined selection.</p>
                    <button
                      onClick={() => setSearchParams({})}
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
