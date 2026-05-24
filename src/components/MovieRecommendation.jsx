import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Star, Clock, Calendar, Globe, Heart, Play, X, 
  Search, SlidersHorizontal, RefreshCw, BookmarkCheck, Bookmark
} from 'lucide-react';
import { getRecommendations } from '../utils/recommendationEngine';
import { ottPlatforms } from '../data/ottPlatforms';

export function MovieRecommendation({ 
  mood, 
  genres = [], 
  country = "Global", 
  watchlist = [], 
  onToggleWatchlist, 
  onReset 
}) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFilters, setActiveFilters] = useState({
    ott: "All",
    minRating: 0,
    searchQuery: "",
    language: "All"
  });
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [showFiltersPanel, setShowFiltersPanel] = useState(false);

  // 1. Fetch recommendations on filter, mood, genre, or location change
  const fetchMovies = async () => {
    setLoading(true);
    try {
      const results = await getRecommendations({
        mood,
        genres,
        country,
        filters: activeFilters
      });
      setMovies(results);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, [mood, genres, country, activeFilters]);

  const handleFilterChange = (key, val) => {
    setActiveFilters(prev => ({
      ...prev,
      [key]: val
    }));
  };

  const handleResetFilters = () => {
    setActiveFilters({
      ott: "All",
      minRating: 0,
      searchQuery: "",
      language: "All"
    });
  };

  // Get available platform choices for this region to show in filters
  const regionPlatforms = ottPlatforms[country] || ottPlatforms["Global"] || [];
  const uniqueLanguages = ["All", "English", "Korean", "Japanese"];

  // Helper to check if a movie is in the watchlist
  const isInWatchlist = (movieId) => watchlist.some(m => m.id === movieId);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 relative z-10">
      
      {/* Header and Vibe Summary Badge */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 border-b border-white/5 pb-6">
        <div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Recommendations for You
          </h2>
          <div className="flex flex-wrap gap-2 mt-2.5">
            <span className="bg-brand-purple/15 text-brand-purple border border-brand-purple/20 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
              Vibe: {mood}
            </span>
            {genres.map(g => (
              <span key={g} className="bg-brand-teal/15 text-brand-teal border border-brand-teal/20 px-3 py-1 rounded-full text-xs font-semibold">
                {g}
              </span>
            ))}
            <span className="bg-white/5 text-neutral-400 border border-white/10 px-3 py-1 rounded-full text-xs font-semibold">
              Region: {country}
            </span>
          </div>
        </div>

        <button
          onClick={onReset}
          className="flex items-center space-x-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs font-bold px-4 py-3 rounded-xl transition active:scale-95"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>New Recommendation Flow</span>
        </button>
      </div>

      {/* Search and Filters Drawer Toggle */}
      <div className="bg-neutral-900/30 border border-white/10 backdrop-blur-md rounded-2xl p-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between">
          
          {/* Search Field */}
          <div className="relative flex-grow max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
            <input
              type="text"
              placeholder="Search recommendations by title..."
              value={activeFilters.searchQuery}
              onChange={(e) => handleFilterChange('searchQuery', e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-neutral-950/60 border border-white/5 focus:border-brand-teal/40 rounded-xl text-sm text-white placeholder-neutral-500 outline-none transition"
            />
          </div>

          {/* Toggle Filters Panel */}
          <button
            onClick={() => setShowFiltersPanel(!showFiltersPanel)}
            className={`flex items-center justify-center space-x-2 px-4 py-2.5 rounded-xl border text-sm font-semibold transition active:scale-95 ${
              showFiltersPanel || activeFilters.ott !== "All" || activeFilters.minRating > 0 || activeFilters.language !== "All"
                ? 'bg-brand-teal text-black border-brand-teal shadow-[0_0_15px_rgba(20,184,166,0.25)]'
                : 'bg-white/5 border-white/10 text-neutral-300 hover:text-white hover:bg-white/10'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Filters</span>
          </button>
        </div>

        {/* Filters Panel Body */}
        <AnimatePresence>
          {showFiltersPanel && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden mt-4 pt-4 border-t border-white/5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                
                {/* OTT platforms */}
                <div className="space-y-1.5">
                  <label className="text-neutral-400 text-xs font-semibold uppercase tracking-wider block">OTT Provider</label>
                  <select
                    value={activeFilters.ott}
                    onChange={(e) => handleFilterChange('ott', e.target.value)}
                    className="w-full px-3 py-2 bg-neutral-950/80 border border-white/5 focus:border-brand-teal/40 rounded-lg text-sm text-white outline-none transition"
                  >
                    <option value="All">All Streaming Providers</option>
                    {regionPlatforms.map(p => (
                      <option key={p.name} value={p.name}>{p.name}</option>
                    ))}
                  </select>
                </div>

                {/* Rating filter */}
                <div className="space-y-1.5">
                  <label className="text-neutral-400 text-xs font-semibold uppercase tracking-wider block">IMDb Rating</label>
                  <select
                    value={activeFilters.minRating}
                    onChange={(e) => handleFilterChange('minRating', parseFloat(e.target.value))}
                    className="w-full px-3 py-2 bg-neutral-950/80 border border-white/5 focus:border-brand-teal/40 rounded-lg text-sm text-white outline-none transition"
                  >
                    <option value={0}>Any Rating</option>
                    <option value={7.5}>7.5+ Very Good</option>
                    <option value={8.0}>8.0+ Excellent</option>
                    <option value={8.5}>8.5+ Masterpiece</option>
                  </select>
                </div>

                {/* Language filter */}
                <div className="space-y-1.5">
                  <label className="text-neutral-400 text-xs font-semibold uppercase tracking-wider block">Language</label>
                  <select
                    value={activeFilters.language}
                    onChange={(e) => handleFilterChange('language', e.target.value)}
                    className="w-full px-3 py-2 bg-neutral-950/80 border border-white/5 focus:border-brand-teal/40 rounded-lg text-sm text-white outline-none transition"
                  >
                    {uniqueLanguages.map(lang => (
                      <option key={lang} value={lang}>{lang}</option>
                    ))}
                  </select>
                </div>

              </div>

              {/* Action Bar */}
              <div className="flex justify-end mt-4">
                <button
                  onClick={handleResetFilters}
                  className="text-xs text-neutral-400 hover:text-white transition font-medium underline"
                >
                  Reset Active Filters
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Grid Content / Loader */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="w-10 h-10 border-4 border-brand-teal/20 border-t-brand-teal rounded-full animate-spin mb-4" />
          <h3 className="text-white font-semibold text-lg">Scoring Movie Catalog</h3>
          <p className="text-neutral-500 text-xs">Matching emotional index weights for your criteria...</p>
        </div>
      ) : movies.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {movies.map((movie) => {
            const starred = isInWatchlist(movie.id);
            return (
              <motion.div
                key={movie.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -6 }}
                className="group relative flex flex-col justify-between rounded-2xl bg-neutral-900/40 border border-white/5 hover:border-white/15 overflow-hidden backdrop-blur-sm transition-all duration-300 shadow-xl"
              >
                {/* Poster Container */}
                <div className="relative aspect-[16/10] sm:aspect-video w-full overflow-hidden bg-black/40 cursor-pointer" onClick={() => setSelectedMovie(movie)}>
                  <img
                    src={movie.poster}
                    alt={movie.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 brightness-[0.85] group-hover:brightness-100"
                  />
                  {/* Match Score overlay badge */}
                  <div className="absolute top-3 left-3 bg-neutral-950/80 border border-brand-teal/30 text-brand-teal text-[11px] font-black px-2.5 py-1 rounded-full shadow-lg backdrop-blur-sm tracking-wide">
                    {movie.matchScore}% Match
                  </div>

                  {/* Watchlist toggle badge */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleWatchlist(movie);
                    }}
                    className="absolute top-3 right-3 p-2 bg-neutral-950/80 border border-white/5 hover:border-white/20 text-white rounded-full transition shadow-lg backdrop-blur-sm"
                  >
                    {starred ? (
                      <Heart className="w-4 h-4 text-brand-red fill-brand-red" />
                    ) : (
                      <Heart className="w-4 h-4 text-neutral-400 group-hover:text-white" />
                    )}
                  </button>

                  {/* Play Hover overlay button */}
                  <div className="absolute inset-0 bg-neutral-950/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
                    <div className="p-3.5 bg-brand-red text-white rounded-full shadow-lg shadow-brand-red/30 scale-90 group-hover:scale-100 transition-transform">
                      <Play className="w-5 h-5 fill-white" />
                    </div>
                  </div>
                </div>

                {/* Info Text Area */}
                <div className="p-5 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 
                      className="text-lg font-bold text-white mb-1.5 cursor-pointer hover:text-brand-teal transition-colors"
                      onClick={() => setSelectedMovie(movie)}
                    >
                      {movie.title}
                    </h3>
                    
                    {/* Metadata line */}
                    <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-neutral-400 mb-3">
                      <span className="flex items-center space-x-1">
                        <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                        <span className="font-bold text-neutral-200">{movie.rating}</span>
                      </span>
                      <span>•</span>
                      <span className="flex items-center space-x-1">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{movie.runtime}</span>
                      </span>
                      <span>•</span>
                      <span className="flex items-center space-x-1">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{movie.year}</span>
                      </span>
                    </div>

                    <p className="text-neutral-400 text-xs line-clamp-custom mb-4">
                      {movie.description}
                    </p>
                  </div>

                  {/* Platforms display */}
                  <div className="border-t border-white/5 pt-4">
                    <span className="text-[10px] text-neutral-500 font-semibold uppercase tracking-wider block mb-2">
                      Available On Stream
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {movie.availablePlatforms.map(p => {
                        const platInfo = regionPlatforms.find(rp => rp.name === p) || { color: '#ffffff', glow: '' };
                        return (
                          <span 
                            key={p} 
                            style={{ borderColor: `${platInfo.color}30`, color: platInfo.color }}
                            className={`text-[10px] px-2 py-0.5 rounded border bg-white/5 font-semibold ${platInfo.glow}`}
                          >
                            {p}
                          </span>
                        );
                      })}
                      {movie.availablePlatforms.length === 0 && (
                        <span className="text-neutral-500 text-xs">Global Stores / Rentals</span>
                      )}
                    </div>
                  </div>

                </div>
              </motion.div>
            );
          })}

        </div>
      ) : (
        <div className="text-center py-20 bg-neutral-900/20 border border-white/5 rounded-2xl p-6">
          <p className="text-neutral-400 text-sm mb-4">No movies matched your current filters.</p>
          <button
            onClick={handleResetFilters}
            className="bg-white/10 hover:bg-white/20 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition"
          >
            Clear Search Filters
          </button>
        </div>
      )}

      {/* Full detail presentation drawer / Modal */}
      <AnimatePresence>
        {selectedMovie && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelectedMovie(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 30 }}
              className="w-full max-w-3xl bg-neutral-950 border border-white/10 rounded-2xl overflow-hidden shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedMovie(null)}
                className="absolute top-4 right-4 p-2 bg-neutral-900/80 border border-white/5 text-white hover:text-brand-teal rounded-full z-10 transition active:scale-95"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12">
                {/* Poster/Hero (Col span 5) */}
                <div className="md:col-span-5 aspect-[16/10] md:aspect-auto md:h-full relative bg-neutral-900">
                  <img
                    src={selectedMovie.poster}
                    alt={selectedMovie.title}
                    className="w-full h-full object-cover brightness-[0.9]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-neutral-950"></div>
                </div>

                {/* Details (Col span 7) */}
                <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    {/* Match index */}
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="bg-brand-teal/10 text-brand-teal border border-brand-teal/20 text-xs font-bold px-2.5 py-0.5 rounded-full">
                        {selectedMovie.matchScore}% Match Index
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-wide mb-3">
                      {selectedMovie.title}
                    </h3>

                    {/* Metadata line */}
                    <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-neutral-400 mb-4 font-medium">
                      <span className="flex items-center space-x-1">
                        <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                        <span className="font-bold text-neutral-200">{selectedMovie.rating}</span>
                      </span>
                      <span>•</span>
                      <span>{selectedMovie.runtime}</span>
                      <span>•</span>
                      <span>{selectedMovie.year}</span>
                      <span>•</span>
                      <span>{selectedMovie.language}</span>
                    </div>

                    <p className="text-neutral-300 text-sm leading-relaxed mb-5">
                      {selectedMovie.description}
                    </p>

                    {/* Genres */}
                    <div className="mb-6">
                      <span className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider block mb-2">Genres</span>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedMovie.genres.map(g => (
                          <span key={g} className="bg-white/5 border border-white/5 text-neutral-300 text-xs px-2.5 py-1 rounded-lg">
                            {g}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Streaming options links */}
                    <div>
                      <span className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider block mb-2">
                        Streaming Availability
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {selectedMovie.availablePlatforms.map(p => (
                          <a
                            key={p}
                            href={`https://www.google.com/search?q=watch+${encodeURIComponent(selectedMovie.title)}+on+${encodeURIComponent(p)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-white/5 border border-white/10 hover:border-brand-teal/30 hover:bg-brand-teal/5 text-neutral-200 hover:text-brand-teal px-3 py-2 rounded-xl text-xs font-semibold flex items-center space-x-2 transition duration-200"
                          >
                            <Play className="w-3 h-3 fill-current" />
                            <span>Watch on {p}</span>
                          </a>
                        ))}
                        {selectedMovie.availablePlatforms.length === 0 && (
                          <a
                            href={`https://www.google.com/search?q=watch+${encodeURIComponent(selectedMovie.title)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-white/5 border border-white/10 hover:border-brand-teal/30 text-neutral-400 hover:text-brand-teal px-3 py-2 rounded-xl text-xs font-semibold flex items-center space-x-2 transition duration-200"
                          >
                            <Play className="w-3 h-3" />
                            <span>Search Google Stream</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Watchlist action */}
                  <div className="mt-8 pt-4 border-t border-white/5 flex gap-3">
                    <button
                      onClick={() => onToggleWatchlist(selectedMovie)}
                      className={`flex-grow py-3 rounded-xl font-bold transition flex items-center justify-center space-x-2 text-sm ${
                        isInWatchlist(selectedMovie.id)
                          ? 'bg-neutral-800 text-white border border-white/10 hover:bg-neutral-700'
                          : 'bg-brand-red text-white hover:opacity-90 shadow-lg shadow-brand-red/10'
                      }`}
                    >
                      {isInWatchlist(selectedMovie.id) ? (
                        <>
                          <BookmarkCheck className="w-4 h-4" />
                          <span>Saved in Watchlist</span>
                        </>
                      ) : (
                        <>
                          <Bookmark className="w-4 h-4" />
                          <span>Add to Watchlist</span>
                        </>
                      )}
                    </button>

                    <a
                      href={`https://www.imdb.com/find?q=${encodeURIComponent(selectedMovie.title)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 bg-yellow-500/10 border border-yellow-500/20 hover:bg-yellow-500/20 text-yellow-500 rounded-xl transition flex items-center justify-center font-bold text-xs"
                    >
                      IMDb
                    </a>
                  </div>

                </div>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
export default MovieRecommendation;
