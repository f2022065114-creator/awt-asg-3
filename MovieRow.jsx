import React from 'react';
import MovieCard from './MovieCard';

const MovieRow = ({ title, movies }) => {
  if (!movies || movies.length === 0) return null;

  return (
    <div className="px-6 md:px-12 py-6">
      <h2 className="text-white text-xl md:text-2xl font-bold mb-4 tracking-wide">
        {title}
      </h2>
      {/* Hide scrollbar but allow horizontal scrolling */}
      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x">
        {movies.map((movie) => (
          <div key={movie.id} className="snap-start">
            <MovieCard movie={movie} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default MovieRow;