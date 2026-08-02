import React from 'react';
import { ChevronRight } from 'lucide-react';
import type { PageView } from '../../types';

interface PromoGridProps {
  setActivePage: (page: PageView) => void;
  onSelectCategory: (cat: string) => void;
}

export const PromoGrid: React.FC<PromoGridProps> = ({ setActivePage, onSelectCategory }) => {
  const handleClickCategory = (category: string) => {
    onSelectCategory(category);
    setActivePage('shop');
  };

  return (
    <section className="py-12 bg-white">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* 1. Women's Style (Left Large Banner - 6 cols) */}
          <div className="lg:col-span-6 relative rounded-2xl overflow-hidden bg-[#eef2f5] p-8 md:p-10 min-h-[360px] flex flex-col justify-between group">
            <div className="z-10 max-w-xs space-y-3">
              <span className="text-xs font-bold text-[#0275d8] uppercase tracking-wider">New Arrivals</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight">
                Women's Style
              </h2>
              <p className="text-sm font-semibold text-slate-600">Up to 70% Off</p>
              
              <div className="pt-2">
                <button
                  onClick={() => handleClickCategory('Dresses & Tops')}
                  className="bg-slate-900 text-white font-bold text-xs uppercase tracking-wider px-6 py-2.5 rounded-none hover:bg-[#0275d8] transition-colors inline-block border border-slate-900 shadow-sm"
                >
                  SHOP NOW
                </button>
              </div>
            </div>

            <img
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80"
              alt="Women Style"
              className="absolute right-0 bottom-0 w-[52%] h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* Right Column Grid (6 cols) */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            
            {/* Top Row: Handbag & Watch (2 cols) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Handbag Card */}
              <div className="relative rounded-2xl overflow-hidden bg-[#ded8ce] p-6 min-h-[175px] flex flex-col justify-between group">
                <div className="absolute top-3 left-3 bg-[#0275d8] text-white text-[10px] font-bold px-2 py-0.5 rounded">
                  25% OFF
                </div>
                <div className="z-10 mt-6 space-y-1">
                  <h3 className="text-2xl font-extrabold text-slate-900">Handbag</h3>
                  <button
                    onClick={() => handleClickCategory('Handbags & Bags')}
                    className="text-slate-800 font-bold text-xs hover:text-[#0275d8] flex items-center gap-1 group-hover:underline pt-2"
                  >
                    <span>Shop Now</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                <img
                  src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=400&q=80"
                  alt="Handbag"
                  className="absolute right-0 bottom-0 w-1/2 h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Watch Card */}
              <div className="relative rounded-2xl overflow-hidden bg-[#e3dedb] p-6 min-h-[175px] flex flex-col justify-between group">
                <div className="absolute top-3 left-3 bg-[#0275d8] text-white text-[10px] font-bold px-2 py-0.5 rounded">
                  45% OFF
                </div>
                <div className="z-10 mt-6 space-y-1">
                  <h3 className="text-2xl font-extrabold text-slate-900">Watch</h3>
                  <button
                    onClick={() => handleClickCategory('Watches')}
                    className="text-slate-800 font-bold text-xs hover:text-[#0275d8] flex items-center gap-1 group-hover:underline pt-2"
                  >
                    <span>Shop Now</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                <img
                  src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80"
                  alt="Watch"
                  className="absolute right-0 bottom-0 w-1/2 h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
              </div>

            </div>

            {/* Bottom Row: Backpack Banner */}
            <div className="relative rounded-2xl overflow-hidden bg-[#c7baa6] p-6 md:p-8 min-h-[175px] flex flex-col justify-center group">
              <div className="z-10 space-y-2 max-w-xs">
                <span className="text-xs font-semibold text-slate-800">Accessories</span>
                <h3 className="text-3xl font-black text-slate-900">Backpack</h3>
                <p className="text-xs font-bold text-slate-700">Min. 40-80% Off</p>
                <button
                  onClick={() => handleClickCategory('Backpacks')}
                  className="text-slate-900 font-bold text-xs hover:text-[#0275d8] flex items-center gap-1 group-hover:underline pt-2"
                >
                  <span>Shop Now</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <img
                src="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=500&q=80"
                alt="Backpack"
                className="absolute right-0 bottom-0 w-1/2 h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
