import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  User, 
  Search, 
  Heart, 
  ShoppingBag, 
  ChevronDown, 
  Menu, 
  X,
  Sparkles
} from 'lucide-react';
import type { PageView } from '../../types';

interface HeaderProps {
  activePage: PageView;
  setActivePage: (page: PageView) => void;
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onSelectCategory: (cat: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activePage,
  setActivePage,
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  searchQuery,
  setSearchQuery,
  onSelectCategory
}) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setActivePage('shop');
      setIsSearchOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm border-b border-slate-100">
      {/* 1. Top Blue Bar */}
      <div className="bg-[#0275d8] text-white text-xs py-2 px-4">
        <div className="container flex flex-col md:flex-row justify-between items-center gap-2">
          {/* Left contact info */}
          <div className="flex items-center space-x-6">
            <a href="mailto:support@pressmart.com" className="flex items-center gap-1.5 hover:text-sky-100 transition-colors">
              <Mail className="w-3.5 h-3.5" />
              <span>support@pressmart.com</span>
            </a>
            <a href="tel:+054567890" className="flex items-center gap-1.5 hover:text-sky-100 transition-colors">
              <Phone className="w-3.5 h-3.5" />
              <span>+(05) 4567 890</span>
            </a>
          </div>

          {/* Right settings & welcome */}
          <div className="flex items-center space-x-6">
            <span className="hidden sm:inline font-medium opacity-90">Welcome to Our Store!</span>
            <div className="flex items-center space-x-4 border-l border-sky-400/40 pl-4">
              <button className="flex items-center gap-1 hover:text-sky-100 transition-colors">
                <span>English</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              <button className="flex items-center gap-1 hover:text-sky-100 transition-colors">
                <span>$ Dollar (US)</span>
                <ChevronDown className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Main Navigation Bar */}
      <div className="py-4 bg-white">
        <div className="container flex items-center justify-between">
          
          {/* Mobile menu toggle button */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-slate-700 hover:text-sky-600 focus:outline-none"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Brand Logo */}
          <div 
            onClick={() => setActivePage('home')}
            className="cursor-pointer flex items-center gap-1 group"
          >
            <span className="font-extrabold text-2xl md:text-3xl tracking-tight text-slate-900 font-serif">
              PressMart<span className="text-[#0275d8]">.</span>
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8 font-medium text-sm text-slate-700">
            <button
              onClick={() => setActivePage('home')}
              className={`hover:text-[#0275d8] transition-colors py-1 relative ${
                activePage === 'home' ? 'text-[#0275d8] font-bold' : ''
              }`}
            >
              Home
              {activePage === 'home' && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#0275d8] rounded-full" />
              )}
            </button>

            <button
              onClick={() => {
                onSelectCategory('All');
                setActivePage('shop');
              }}
              className={`hover:text-[#0275d8] transition-colors py-1 relative ${
                activePage === 'shop' ? 'text-[#0275d8] font-bold' : ''
              }`}
            >
              Shop
              {activePage === 'shop' && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#0275d8] rounded-full" />
              )}
            </button>

            <div className="relative group cursor-pointer py-1">
              <span className="hover:text-[#0275d8] transition-colors flex items-center gap-1">
                Pages <ChevronDown className="w-3.5 h-3.5" />
              </span>
              <div className="absolute top-full left-0 hidden group-hover:block bg-white shadow-xl rounded-lg py-2 min-w-[160px] border border-slate-100 z-50">
                <button
                  onClick={() => setActivePage('about')}
                  className="w-full text-left px-4 py-2 hover:bg-slate-50 text-sm text-slate-700 hover:text-[#0275d8]"
                >
                  About Us
                </button>
                <button
                  onClick={() => setActivePage('blog')}
                  className="w-full text-left px-4 py-2 hover:bg-slate-50 text-sm text-slate-700 hover:text-[#0275d8]"
                >
                  Fashion Blog
                </button>
              </div>
            </div>

            <button
              onClick={() => setActivePage('blog')}
              className={`hover:text-[#0275d8] transition-colors py-1 relative ${
                activePage === 'blog' ? 'text-[#0275d8] font-bold' : ''
              }`}
            >
              Blog
            </button>

            <button
              onClick={() => {
                onSelectCategory('Accessories');
                setActivePage('shop');
              }}
              className="hover:text-[#0275d8] transition-colors py-1"
            >
              Elements
            </button>

            <button
              onClick={() => setActivePage('shop')}
              className="text-[#0275d8] font-semibold hover:opacity-85 transition-opacity py-1 flex items-center gap-1"
            >
              <Sparkles className="w-3.5 h-3.5 fill-sky-500" />
              <span>Buy Now</span>
            </button>
          </nav>

          {/* Header Action Icons */}
          <div className="flex items-center space-x-5 text-slate-700">
            {/* User Account */}
            <button 
              onClick={() => setActivePage('about')}
              className="p-1.5 hover:text-[#0275d8] transition-colors"
              title="Account"
            >
              <User className="w-5 h-5" />
            </button>

            {/* Search Trigger */}
            <button 
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="p-1.5 hover:text-[#0275d8] transition-colors"
              title="Search"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Wishlist Icon */}
            <button 
              onClick={onOpenWishlist}
              className="p-1.5 hover:text-[#0275d8] transition-colors relative"
              title="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Shopping Cart Icon */}
            <button 
              onClick={onOpenCart}
              className="p-1.5 hover:text-[#0275d8] transition-colors relative"
              title="Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#0275d8] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

        </div>
      </div>

      {/* 3. Search Bar Overlay */}
      {isSearchOpen && (
        <div className="bg-slate-50 border-t border-b border-slate-200 py-3 px-4 animate-fade-in">
          <div className="container">
            <form onSubmit={handleSearchSubmit} className="flex items-center max-w-2xl mx-auto gap-2">
              <div className="relative flex-1">
                <input
                  type="text"
                  placeholder="Search products, brands, jackets, backpacks..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-white rounded-lg border border-slate-300 focus:outline-none focus:border-[#0275d8] text-sm text-slate-800 shadow-sm"
                  autoFocus
                />
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              </div>
              <button 
                type="submit"
                className="bg-[#0275d8] text-white px-5 py-2.5 rounded-lg font-medium text-sm hover:bg-sky-700 transition-colors shadow-sm"
              >
                Search
              </button>
              <button
                type="button"
                onClick={() => setIsSearchOpen(false)}
                className="p-2 text-slate-500 hover:text-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 4. Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-200 py-4 px-6 space-y-4">
          <button
            onClick={() => {
              setActivePage('home');
              setIsMobileMenuOpen(false);
            }}
            className="block w-full text-left font-semibold text-slate-800 py-2 border-b border-slate-100"
          >
            Home
          </button>
          <button
            onClick={() => {
              setActivePage('shop');
              setIsMobileMenuOpen(false);
            }}
            className="block w-full text-left font-semibold text-slate-800 py-2 border-b border-slate-100"
          >
            Shop All Products
          </button>
          <button
            onClick={() => {
              setActivePage('blog');
              setIsMobileMenuOpen(false);
            }}
            className="block w-full text-left font-semibold text-slate-800 py-2 border-b border-slate-100"
          >
            Fashion Blog
          </button>
          <button
            onClick={() => {
              setActivePage('about');
              setIsMobileMenuOpen(false);
            }}
            className="block w-full text-left font-semibold text-slate-800 py-2"
          >
            About Us & Contact
          </button>
        </div>
      )}
    </header>
  );
};
