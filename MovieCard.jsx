import React from 'react';
import { Play, Plus } from 'lucide-react';

const MovieCard = ({ movie }) => {
  return (
    <div className="relative group w-48 md:w-64 shrink-0 transition-transform duration-300 cursor-pointer rounded-lg overflow-hidden">
      {/* Thumbnail */}
      <img 
        src={movie.thumbnail} 
        alt={movie.title} 
        className="w-full h-auto object-cover rounded-lg transform transition-transform duration-500 group-hover:scale-110"
      />
      
      {/* Hover Overlay */}
      <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
        <h3 className="text-white font-bold text-sm md:text-base mb-1 truncate">{movie.title}</h3>
        <div className="flex items-center justify-between mb-2">
          <span className="text-green-500 text-xs font-bold">{movie.rating}</span>
          <span className="text-zinc-400 text-xs">{movie.year}</span>
        </div>
        
        {/* Action Buttons */}
        <div className="flex gap-2">
          <button className="bg-white rounded-full p-1.5 hover:bg-zinc-300 transition">
            <Play className="w-4 h-4 fill-black text-black" />
          </button>
          <button className="border border-zinc-500 rounded-full p-1.5 hover:border-white transition">
            <Plus className="w-4 h-4 text-white" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;