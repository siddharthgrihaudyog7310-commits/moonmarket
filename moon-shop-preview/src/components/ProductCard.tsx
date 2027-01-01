import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { Product } from '../types';
import { CATEGORY_COLORS } from '../data';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const tileColor = CATEGORY_COLORS[product.category] ?? '#F3E4C0';
  const discountPct = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <div className="group relative flex flex-col h-full rounded-2xl bg-white shadow-sm hover:shadow-xl transition-shadow duration-300 overflow-hidden">
      <div
        className="relative aspect-square overflow-hidden"
        style={{ backgroundColor: tileColor }}
      >
        {discountPct ? (
          <span className="absolute top-3 left-3 bg-brand-green text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full z-10">
            {discountPct}% OFF
          </span>
        ) : product.isBestseller ? (
          <span className="absolute top-3 left-3 bg-brand-gold text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full z-10">
            Bestseller
          </span>
        ) : null}

        <Link to={`/product/${product.id}`} className="block h-full p-10">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
        </Link>
      </div>

      <div className="p-4 flex flex-col flex-grow">
        <span className="text-[9px] font-semibold uppercase tracking-wider text-brand-green/40 mb-1.5">
          {product.category}
        </span>
        <Link to={`/product/${product.id}`}>
          <h3 className="text-sm font-sans font-semibold text-brand-green group-hover:text-brand-gold transition-colors leading-snug line-clamp-2 mb-3">
            {product.name}
          </h3>
        </Link>
        <div className="mt-auto flex items-end justify-between gap-2">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-sans font-bold text-brand-green tracking-tight">₹{product.price}</span>
            {product.originalPrice && (
              <span className="text-xs text-brand-green/30 line-through font-medium">₹{product.originalPrice}</span>
            )}
          </div>
          <button
            onClick={() => onAddToCart(product)}
            id={`add-to-cart-${product.id}`}
            aria-label={`Add ${product.name} to cart`}
            className="w-8 h-8 shrink-0 flex items-center justify-center rounded-full bg-brand-green/5 text-brand-green hover:bg-brand-green hover:text-white transition-colors"
          >
            <Plus size={14} strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </div>
  );
}
