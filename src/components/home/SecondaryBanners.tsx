import React from 'react';
import { ChevronRight } from 'lucide-react';
import type { PageView } from '../../types';

interface SecondaryBannersProps {
  setActivePage: (page: PageView) => void;
  onSelectCategory: (cat: string) => void;
}

export const SecondaryBanners: React.FC<SecondaryBannersProps> = ({ setActivePage, onSelectCategory }) => {
  return (
    <section className="py-8 bg-white">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* 1. Men's Fashion Weekend Sale Banner */}
          <div className="relative rounded-2xl overflow-hidden bg-[#e5e7eb] p-8 md:p-10 min-h-[220px] flex items-center justify-between group">
            <div className="z-10 space-y-2 max-w-xs">
              <span className="text-xs font-semibold text-slate-600 tracking-wider">Weekend Sale</span>
              <h3 className="text-3xl font-extrabold text-slate-900 leading-tight">
                Men's Fashion
              </h3>
              <p className="text-sm font-bold text-[#0275d8]">
                Flat <span className="text-xl">70% Off</span>
              </p>

              <button
                onClick={() => {
                  onSelectCategory('Jackets');
                  setActivePage('shop');
                }}
                className="pt-2 text-slate-900 font-bold text-xs flex items-center gap-1 group-hover:text-[#0275d8] transition-colors"
              >
                <span>Shop Now</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <img
              src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80"
              alt="Men's Fashion Sale"
              className="absolute right-0 bottom-0 w-1/2 h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* 2. Women's Wear Fashion Style Banner */}
          <div className="relative rounded-2xl overflow-hidden bg-[#eae3dc] p-8 md:p-10 min-h-[220px] flex items-center justify-between group">
            <div className="z-10 space-y-2 max-w-xs">
              <span className="text-xs font-semibold text-slate-600 tracking-wider">Fashion Style</span>
              <h3 className="text-3xl font-extrabold text-slate-900 leading-tight">
                Women's Wear
              </h3>
              <p className="text-sm font-bold text-[#0275d8]">
                Min. <span className="text-xl">35–70% Off</span>
              </p>

              <button
                onClick={() => {
                  onSelectCategory('Dresses & Tops');
                  setActivePage('shop');
                }}
                className="pt-2 text-slate-900 font-bold text-xs flex items-center gap-1 group-hover:text-[#0275d8] transition-colors"
              >
                <span>Shop Now</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80"
              alt="Women's Wear Sale"
              className="absolute right-0 bottom-0 w-1/2 h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
            />
          </div>

        </div>
      </div>
    </section>
  );
};
