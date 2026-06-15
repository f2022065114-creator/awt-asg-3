import React from 'react';
import { Play, Info } from 'lucide-react';

const HeroBanner = ({ movie }) => {
  if (!movie) return null;

  return (
    <div className="relative w-full h-[80vh] flex items-center justify-start">
      {/* Background Image with Gradient Overlays */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
        <img 
          src={movie.backdrop} 
          alt={movie.title} 
          className="w-full h-full object-cover scale-105"
        />
        {/* Gradient for text readability and blending into the rows */}
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/60 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 px-6 md:px-12 max-w-2xl mt-20">
        <h1 className="text-5xl md:text-7xl font-bold text-white drop-shadow-2xl mb-4">
          {movie.title}
        </h1>
        <div className="flex items-center gap-4 text-sm font-medium text-zinc-300 mb-6">
          <span className="text-green-500 font-semibold">{movie.rating} Rating</span>
          <span>{movie.year}</span>
          <span className="border border-zinc-500 px-2 rounded-sm text-xs">{movie.category}</span>
        </div>
        <p className="text-lg text-zinc-200 mb-8 line-clamp-3 leading-relaxed shadow-black drop-shadow-md">
          {movie.description}
        </p>
        
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 bg-white text-black px-6 py-3 rounded-md font-bold hover:bg-zinc-300 transition shadow-lg">
            <Play className="w-5 h-5 fill-black" /> Play
          </button>
          <button className="flex items-center gap-2 bg-zinc-600/70 text-white px-6 py-3 rounded-md font-bold hover:bg-zinc-600 transition backdrop-blur-md">
            <Info className="w-5 h-5" /> More Info
          </button>
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;