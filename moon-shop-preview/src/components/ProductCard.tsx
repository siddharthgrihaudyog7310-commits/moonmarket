import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { Product } from '../types';
import React from 'react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <div className="group flex flex-col h-full">
      <div className="relative aspect-[4/5] bg-white overflow-hidden border border-brand-green/5 shadow-[0_15px_35px_rgba(0,0,0,0.04)] group-hover:shadow-[0_25px_50px_rgba(0,0,0,0.1)] transition-all duration-700">
        {product.isBestseller && (
          <span className="absolute top-6 left-6 bg-brand-gold text-brand-green text-[7px] font-black tracking-[0.4em] uppercase px-3 py-1.5 z-20 transition-transform duration-500 group-hover:-translate-y-1 shadow-sm">
            Signature Selection
          </span>
        )}

        <Link to={`/product/${product.id}`} className="block h-full p-10">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-contain transition-all duration-1000 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
        </Link>

        <div className="absolute bottom-0 left-0 right-0 p-6 z-20 bg-gradient-to-t from-brand-green/90 to-transparent sm:translate-y-full sm:group-hover:translate-y-0 transition-transform duration-500">
          <button
            onClick={() => onAddToCart(product)}
            id={`add-to-cart-${product.id}`}
            className="w-full py-4 flex items-center justify-center gap-3 bg-brand-gold text-white font-bold uppercase text-[10px] tracking-[0.3em] hover:bg-white hover:text-brand-gold transition-colors"
          >
            <ShoppingCart size={14} />
            Add to Cart
          </button>
        </div>
      </div>

      <div className="pt-6 flex flex-col flex-grow">
        <span className="text-[8px] font-black uppercase tracking-[0.25em] text-brand-green/30 mb-2">
          {product.category}
        </span>
        <Link to={`/product/${product.id}`}>
          <h3 className="text-base font-sans font-semibold text-brand-green group-hover:text-brand-gold transition-colors leading-snug line-clamp-2 mb-3">
            {product.name}
          </h3>
        </Link>
        <div className="mt-auto flex items-baseline gap-2">
          <span className="text-xl font-sans font-bold text-brand-green tracking-tight">₹{product.price}</span>
          {product.originalPrice && (
            <span className="text-[11px] text-brand-green/30 line-through font-medium">₹{product.originalPrice}</span>
          )}
        </div>
      </div>
    </div>
  );
}
