import { useState } from 'react';
import { MOCK_PRODUCTS } from './data/products';
import type { Product, CartItem, PageView } from './types';
import { Header } from './components/common/Header';
import { Footer } from './components/common/Footer';
import { HeroBanner } from './components/home/HeroBanner';
import { ValueProps } from './components/home/ValueProps';
import { PromoGrid } from './components/home/PromoGrid';
import { FeaturedProducts } from './components/home/FeaturedProducts';
import { SecondaryBanners } from './components/home/SecondaryBanners';
import { FeaturedCategories } from './components/home/FeaturedCategories';
import { ShopPage } from './components/shop/ShopPage';
import { ProductDetailPage } from './components/product/ProductDetailPage';
import { QuickViewModal } from './components/product/QuickViewModal';
import { CartDrawer } from './components/cart/CartDrawer';
import { CheckoutModal } from './components/checkout/CheckoutModal';
import { BlogPage } from './components/pages/BlogPage';
import { AboutPage } from './components/pages/AboutPage';

export function App() {
  const [activePage, setActivePage] = useState<PageView>('home');
  const [cartItems, setCartItems] = useState<CartItem[]>([
    { product: MOCK_PRODUCTS[0], quantity: 1, selectedColor: 'Tan', selectedSize: 'Standard (25L)' },
    { product: MOCK_PRODUCTS[1], quantity: 1, selectedColor: 'Vintage Brown', selectedSize: 'L' }
  ]);
  const [wishlistIds, setWishlistIds] = useState<string[]>(['prod-1', 'prod-6']);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Cart Handler Functions
  const handleAddToCart = (product: Product, quantity = 1, color?: string, size?: string) => {
    setCartItems((prev) => {
      const existingIdx = prev.findIndex((item) => item.product.id === product.id);
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += quantity;
        return updated;
      } else {
        return [
          ...prev,
          {
            product,
            quantity,
            selectedColor: color || product.colors[0] || '',
            selectedSize: size || product.sizes[0] || ''
          }
        ];
      }
    });
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCartItems((prev) => {
      return prev
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[];
    });
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleToggleWishlist = (product: Product) => {
    setWishlistIds((prev) =>
      prev.includes(product.id) ? prev.filter((id) => id !== product.id) : [...prev, product.id]
    );
  };

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    setActivePage('product-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 font-sans">
      
      {/* 1. Header & Navigation */}
      <Header
        activePage={activePage}
        setActivePage={(page) => {
          setActivePage(page);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        wishlistCount={wishlistIds.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => {
          setSelectedCategory('All');
          setActivePage('shop');
        }}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSelectCategory={setSelectedCategory}
      />

      {/* 2. Main Page Content View Switcher */}
      <main className="flex-1">
        {activePage === 'home' && (
          <>
            <HeroBanner setActivePage={setActivePage} />
            <ValueProps />
            <PromoGrid
              setActivePage={setActivePage}
              onSelectCategory={setSelectedCategory}
            />
            <FeaturedProducts
              products={MOCK_PRODUCTS}
              onSelectProduct={handleSelectProduct}
              onAddToCart={(p) => handleAddToCart(p, 1)}
              onToggleWishlist={handleToggleWishlist}
              onQuickView={setQuickViewProduct}
              wishlistIds={wishlistIds}
            />
            <SecondaryBanners
              setActivePage={setActivePage}
              onSelectCategory={setSelectedCategory}
            />
            <FeaturedCategories
              setActivePage={setActivePage}
              onSelectCategory={setSelectedCategory}
            />
          </>
        )}

        {activePage === 'shop' && (
          <ShopPage
            products={MOCK_PRODUCTS}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            searchQuery={searchQuery}
            onSelectProduct={handleSelectProduct}
            onAddToCart={(p) => handleAddToCart(p, 1)}
            onToggleWishlist={handleToggleWishlist}
            onQuickView={setQuickViewProduct}
            wishlistIds={wishlistIds}
          />
        )}

        {activePage === 'product-detail' && selectedProduct && (
          <ProductDetailPage
            product={selectedProduct}
            relatedProducts={MOCK_PRODUCTS.filter((p) => p.id !== selectedProduct.id)}
            onSelectProduct={handleSelectProduct}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            wishlistIds={wishlistIds}
            onBackToShop={() => setActivePage('shop')}
          />
        )}

        {activePage === 'blog' && <BlogPage />}

        {activePage === 'about' && <AboutPage />}
      </main>

      {/* 3. Footer */}
      <Footer
        setActivePage={setActivePage}
        onSelectCategory={setSelectedCategory}
      />

      {/* 4. Modals & Overlays */}
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        onToggleWishlist={handleToggleWishlist}
        wishlistIds={wishlistIds}
        onViewFullDetail={handleSelectProduct}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onProceedToCheckout={() => setIsCheckoutOpen(true)}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        onClearCart={() => setCartItems([])}
        setActivePage={setActivePage}
      />

    </div>
  );
}

export default App;
