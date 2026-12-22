import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { Product } from '../types';
import { CATEGORY_COLORS } from '../data';

interface ProductCardProps {
  product: Product;
  index?: number;
  onAddToCart: (product: Product) => void;
}

export default function ProductCard({ product, index, onAddToCart }: ProductCardProps) {
  const tileColor = CATEGORY_COLORS[product.category] ?? '#F3E4C0';
  return (
    <div className="group relative flex flex-col h-full border border-brand-green/12 hover:border-brand-green/35 transition-colors bg-brand-cream">
      <div
        className="relative aspect-square overflow-hidden border-b border-brand-green/12"
        style={{ backgroundColor: tileColor }}
      >
        {typeof index === 'number' && (
          <span className="absolute top-0 left-0 font-mono text-[10px] text-brand-green/30 px-2.5 py-2 z-10">
            {String(index + 1).padStart(2, '0')}
          </span>
        )}
        {product.isBestseller && (
          <span className="absolute top-2.5 right-2.5 border border-brand-gold/40 text-brand-gold text-[8px] font-bold uppercase tracking-wider px-2 py-1 z-10">
            Bestseller
          </span>
        )}

        <Link to={`/product/${product.id}`} className="block h-full p-10">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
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
            className="w-8 h-8 shrink-0 flex items-center justify-center border border-brand-green/20 text-brand-green hover:bg-brand-green hover:text-white hover:border-brand-green transition-colors"
          >
            <Plus size={14} strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </div>
  );
}
