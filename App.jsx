import React, { useState, useEffect } from 'react';
import { mockMovies } from './data/mockData';
import Navbar from './components/Navbar';
import HeroBanner from './components/HeroBanner';
import MovieRow from './components/MovieRow';

function App() {
  // 1. State Declarations (Essential for Viva)
  const [movies, setMovies] = useState([]);
  const [featuredMovie, setFeaturedMovie] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  // 2. useEffect: Simulating Data Fetch & Mount Logic
  useEffect(() => {
    // Simulating a network request delay of 1 second
    const fetchMovies = setTimeout(() => {
      setMovies(mockMovies);
      
      // Randomly select a featured movie for the Hero Banner
      const randomFeatured = mockMovies[Math.floor(Math.random() * mockMovies.length)];
      setFeaturedMovie(randomFeatured);
      
      setIsLoading(false);
    }, 1000);

    // Cleanup function
    return () => clearTimeout(fetchMovies);
  }, []); // Empty dependency array ensures this runs ONCE on mount

  // Helper function to extract unique categories dynamically
  const categories = [...new Set(movies.map(m => m.category))];

  // Filtering logic based on search query state
  const filteredMovies = movies.filter(movie => 
    movie.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Loading Screen rendering
  if (isLoading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-rose-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 font-sans selection:bg-rose-600 selection:text-white pb-20">
      {/* 3. Props: Passing down the state setter function to child */}
      <Navbar onSearch={setSearchQuery} />
      
      {/* Only show Hero banner if the user isn't actively searching */}
      {!searchQuery && <HeroBanner movie={featuredMovie} />}

      <div className={`relative z-20 ${!searchQuery ? '-mt-32' : 'pt-32'}`}>
        {searchQuery ? (
           /* Render Search Results dynamically */
          <MovieRow title={`Search Results for "${searchQuery}"`} movies={filteredMovies} />
        ) : (
           /* Render distinct rows for each category mapped from the dataset */
          categories.map(category => (
            <MovieRow 
              key={category} 
              title={category} 
              movies={movies.filter(m => m.category === category)} 
            />
          ))
        )}
      </div>
    </div>
  );
}

export default App;