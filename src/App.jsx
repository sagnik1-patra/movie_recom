import React, { useState, useEffect } from 'react';
import { useFaceMood } from './hooks/useFaceMood';
import { Floating3DScene } from './components/Floating3DScene';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Dashboard } from './pages/Dashboard';
import { Watchlist } from './components/Watchlist';
import { About } from './components/About';
import confetti from 'canvas-confetti';

export function App() {
  const [activeSection, setActiveSection] = useState('home'); // home, watchlist, about
  const [watchlist, setWatchlist] = useState([]);
  
  // Single persistent hook instance for face-api scanning to prevent reloading models
  const faceMoodHook = useFaceMood();

  // Load watchlist from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('moodflix_watchlist');
      if (stored) {
        setWatchlist(JSON.parse(stored));
      }
    } catch (err) {
      console.error("Failed loading local watchlist:", err);
    }
  }, []);

  // Save watchlist to localStorage whenever it changes
  const saveWatchlist = (newList) => {
    setWatchlist(newList);
    try {
      localStorage.setItem('moodflix_watchlist', JSON.stringify(newList));
    } catch (err) {
      console.error("Failed saving local watchlist:", err);
    }
  };

  const handleToggleWatchlist = (movie) => {
    const exists = watchlist.some(m => m.id === movie.id);
    let updated;
    if (exists) {
      updated = watchlist.filter(m => m.id !== movie.id);
      saveWatchlist(updated);
    } else {
      updated = [...watchlist, movie];
      saveWatchlist(updated);
      
      // Fun premium effect: trigger confetti on watchlist add
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#14b8a6', '#8b5cf6', '#e50914']
      });
    }
  };

  return (
    <div className="min-h-screen bg-brand-dark text-white flex flex-col relative overflow-x-hidden font-sans">
      
      {/* 3D background canvas / CSS backup */}
      <Floating3DScene />

      {/* Main navigation */}
      <Navbar 
        activeSection={activeSection} 
        setActiveSection={setActiveSection} 
        watchlistCount={watchlist.length} 
      />

      {/* Primary Section Renderer */}
      <main className="flex-grow pt-24 pb-12 sm:pt-28 relative z-10 flex flex-col justify-center">
        {activeSection === 'home' && (
          <Dashboard 
            useFaceMoodHook={faceMoodHook}
            watchlist={watchlist}
            onToggleWatchlist={handleToggleWatchlist}
            setActiveSection={setActiveSection}
          />
        )}
        
        {activeSection === 'watchlist' && (
          <Watchlist 
            watchlist={watchlist} 
            onRemove={handleToggleWatchlist}
            onStartSearch={() => setActiveSection('home')}
          />
        )}

        {activeSection === 'about' && (
          <About />
        )}
      </main>

      {/* Footer */}
      <Footer />
      
    </div>
  );
}

export default App;
