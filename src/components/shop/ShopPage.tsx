import React, { useState, useMemo } from 'react';
import type { Product, ProductCategory } from '../../types';
import { 
  Grid, 
  List, 
  Star, 
  Eye, 
  Heart, 
  ShoppingBag, 
  Check, 
  X,
  SlidersHorizontal,
  ChevronRight
} from 'lucide-react';

interface ShopPageProps {
  products: Product[];
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  searchQuery: string;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  onQuickView: (product: Product) => void;
  wishlistIds: string[];
}

export const ShopPage: React.FC<ShopPageProps> = ({
  products,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSelectProduct,
  onAddToCart,
  onToggleWishlist,
  onQuickView,
  wishlistIds
}) => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [maxPriceFilter, setMaxPriceFilter] = useState<number>(2000);
  const [ratingFilter, setRatingFilter] = useState<number>(0);
  const [sortBy, setSortBy] = useState<string>('featured');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});

  const categories: ProductCategory[] = [
    'All',
    'Backpacks',
    'Jackets',
    'Casual Shoes',
    'Dresses & Tops',
    'Handbags & Bags',
    'Watches',
    'T-Shirts',
    'Belts',
    'Accessories'
  ];

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        // Category filter
        if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
        // Search query filter
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchesName = p.name.toLowerCase().includes(q);
          const matchesCategory = p.category.toLowerCase().includes(q);
          const matchesTags = p.tags.some(t => t.toLowerCase().includes(q));
          if (!matchesName && !matchesCategory && !matchesTags) return false;
        }
        // Price filter
        if (p.price > maxPriceFilter) return false;
        // Rating filter
        if (ratingFilter > 0 && p.rating < ratingFilter) return false;

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'newest') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
        return 0; // featured / default
      });
  }, [products, selectedCategory, searchQuery, maxPriceFilter, ratingFilter, sortBy]);

  const handleAddToCartClick = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    onAddToCart(product);
    setAddedIds((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [product.id]: false }));
    }, 1500);
  };

  const handleResetFilters = () => {
    onSelectCategory('All');
    setMaxPriceFilter(2000);
    setRatingFilter(0);
    setSortBy('featured');
  };

  return (
    <div className="bg-slate-50 py-8 min-h-screen">
      <div className="container">
        
        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-6">
          <span className="cursor-pointer hover:text-[#0275d8]" onClick={() => onSelectCategory('All')}>Home</span>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="cursor-pointer hover:text-[#0275d8]" onClick={() => onSelectCategory('All')}>Shop</span>
          {selectedCategory !== 'All' && (
            <>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="font-bold text-slate-900">{selectedCategory}</span>
            </>
          )}
        </div>

        {/* Page Banner Title */}
        <div className="bg-gradient-to-r from-slate-900 to-sky-950 text-white rounded-2xl p-8 mb-8 shadow-md">
          <h1 className="text-3xl md:text-4xl font-extrabold font-serif tracking-tight">
            {selectedCategory === 'All' ? 'PressMart Shop Catalog' : selectedCategory}
          </h1>
          <p className="text-slate-300 text-xs md:text-sm mt-2 max-w-xl">
            Explore our curated selection of luxury apparel, premium backpacks, timepieces, leather goods, and accessories.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Mobile Filter Toggle Button */}
          <div className="lg:hidden flex justify-between items-center bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <button
              onClick={() => setIsMobileFilterOpen(true)}
              className="flex items-center gap-2 font-bold text-sm text-slate-800"
            >
              <SlidersHorizontal className="w-4 h-4 text-[#0275d8]" />
              <span>Filters & Categories</span>
            </button>
            <span className="text-xs text-slate-500">{filteredProducts.length} Products</span>
          </div>

          {/* Sidebar Filter Panel */}
          <aside className={`lg:col-span-3 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-8 ${
            isMobileFilterOpen ? 'fixed inset-0 z-50 overflow-y-auto m-0 rounded-none' : 'hidden lg:block'
          }`}>
            {isMobileFilterOpen && (
              <div className="flex justify-between items-center border-b pb-4 mb-4 lg:hidden">
                <h3 className="font-bold text-lg text-slate-900">Filters</h3>
                <button onClick={() => setIsMobileFilterOpen(false)} className="p-2 text-slate-500">
                  <X className="w-6 h-6" />
                </button>
              </div>
            )}

            {/* Category Filter */}
            <div className="space-y-3">
              <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider border-b border-slate-100 pb-2">
                Categories
              </h3>
              <ul className="space-y-1.5 text-xs">
                {categories.map((cat) => (
                  <li key={cat}>
                    <button
                      onClick={() => {
                        onSelectCategory(cat);
                        setIsMobileFilterOpen(false);
                      }}
                      className={`w-full text-left py-1.5 px-3 rounded-lg transition-colors flex justify-between items-center ${
                        selectedCategory === cat
                          ? 'bg-sky-50 text-[#0275d8] font-bold'
                          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                      }`}
                    >
                      <span>{cat}</span>
                      {selectedCategory === cat && <Check className="w-3.5 h-3.5" />}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Price Filter */}
            <div className="space-y-3">
              <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider border-b border-slate-100 pb-2">
                Max Price: ${maxPriceFilter}
              </h3>
              <input
                type="range"
                min="15"
                max="2000"
                step="25"
                value={maxPriceFilter}
                onChange={(e) => setMaxPriceFilter(Number(e.target.value))}
                className="w-full accent-[#0275d8] cursor-pointer"
              />
              <div className="flex justify-between text-xs text-slate-500 font-medium">
                <span>$15</span>
                <span>$2,000</span>
              </div>
            </div>

            {/* Rating Filter */}
            <div className="space-y-3">
              <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider border-b border-slate-100 pb-2">
                Minimum Rating
              </h3>
              <div className="space-y-2 text-xs">
                {[5, 4, 3].map((r) => (
                  <button
                    key={r}
                    onClick={() => setRatingFilter(ratingFilter === r ? 0 : r)}
                    className={`w-full text-left py-1.5 px-3 rounded-lg transition-colors flex items-center justify-between ${
                      ratingFilter === r ? 'bg-amber-50 text-amber-800 font-bold border border-amber-200' : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-1.5">
                      <div className="flex text-amber-400">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3.5 h-3.5 ${
                              i < r ? 'fill-amber-400 text-amber-400' : 'text-slate-200'
                            }`}
                          />
                        ))}
                      </div>
                      <span>& Up</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Reset Filters */}
            <button
              onClick={handleResetFilters}
              className="w-full text-center py-2.5 rounded-lg border border-slate-300 text-slate-700 font-semibold text-xs hover:bg-slate-100 transition-colors"
            >
              Reset All Filters
            </button>
          </aside>

          {/* Main Product Catalog Display */}
          <main className="lg:col-span-9 space-y-6">
            
            {/* Top Toolbar */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col sm:flex-row justify-between items-center gap-4">
              <span className="text-xs font-semibold text-slate-600">
                Showing <strong className="text-slate-900">{filteredProducts.length}</strong> of {products.length} Products
              </span>

              <div className="flex items-center gap-4">
                {/* View Switcher */}
                <div className="flex items-center border border-slate-200 rounded-lg p-0.5 bg-slate-50">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-1.5 rounded-md transition-colors ${
                      viewMode === 'grid' ? 'bg-white shadow-sm text-[#0275d8]' : 'text-slate-400 hover:text-slate-700'
                    }`}
                    title="Grid View"
                  >
                    <Grid className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-1.5 rounded-md transition-colors ${
                      viewMode === 'list' ? 'bg-white shadow-sm text-[#0275d8]' : 'text-slate-400 hover:text-slate-700'
                    }`}
                    title="List View"
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>

                {/* Sort By Dropdown */}
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-500 font-medium hidden sm:inline">Sort:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="bg-white border border-slate-200 text-slate-800 text-xs rounded-lg px-3 py-2 font-medium focus:outline-none focus:border-[#0275d8]"
                  >
                    <option value="featured">Featured First</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                    <option value="newest">Newest Arrivals</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Products Grid or List View */}
            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-2xl p-12 text-center space-y-4 border border-slate-200">
                <p className="text-slate-500 text-sm">No products found matching your search and filter criteria.</p>
                <button
                  onClick={handleResetFilters}
                  className="bg-[#0275d8] text-white px-6 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider"
                >
                  Clear Filters
                </button>
              </div>
            ) : viewMode === 'grid' ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => {
                  const isWishlisted = wishlistIds.includes(product.id);
                  const isJustAdded = addedIds[product.id];

                  return (
                    <div
                      key={product.id}
                      onClick={() => onSelectProduct(product)}
                      className="group cursor-pointer bg-white rounded-xl border border-slate-200/80 p-4 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                    >
                      <div className="relative aspect-square w-full rounded-lg overflow-hidden bg-slate-50 mb-3">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                        />
                        
                        <div className="absolute top-2 left-2 flex flex-col gap-1 z-10">
                          {product.badge && (
                            <span className="badge badge-discount">{product.badge}</span>
                          )}
                          {product.isFeatured && (
                            <span className="badge badge-featured">FEATURED</span>
                          )}
                        </div>

                        {/* Quick Overlay Action Buttons */}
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

                      <div className="space-y-1.5 text-left">
                        <p className="text-[11px] font-medium text-slate-400">{product.category}</p>
                        <h3 className="text-sm font-bold text-slate-800 group-hover:text-[#0275d8] line-clamp-2 leading-snug">
                          {product.name}
                        </h3>

                        <div className="flex items-center gap-1">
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
                          <span className="text-[10px] text-slate-400">({product.reviewCount})</span>
                        </div>

                        <div className="flex items-center gap-2 pt-1">
                          <span className="text-sm font-extrabold text-slate-900">${product.price.toFixed(2)}</span>
                          {product.originalPrice && (
                            <span className="text-xs text-slate-400 line-through">${product.originalPrice.toFixed(2)}</span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              /* List View */
              <div className="space-y-4">
                {filteredProducts.map((product) => {
                  const isWishlisted = wishlistIds.includes(product.id);
                  const isJustAdded = addedIds[product.id];

                  return (
                    <div
                      key={product.id}
                      onClick={() => onSelectProduct(product)}
                      className="group cursor-pointer bg-white rounded-xl border border-slate-200/80 p-4 hover:shadow-lg transition-all duration-300 flex flex-col md:flex-row gap-6 items-center"
                    >
                      <div className="relative w-full md:w-48 aspect-square rounded-lg overflow-hidden bg-slate-50 shrink-0">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        {product.badge && (
                          <span className="absolute top-2 left-2 badge badge-discount">{product.badge}</span>
                        )}
                      </div>

                      <div className="flex-1 space-y-2 text-left">
                        <span className="text-xs font-semibold text-[#0275d8]">{product.category}</span>
                        <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#0275d8] transition-colors">
                          {product.name}
                        </h3>
                        <p className="text-xs text-slate-500 line-clamp-2">{product.description}</p>
                        
                        <div className="flex items-center gap-2 pt-1">
                          <span className="text-xl font-extrabold text-slate-900">${product.price.toFixed(2)}</span>
                          {product.originalPrice && (
                            <span className="text-sm text-slate-400 line-through">${product.originalPrice.toFixed(2)}</span>
                          )}
                        </div>
                      </div>

                      <div className="flex md:flex-col gap-2 shrink-0 w-full md:w-auto">
                        <button
                          onClick={(e) => handleAddToCartClick(e, product)}
                          className="flex-1 md:flex-none bg-[#0275d8] text-white px-5 py-2.5 rounded-lg font-bold text-xs uppercase tracking-wider hover:bg-sky-700 transition-colors flex items-center justify-center gap-2"
                        >
                          {isJustAdded ? <Check className="w-4 h-4" /> : <ShoppingBag className="w-4 h-4" />}
                          <span>{isJustAdded ? 'Added' : 'Add to Cart'}</span>
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleWishlist(product);
                          }}
                          className={`p-2.5 rounded-lg border flex items-center justify-center text-xs font-semibold ${
                            isWishlisted ? 'border-red-200 bg-red-50 text-red-600' : 'border-slate-300 text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-red-500' : ''}`} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

          </main>

        </div>
      </div>
    </div>
  );
};
