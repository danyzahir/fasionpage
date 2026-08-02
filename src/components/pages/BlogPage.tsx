import React from 'react';
import { MOCK_BLOGS } from '../../data/products';
import { Calendar, User, ArrowRight } from 'lucide-react';

export const BlogPage: React.FC = () => {
  return (
    <div className="bg-slate-50 py-12 min-h-screen">
      <div className="container">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <span className="text-xs font-bold text-[#0275d8] uppercase tracking-wider">PressMart Magazine</span>
          <h1 className="text-4xl font-extrabold font-serif text-slate-900 tracking-tight">
            Latest Fashion Trends & Style Insights
          </h1>
          <p className="text-slate-500 text-sm">
            Read expert fashion guides, leather maintenance advice, and trend forecasts curated by our editors.
          </p>
        </div>

        {/* Featured Article Banner */}
        <div className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-md mb-12 grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 relative h-72 lg:h-auto">
            <img
              src={MOCK_BLOGS[0].image}
              alt={MOCK_BLOGS[0].title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-5 p-8 md:p-10 flex flex-col justify-between text-left space-y-4">
            <div className="space-y-3">
              <span className="bg-sky-100 text-[#0275d8] text-xs font-bold px-3 py-1 rounded-full inline-block">
                {MOCK_BLOGS[0].category}
              </span>
              <h2 className="text-2xl font-extrabold text-slate-900 font-serif leading-snug">
                {MOCK_BLOGS[0].title}
              </h2>
              <p className="text-xs text-slate-600 leading-relaxed">
                {MOCK_BLOGS[0].summary}
              </p>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-400 border-t border-slate-100 pt-4">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1.5"><User className="w-3.5 h-3.5 text-[#0275d8]" /> {MOCK_BLOGS[0].author}</span>
                <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-[#0275d8]" /> {MOCK_BLOGS[0].date}</span>
              </div>
              <button className="text-[#0275d8] font-bold hover:underline flex items-center gap-1">
                <span>Read Full</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {MOCK_BLOGS.map((blog) => (
            <div
              key={blog.id}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-lg transition-all text-left flex flex-col justify-between"
            >
              <div>
                <div className="aspect-video w-full overflow-hidden bg-slate-100">
                  <img src={blog.image} alt={blog.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6 space-y-3">
                  <span className="text-[11px] font-bold text-[#0275d8] uppercase tracking-wider">{blog.category}</span>
                  <h3 className="text-base font-bold text-slate-900 line-clamp-2 leading-snug">{blog.title}</h3>
                  <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed">{blog.summary}</p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-[#0275d8]" /> {blog.date}</span>
                <button className="text-[#0275d8] font-bold hover:underline">Read Article</button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
