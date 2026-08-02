import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';
import type { PageView } from '../../types';

interface FooterProps {
  setActivePage: (page: PageView) => void;
  onSelectCategory: (cat: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActivePage, onSelectCategory }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-300 pt-14 pb-8 border-t border-slate-800">
      <div className="container">
        
        {/* Newsletter Subscription Banner */}
        <div className="bg-gradient-to-r from-sky-600 to-[#0275d8] rounded-2xl p-8 mb-16 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h3 className="text-2xl font-bold font-serif tracking-tight">Join PressMart Insider Club</h3>
            <p className="text-sky-100 text-sm">
              Subscribe to get special discounts, free shipping updates, and exclusive access to new fashion arrivals.
            </p>
          </div>
          
          <form onSubmit={handleSubscribe} className="w-full md:w-auto flex items-center gap-2">
            {subscribed ? (
              <div className="bg-white/20 backdrop-blur-md px-6 py-3 rounded-lg text-white font-medium flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-300" />
                <span>Thank you for subscribing! Check your inbox for 20% OFF coupon code.</span>
              </div>
            ) : (
              <div className="flex w-full md:w-80 gap-2 bg-white/10 p-1.5 rounded-xl backdrop-blur-sm border border-white/20">
                <input
                  type="email"
                  placeholder="Enter your email address..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-transparent px-4 py-2 w-full text-white placeholder-sky-200 text-sm focus:outline-none"
                  required
                />
                <button
                  type="submit"
                  className="bg-white text-[#0275d8] px-5 py-2.5 rounded-lg font-bold text-sm hover:bg-sky-50 transition-colors flex items-center gap-1.5 shadow-md shrink-0"
                >
                  <Send className="w-4 h-4" />
                  <span>Join</span>
                </button>
              </div>
            )}
          </form>
        </div>

        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800 text-sm">
          
          {/* Column 1: Brand Info */}
          <div className="space-y-4">
            <h2 className="text-2xl font-extrabold text-white font-serif tracking-tight">
              PressMart<span className="text-sky-500">.</span>
            </h2>
            <p className="text-slate-400 leading-relaxed text-xs">
              PressMart is your premium lifestyle & fashion destination bringing high quality apparel, footwear, leather goods, and accessories designed for modern comfort.
            </p>
            <div className="space-y-2 pt-2 text-xs">
              <div className="flex items-center gap-2.5 text-slate-400">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0" />
                <span>123 Fashion Street, New York, NY 10001</span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-400">
                <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                <span>+(05) 4567 890</span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-400">
                <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                <span>support@pressmart.com</span>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-base mb-4 border-l-2 border-sky-500 pl-3">Quick Links</h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <button onClick={() => setActivePage('home')} className="hover:text-sky-400 transition-colors">
                  Home Page
                </button>
              </li>
              <li>
                <button onClick={() => setActivePage('shop')} className="hover:text-sky-400 transition-colors">
                  Browse Shop Catalog
                </button>
              </li>
              <li>
                <button onClick={() => setActivePage('about')} className="hover:text-sky-400 transition-colors">
                  About Our Brand
                </button>
              </li>
              <li>
                <button onClick={() => setActivePage('blog')} className="hover:text-sky-400 transition-colors">
                  Latest Fashion Trends Blog
                </button>
              </li>
              <li>
                <button onClick={() => setActivePage('checkout')} className="hover:text-sky-400 transition-colors">
                  Cart & Track Order
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Top Categories */}
          <div>
            <h4 className="text-white font-semibold text-base mb-4 border-l-2 border-sky-500 pl-3">Popular Categories</h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              {['Backpacks', 'Jackets', 'Casual Shoes', 'Dresses & Tops', 'Watches', 'Handbags & Bags'].map((cat) => (
                <li key={cat}>
                  <button 
                    onClick={() => {
                      onSelectCategory(cat);
                      setActivePage('shop');
                    }}
                    className="hover:text-sky-400 transition-colors"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Customer Support & Guarantee */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold text-base mb-4 border-l-2 border-sky-500 pl-3">Satisfaction Guaranteed</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              We stand behind every item we sell. Enjoy hassle-free 30-day returns and dedicated customer support.
            </p>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© 2026 PressMart Modern Fashion Store. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-slate-300">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300">Terms of Service</a>
            <a href="#" className="hover:text-slate-300">Shipping Info</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
