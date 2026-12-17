import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <div className="group flex flex-col h-full">
      <div className="relative aspect-square rounded-2xl bg-brand-cream/60 overflow-hidden border border-brand-green/10">
        {product.isBestseller && (
          <span className="absolute top-3 left-3 bg-white/90 text-brand-green text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full z-10 shadow-sm">
            Bestseller
          </span>
        )}

        <Link to={`/product/${product.id}`} className="block h-full p-8">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
        </Link>

        <button
          onClick={() => onAddToCart(product)}
          id={`add-to-cart-${product.id}`}
          aria-label={`Add ${product.name} to cart`}
          className="absolute bottom-3 right-3 z-10 w-10 h-10 rounded-full bg-brand-green text-white flex items-center justify-center shadow-md hover:bg-brand-gold transition-colors"
        >
          <Plus size={18} strokeWidth={2.5} />
        </button>
      </div>

      <div className="pt-4 flex flex-col flex-grow">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-brand-green/40 mb-1">
          {product.category}
        </span>
        <Link to={`/product/${product.id}`}>
          <h3 className="text-sm font-sans font-semibold text-brand-green group-hover:text-brand-gold transition-colors leading-snug line-clamp-2 mb-2">
            {product.name}
          </h3>
        </Link>
        <div className="mt-auto flex items-baseline gap-2">
          <span className="text-lg font-sans font-bold text-brand-green tracking-tight">₹{product.price}</span>
          {product.originalPrice && (
            <span className="text-xs text-brand-green/30 line-through font-medium">₹{product.originalPrice}</span>
          )}
        </div>
      </div>
    </div>
  );
}
