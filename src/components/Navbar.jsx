import React from 'react';
import { Film, Heart, Info, Home } from 'lucide-react';

export function Navbar({ activeSection, setActiveSection, watchlistCount = 0 }) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-neutral-950/70 border-b border-white/10 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo Brand */}
          <div 
            onClick={() => setActiveSection('home')} 
            className="flex items-center space-x-2 cursor-pointer group"
          >
            <div className="p-2 bg-brand-red rounded-lg shadow-[0_0_15px_rgba(229,9,20,0.5)] transition-transform duration-300 group-hover:scale-110">
              <Film className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl sm:text-2xl font-bold tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-white via-neutral-200 to-brand-red">
              MOODFLIX<span className="text-brand-red font-black">AI</span>
            </span>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center space-x-1 sm:space-x-4">
            <button
              onClick={() => setActiveSection('home')}
              className={`flex items-center space-x-1 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeSection === 'home' 
                  ? 'text-white bg-white/10' 
                  : 'text-neutral-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Home className="w-4 h-4" />
              <span className="hidden sm:inline">Home</span>
            </button>

            <button
              onClick={() => setActiveSection('watchlist')}
              className={`flex items-center space-x-1 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 relative ${
                activeSection === 'watchlist' 
                  ? 'text-white bg-white/10' 
                  : 'text-neutral-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Heart className="w-4 h-4 text-brand-red fill-brand-red" />
              <span className="hidden sm:inline">Watchlist</span>
              {watchlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-brand-red text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold animate-pulse">
                  {watchlistCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveSection('about')}
              className={`flex items-center space-x-1 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeSection === 'about' 
                  ? 'text-white bg-white/10' 
                  : 'text-neutral-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Info className="w-4 h-4 text-brand-teal" />
              <span className="hidden sm:inline">About</span>
            </button>
          </div>

        </div>
      </div>
    </nav>
  );
}
export default Navbar;
