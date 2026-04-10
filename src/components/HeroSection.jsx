import React from 'react';
import { ArrowRight } from 'lucide-react';

const HeroSection = () => {
  return (
    <div className="relative bg-gradient-to-br from-indigo-900 via-purple-900 to-gray-900 text-white overflow-hidden rounded-3xl mx-4 sm:mx-6 lg:mx-8 mt-6 shadow-2xl">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=2000&q=80')] mix-blend-overlay opacity-20 object-cover" />
      </div>
      <div className="relative max-w-7xl mx-auto px-6 py-24 sm:py-32 flex flex-col items-center text-center">
        <span className="px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-sm font-medium mb-8 text-indigo-200">
          New Arrivals 🔥
        </span>
        <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-indigo-200">
          Gear Up With The <br className="hidden md:block" /> Best Tech Today.
        </h1>
        <p className="text-lg sm:text-xl text-indigo-100/80 max-w-2xl mb-10 font-medium">
          Community-verified premium electronics. We approve the best items so you can shop with confidence. Next-gen performance starts here.
        </p>
        <button 
          onClick={() => document.getElementById('products-grid')?.scrollIntoView({ behavior: 'smooth' })}
          className="group bg-white text-indigo-900 hover:bg-transparent hover:text-white hover:border-white border-2 border-transparent font-bold py-4 px-8 rounded-full shadow-[0_0_40px_rgba(255,255,255,0.3)] transition-all duration-300 flex items-center gap-3"
        >
          Explore Collection
          <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};

export default HeroSection;
