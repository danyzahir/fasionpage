import React, { useState } from 'react';
import type { Product } from '../../types';
import { MOCK_REVIEWS } from '../../data/products';
import { 
  Star, 
  ShoppingBag, 
  Heart, 
  Truck, 
  ShieldCheck, 
  RotateCcw, 
  Check, 
  ChevronRight,
  Plus,
  Minus
} from 'lucide-react';

interface ProductDetailPageProps {
  product: Product;
  relatedProducts: Product[];
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, quantity: number, color?: string, size?: string) => void;
  onToggleWishlist: (product: Product) => void;
  wishlistIds: string[];
  onBackToShop: () => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  product,
  relatedProducts,
  onSelectProduct,
  onAddToCart,
  onToggleWishlist,
  wishlistIds,
  onBackToShop
}) => {
  const [selectedImage, setSelectedImage] = useState<string>(product.image);
  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0] || '');
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || '');
  const [quantity, setQuantity] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<'desc' | 'specs' | 'reviews'>('desc');
  const [isAdded, setIsAdded] = useState(false);

  const isWishlisted = wishlistIds.includes(product.id);

  const handleAddToCart = () => {
    onAddToCart(product, quantity, selectedColor, selectedSize);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <div className="bg-slate-50 py-10 min-h-screen">
      <div className="container">
        
        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-8">
          <button onClick={onBackToShop} className="hover:text-[#0275d8]">Home</button>
          <ChevronRight className="w-3.5 h-3.5" />
          <button onClick={onBackToShop} className="hover:text-[#0275d8]">Shop</button>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-slate-400">{product.category}</span>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-bold text-slate-900 truncate max-w-xs">{product.name}</span>
        </div>

        {/* Top Detail Card */}
        <div className="bg-white rounded-3xl p-6 lg:p-10 border border-slate-200/80 shadow-md mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Left Gallery (5 cols) */}
            <div className="lg:col-span-6 space-y-4">
              {/* Main Featured Image */}
              <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
                <img
                  src={selectedImage}
                  alt={product.name}
                  className="w-full h-full object-cover object-center transition-all duration-300"
                />
                {product.badge && (
                  <span className="absolute top-4 left-4 badge badge-discount text-xs px-3 py-1">
                    {product.badge}
                  </span>
                )}
              </div>

              {/* Thumbnails Strip */}
              <div className="flex items-center gap-3 overflow-x-auto pb-2">
                {product.gallery.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(img)}
                    className={`w-20 h-20 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                      selectedImage === img ? 'border-[#0275d8] ring-2 ring-sky-200' : 'border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Right Product Summary (6 cols) */}
            <div className="lg:col-span-6 space-y-6 text-left">
              
              <div className="space-y-2">
                <span className="text-xs font-bold text-[#0275d8] uppercase tracking-wider">
                  {product.category}
                </span>
                <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 font-serif tracking-tight">
                  {product.name}
                </h1>
                
                {/* Rating & SKU */}
                <div className="flex items-center gap-4 text-xs">
                  <div className="flex items-center gap-1.5">
                    <div className="flex text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < product.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="font-bold text-slate-700">({product.reviewCount} customer reviews)</span>
                  </div>
                  <span className="text-slate-300">|</span>
                  <span className="text-slate-500 font-mono">SKU: {product.sku}</span>
                </div>
              </div>

              {/* Pricing & Stock */}
              <div className="flex items-baseline gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
                <span className="text-3xl font-black text-slate-900">
                  ${product.price.toFixed(2)}
                </span>
                {product.originalPrice && (
                  <span className="text-lg text-slate-400 line-through">
                    ${product.originalPrice.toFixed(2)}
                  </span>
                )}
                {product.discountPercent && (
                  <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-0.5 rounded-full">
                    Save {product.discountPercent}%
                  </span>
                )}
                <span className="ml-auto text-xs font-semibold text-emerald-600 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  In Stock ({product.stock} left)
                </span>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">
                {product.description}
              </p>

              {/* Options: Color Selection */}
              {product.colors.length > 0 && (
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-800 uppercase tracking-wider block">
                    Color: <span className="text-[#0275d8] font-semibold">{selectedColor}</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.colors.map((color) => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                          selectedColor === color
                            ? 'border-[#0275d8] bg-sky-50 text-[#0275d8] ring-1 ring-[#0275d8]'
                            : 'border-slate-200 text-slate-700 hover:border-slate-400'
                        }`}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Options: Size Selection */}
              {product.sizes.length > 0 && (
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-800 uppercase tracking-wider block">
                    Size: <span className="text-[#0275d8] font-semibold">{selectedSize}</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                          selectedSize === size
                            ? 'border-[#0275d8] bg-sky-50 text-[#0275d8] ring-1 ring-[#0275d8]'
                            : 'border-slate-200 text-slate-700 hover:border-slate-400'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity & CTA Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-slate-100">
                {/* Quantity Counter */}
                <div className="flex items-center border border-slate-300 rounded-lg bg-white">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2.5 text-slate-600 hover:text-slate-900"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center text-sm font-bold text-slate-900">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2.5 text-slate-600 hover:text-slate-900"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {/* Add to Cart Button */}
                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-[#0275d8] hover:bg-sky-700 text-white font-bold text-xs uppercase tracking-wider py-3.5 px-6 rounded-lg shadow-md transition-all flex items-center justify-center gap-2"
                >
                  {isAdded ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Added to Bag!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      <span>Add to Cart (${(product.price * quantity).toFixed(2)})</span>
                    </>
                  )}
                </button>

                {/* Wishlist Button */}
                <button
                  onClick={() => onToggleWishlist(product)}
                  className={`p-3.5 rounded-lg border transition-colors ${
                    isWishlisted ? 'border-red-200 bg-red-50 text-red-600' : 'border-slate-300 text-slate-700 hover:bg-slate-50'
                  }`}
                  title="Wishlist"
                >
                  <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-red-500' : ''}`} />
                </button>
              </div>

              {/* Trust Badges Bar */}
              <div className="grid grid-cols-3 gap-2 pt-4 border-t border-slate-100 text-[11px] text-slate-500 font-medium">
                <div className="flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-[#0275d8]" />
                  <span>Free Express Shipping</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#0275d8]" />
                  <span>2 Year Warranty</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <RotateCcw className="w-4 h-4 text-[#0275d8]" />
                  <span>30 Days Free Return</span>
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* Middle Tabs: Description, Specs, Reviews */}
        <div className="bg-white rounded-3xl p-6 lg:p-10 border border-slate-200/80 shadow-md mb-12">
          
          <div className="flex border-b border-slate-200 gap-8 mb-8">
            <button
              onClick={() => setActiveTab('desc')}
              className={`pb-4 text-sm font-bold transition-all border-b-2 ${
                activeTab === 'desc' ? 'border-[#0275d8] text-[#0275d8]' : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              Description
            </button>
            <button
              onClick={() => setActiveTab('specs')}
              className={`pb-4 text-sm font-bold transition-all border-b-2 ${
                activeTab === 'specs' ? 'border-[#0275d8] text-[#0275d8]' : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              Specifications & Details
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`pb-4 text-sm font-bold transition-all border-b-2 ${
                activeTab === 'reviews' ? 'border-[#0275d8] text-[#0275d8]' : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              Customer Reviews ({MOCK_REVIEWS.length})
            </button>
          </div>

          {/* Tab 1: Description */}
          {activeTab === 'desc' && (
            <div className="space-y-4 text-slate-700 text-sm leading-relaxed max-w-3xl">
              <p>{product.description}</p>
              <p>
                Engineered with high standards of durability and luxury finish, this product undergoes strict quality controls to guarantee long-lasting style and performance.
              </p>
            </div>
          )}

          {/* Tab 2: Specs */}
          {activeTab === 'specs' && (
            <div className="max-w-2xl">
              <ul className="divide-y divide-slate-100 text-xs">
                {product.details.map((detail, idx) => (
                  <li key={idx} className="py-2.5 flex items-center gap-3 text-slate-700">
                    <span className="w-2 h-2 rounded-full bg-[#0275d8]" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Tab 3: Customer Reviews */}
          {activeTab === 'reviews' && (
            <div className="space-y-6 max-w-2xl">
              {MOCK_REVIEWS.map((rev) => (
                <div key={rev.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img src={rev.avatar} alt={rev.author} className="w-8 h-8 rounded-full object-cover" />
                      <div>
                        <h4 className="font-bold text-xs text-slate-900">{rev.author}</h4>
                        <span className="text-[10px] text-slate-400">{rev.date}</span>
                      </div>
                    </div>
                    <div className="flex text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-3.5 h-3.5 ${i < rev.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}`} />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{rev.comment}</p>
                </div>
              ))}
            </div>
          )}

        </div>

        {/* Related Products Carousel / Grid */}
        <div className="space-y-6">
          <h3 className="text-2xl font-extrabold text-slate-900 font-serif">
            You May Also Like
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {relatedProducts.slice(0, 4).map((rel) => (
              <div
                key={rel.id}
                onClick={() => onSelectProduct(rel)}
                className="group cursor-pointer bg-white rounded-xl p-4 border border-slate-200 hover:shadow-xl transition-all"
              >
                <div className="aspect-square w-full rounded-lg overflow-hidden bg-slate-100 mb-3">
                  <img src={rel.image} alt={rel.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                </div>
                <span className="text-[10px] font-semibold text-[#0275d8]">{rel.category}</span>
                <h4 className="text-xs font-bold text-slate-900 line-clamp-1">{rel.name}</h4>
                <p className="text-xs font-extrabold text-slate-900 mt-1">${rel.price.toFixed(2)}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
