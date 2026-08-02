import React, { useState } from 'react';
import type { PageView } from '../../types';

interface HeroBannerProps {
  setActivePage: (page: PageView) => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ setActivePage }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      scriptText: 'Season Sale',
      title: "MEN'S FASHION",
      discount: 'Min. 35–70% Off',
      image: 'https://i.pinimg.com/736x/3c/9a/33/3c9a33606ea73cc1e60475c559e7239f.jpg',
    },
    {
      id: 2,
      scriptText: 'New Collection',
      title: "WOMEN'S ELEGANCE",
      discount: 'Up to 50% Off New Arrivals',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=80',
    },
    {
      id: 3,
      scriptText: 'Exclusive Trend',
      title: "SUMMER LOOKBOOK",
      discount: 'Flat 40% Off Select Outfits',
      image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=1000&q=80',
    }
  ];

  const slide = slides[currentSlide];

  return (
    <section className="relative bg-white border-b border-slate-100 min-h-[460px] lg:min-h-[500px] flex items-center overflow-hidden">
      <div className="container py-8 lg:py-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6">
          
          {/* Left Hero Content - Matches User Reference Image */}
          <div className="lg:col-span-6 space-y-4 text-center lg:text-left z-10 pl-0 lg:pl-6">
            <span className="font-script text-[#0076de] text-4xl md:text-5xl block font-normal tracking-wide">
              {slide.scriptText}
            </span>

            <h1 className="text-4xl md:text-5xl font-black text-[#111111] tracking-tight uppercase leading-none font-sans">
              {slide.title}
            </h1>

            <p className="text-base md:text-lg font-normal text-[#333333]">
              {slide.discount}
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-3">
              <button
                onClick={() => setActivePage('shop')}
                className="bg-[#0076de] hover:bg-sky-700 text-white font-bold text-[11px] uppercase tracking-wider px-7 py-3 rounded-none transition-colors"
              >
                SHOP NOW
              </button>
              <button
                onClick={() => setActivePage('blog')}
                className="bg-transparent border border-[#0076de] text-[#0076de] hover:bg-[#0076de] hover:text-white font-bold text-[11px] uppercase tracking-wider px-7 py-3 rounded-none transition-colors"
              >
                READ MORE
              </button>
            </div>
          </div>

          {/* Right Hero Image - Seamless Cutout without Box/Shadow */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end items-center">
            <div className="relative w-full max-w-md h-[380px] md:h-[480px] flex justify-center items-center">
              <img
                src={slide.image}
                alt="Fashion Model"
                className="w-full h-full object-contain mix-blend-multiply transition-transform duration-500 hover:scale-105"
              />
            </div>
          </div>

        </div>

        {/* Carousel Dots */}
        <div className="flex justify-center items-center gap-2 pt-6 pb-4">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`w-2.5 h-2.5 rounded-full transition-all ${
                currentSlide === idx ? 'bg-[#0076de] ring-4 ring-[#0076de]/25' : 'bg-slate-300 hover:bg-slate-400'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
};
