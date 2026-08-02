import React, { useState } from 'react';
import type { Product } from '../../types';
import { Star, Eye, Heart, ShoppingBag, Check } from 'lucide-react';

interface FeaturedProductsProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  onQuickView: (product: Product) => void;
  wishlistIds: string[];
}

export const FeaturedProducts: React.FC<FeaturedProductsProps> = ({
  products,
  onSelectProduct,
  onAddToCart,
  onToggleWishlist,
  onQuickView,
  wishlistIds
}) => {
  const [activeTab, setActiveTab] = useState<'new' | 'best' | 'top'>('new');
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});

  const handleAddToCartClick = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    onAddToCart(product);
    setAddedIds((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [product.id]: false }));
    }, 1500);
  };

  const filteredProducts = products.filter((p) => {
    if (activeTab === 'new') return p.isNew || p.isFeatured;
    if (activeTab === 'best') return p.isBestSelling || p.price > 80;
    if (activeTab === 'top') return p.isTopRated || p.rating >= 4;
    return true;
  });

  return (
    <section className="py-16 bg-[#f8fafc] border-t border-b border-slate-100">
      <div className="container">
        
        {/* Section Header & Tabs */}
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl font-extrabold text-slate-900 font-serif tracking-tight">
            Featured Products
          </h2>
          
          <div className="flex justify-center items-center gap-8 text-sm font-semibold border-b border-slate-200/80 pb-3 max-w-md mx-auto">
            <button
              onClick={() => setActiveTab('new')}
              className={`pb-2 transition-all relative ${
                activeTab === 'new'
                  ? 'text-[#0275d8] border-b-2 border-[#0275d8] font-bold'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              New Arrival
            </button>
            <button
              onClick={() => setActiveTab('best')}
              className={`pb-2 transition-all relative ${
                activeTab === 'best'
                  ? 'text-[#0275d8] border-b-2 border-[#0275d8] font-bold'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Best Selling
            </button>
            <button
              onClick={() => setActiveTab('top')}
              className={`pb-2 transition-all relative ${
                activeTab === 'top'
                  ? 'text-[#0275d8] border-b-2 border-[#0275d8] font-bold'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Top Rated
            </button>
          </div>
        </div>

        {/* Product Cards Grid (5 columns on desktop like reference) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {filteredProducts.map((product) => {
            const isWishlisted = wishlistIds.includes(product.id);
            const isJustAdded = addedIds[product.id];

            return (
              <div
                key={product.id}
                onClick={() => onSelectProduct(product)}
                className="group cursor-pointer bg-white rounded-2xl border border-slate-200/80 p-4 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Product Image Box */}
                <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-slate-100 mb-3.5 border border-slate-100">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Badges Stack */}
                  <div className="absolute top-2 left-2 flex flex-col gap-1 z-10">
                    {product.badge && (
                      <span className="badge badge-discount">
                        {product.badge}
                      </span>
                    )}
                    {product.isFeatured && (
                      <span className="badge badge-featured">
                        FEATURED
                      </span>
                    )}
                  </div>

                  {/* Quick Action Overlay Buttons */}
                  <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onQuickView(product);
                      }}
                      className="w-9 h-9 rounded-full bg-white text-slate-800 flex items-center justify-center shadow-md hover:bg-[#0275d8] hover:text-white transition-colors"
                      title="Quick View"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleWishlist(product);
                      }}
                      className={`w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-md transition-colors ${
                        isWishlisted ? 'text-red-500 bg-red-50' : 'text-slate-800 hover:bg-[#0275d8] hover:text-white'
                      }`}
                      title="Wishlist"
                    >
                      <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-red-500' : ''}`} />
                    </button>
                    <button
                      onClick={(e) => handleAddToCartClick(e, product)}
                      className={`w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-md transition-colors ${
                        isJustAdded ? 'bg-emerald-500 text-white' : 'text-slate-800 hover:bg-[#0275d8] hover:text-white'
                      }`}
                      title="Add to Cart"
                    >
                      {isJustAdded ? <Check className="w-4 h-4" /> : <ShoppingBag className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Product Info */}
                <div className="space-y-1.5 text-left">
                  <p className="text-[11px] font-semibold text-[#0275d8] truncate">
                    {product.category}
                  </p>

                  <h3 className="text-xs font-bold text-slate-800 group-hover:text-[#0275d8] line-clamp-2 leading-snug transition-colors">
                    {product.name}
                  </h3>

                  {/* Star Rating */}
                  <div className="flex items-center gap-1 pt-0.5">
                    <div className="flex text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3 h-3 ${
                            i < product.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-[10px] text-slate-400 font-medium">({product.reviewCount})</span>
                  </div>

                  {/* Price */}
                  <div className="flex items-center gap-2 pt-1">
                    <span className="text-xs font-extrabold text-slate-900">
                      ${product.price.toFixed(2)}
                    </span>
                    {product.originalPrice && (
                      <span className="text-[11px] text-slate-400 line-through">
                        ${product.originalPrice.toFixed(2)}
                      </span>
                    )}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
