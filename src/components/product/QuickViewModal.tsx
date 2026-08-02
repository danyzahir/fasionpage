import React, { useState } from 'react';
import type { Product } from '../../types';
import { X, Star, ShoppingBag, Heart, Check } from 'lucide-react';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number, color?: string, size?: string) => void;
  onToggleWishlist: (product: Product) => void;
  wishlistIds: string[];
  onViewFullDetail: (product: Product) => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onToggleWishlist,
  wishlistIds,
  onViewFullDetail
}) => {
  if (!product) return null;

  const [isAdded, setIsAdded] = useState(false);

  const isWishlisted = wishlistIds.includes(product.id);

  const handleAddToCart = () => {
    onAddToCart(product, 1);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl max-w-3xl w-full p-6 md:p-8 relative shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-900 rounded-full hover:bg-slate-100 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          
          {/* Product Image */}
          <div className="md:col-span-6 aspect-square rounded-2xl overflow-hidden bg-slate-100">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          </div>

          {/* Details */}
          <div className="md:col-span-6 space-y-4 text-left">
            <span className="text-xs font-bold text-[#0275d8] uppercase tracking-wider">{product.category}</span>
            <h2 className="text-xl font-extrabold text-slate-900 font-serif">{product.name}</h2>

            <div className="flex items-center gap-1.5 text-xs text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-3.5 h-3.5 ${i < product.rating ? 'fill-amber-400' : 'text-slate-200'}`} />
              ))}
              <span className="text-slate-500 font-medium">({product.reviewCount} reviews)</span>
            </div>

            <div className="flex items-baseline gap-3">
              <span className="text-2xl font-black text-slate-900">${product.price.toFixed(2)}</span>
              {product.originalPrice && (
                <span className="text-sm text-slate-400 line-through">${product.originalPrice.toFixed(2)}</span>
              )}
            </div>

            <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">{product.description}</p>

            {/* CTA */}
            <div className="space-y-3 pt-2">
              <button
                onClick={handleAddToCart}
                className="w-full bg-[#0275d8] hover:bg-sky-700 text-white font-bold text-xs uppercase tracking-wider py-3 rounded-lg shadow-md transition-colors flex items-center justify-center gap-2"
              >
                {isAdded ? <Check className="w-4 h-4" /> : <ShoppingBag className="w-4 h-4" />}
                <span>{isAdded ? 'Added to Cart' : 'Add to Cart'}</span>
              </button>

              <div className="flex gap-2">
                <button
                  onClick={() => onToggleWishlist(product)}
                  className={`flex-1 py-2.5 rounded-lg border text-xs font-semibold flex items-center justify-center gap-1.5 ${
                    isWishlisted ? 'bg-red-50 text-red-600 border-red-200' : 'border-slate-300 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-red-500' : ''}`} />
                  <span>{isWishlisted ? 'Saved' : 'Wishlist'}</span>
                </button>
                <button
                  onClick={() => {
                    onClose();
                    onViewFullDetail(product);
                  }}
                  className="flex-1 py-2.5 rounded-lg border border-slate-900 text-slate-900 text-xs font-semibold hover:bg-slate-900 hover:text-white transition-colors"
                >
                  Full Page Details
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
