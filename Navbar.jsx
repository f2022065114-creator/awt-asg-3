import React, { useState, useEffect } from 'react';
import { Search, Bell, User } from 'lucide-react';

const Navbar = ({ onSearch }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  // Effect to handle scroll styling
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ease-in-out ${
      isScrolled ? 'bg-zinc-950 shadow-lg' : 'bg-gradient-to-b from-black/80 to-transparent'
    }`}>
      <div className="flex items-center justify-between px-6 py-4 md:px-12">
        {/* Logo & Links */}
        <div className="flex items-center gap-8">
          <h1 className="text-3xl font-black text-rose-600 tracking-tighter">STREAM<span className="text-white">X</span></h1>
          <ul className="hidden md:flex gap-5 text-sm font-medium text-zinc-300">
            <li className="hover:text-white cursor-pointer transition">Home</li>
            <li className="hover:text-white cursor-pointer transition">Series</li>
            <li className="hover:text-white cursor-pointer transition">Movies</li>
            <li className="hover:text-white cursor-pointer transition">New & Popular</li>
          </ul>
        </div>

        {/* Right Actions: Search */}
        <div className="flex items-center gap-6">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input 
              type="text" 
              placeholder="Titles, people, genres..." 
              onChange={(e) => onSearch(e.target.value)}
              className="bg-black/40 border border-zinc-700 text-sm text-white rounded-full pl-10 pr-4 py-2 focus:outline-none focus:border-rose-600 transition-all w-0 group-hover:w-64 focus:w-64 placeholder:text-zinc-500"
            />
          </div>
          <Bell className="w-5 h-5 text-zinc-300 cursor-pointer hover:text-white transition" />
          <User className="w-5 h-5 text-zinc-300 cursor-pointer hover:text-white transition" />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;