import React from 'react';
import { CATEGORIES_WITH_COUNTS } from '../../data/products';
import type { PageView } from '../../types';

interface FeaturedCategoriesProps {
  setActivePage: (page: PageView) => void;
  onSelectCategory: (cat: string) => void;
}

export const FeaturedCategories: React.FC<FeaturedCategoriesProps> = ({ setActivePage, onSelectCategory }) => {
  return (
    <section className="py-12 bg-slate-50 border-t border-slate-100">
      <div className="container">
        <div className="text-center space-y-2 mb-10">
          <h2 className="text-3xl font-extrabold text-slate-900 font-serif tracking-tight">
            Featured Categories
          </h2>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            Browse our curated collections of premium fashion, accessories, footwear, and leather craftsmanship.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
          {CATEGORIES_WITH_COUNTS.map((cat) => (
            <div
              key={cat.name}
              onClick={() => {
                onSelectCategory(cat.name);
                setActivePage('shop');
              }}
              className="group cursor-pointer bg-white rounded-xl p-4 text-center border border-slate-200/80 hover:border-[#0275d8] hover:shadow-lg transition-all duration-300 flex flex-col items-center justify-between"
            >
              <div className="w-16 h-16 rounded-full overflow-hidden mb-3 bg-slate-100 group-hover:scale-110 transition-transform duration-300 border-2 border-slate-100 group-hover:border-sky-400">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <h4 className="text-xs font-bold text-slate-800 group-hover:text-[#0275d8] line-clamp-1 transition-colors">
                {cat.name}
              </h4>
              <span className="text-[10px] text-slate-400 font-medium">
                {cat.count} Items
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
