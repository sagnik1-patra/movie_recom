import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, HeartCrack, Play, Star, Clock } from 'lucide-react';

export function Watchlist({ watchlist = [], onRemove, onStartSearch }) {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 relative z-10">
      
      {/* Header */}
      <div className="mb-8 border-b border-white/5 pb-6">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Your Saved Watchlist
        </h2>
        <p className="text-neutral-400 text-sm sm:text-base mt-1">
          Review, manage, and find streaming options for movies you have bookmarked
        </p>
      </div>

      <AnimatePresence mode="popLayout">
        {watchlist.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {watchlist.map((movie) => (
              <motion.div
                key={movie.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8, y: 15 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                className="group relative flex flex-col justify-between rounded-xl bg-neutral-900/35 border border-white/5 hover:border-white/15 overflow-hidden backdrop-blur-sm shadow-lg"
              >
                
                {/* Image Poster */}
                <div className="relative aspect-[16/10] sm:aspect-video w-full overflow-hidden">
                  <img
                    src={movie.poster}
                    alt={movie.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 brightness-[0.8] group-hover:brightness-95"
                  />

                  {/* Remove Button Badge */}
                  <button
                    onClick={() => onRemove(movie)}
                    className="absolute top-3 right-3 p-2 bg-neutral-950/80 border border-white/5 hover:bg-brand-red/10 hover:border-brand-red/30 hover:text-brand-red text-neutral-400 rounded-full transition shadow-lg backdrop-blur-sm active:scale-90"
                    title="Remove from Watchlist"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Details text */}
                <div className="p-4 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-bold text-white mb-1.5 line-clamp-1 group-hover:text-brand-teal transition-colors">
                      {movie.title}
                    </h3>

                    {/* Metadata line */}
                    <div className="flex items-center space-x-3 text-xs text-neutral-400 mb-3">
                      <span className="flex items-center space-x-1">
                        <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                        <span className="font-bold text-neutral-200">{movie.rating}</span>
                      </span>
                      <span>•</span>
                      <span>{movie.year}</span>
                    </div>

                    <p className="text-neutral-500 text-xs line-clamp-custom mb-4">
                      {movie.description}
                    </p>
                  </div>

                  {/* Action Link button */}
                  <div className="border-t border-white/5 pt-4 mt-auto">
                    <a
                      href={`https://www.google.com/search?q=watch+${encodeURIComponent(movie.title)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 bg-white/5 hover:bg-brand-teal/5 border border-white/10 hover:border-brand-teal/20 text-neutral-200 hover:text-brand-teal rounded-lg text-xs font-semibold flex items-center justify-center space-x-2 transition duration-200 active:scale-95"
                    >
                      <Play className="w-3 h-3 fill-current" />
                      <span>Search Stream Options</span>
                    </a>
                  </div>

                </div>

              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20 bg-neutral-900/10 border border-white/5 rounded-2xl p-6 flex flex-col items-center max-w-lg mx-auto"
          >
            <HeartCrack className="w-16 h-16 text-neutral-600 mb-4 animate-bounce" />
            <h3 className="text-white text-xl font-bold mb-2">Your Watchlist is Empty</h3>
            <p className="text-neutral-500 text-sm mb-6 max-w-sm">
              Explore movies based on your face expressions or mood cards, and bookmark them to keep them here.
            </p>
            <button
              onClick={onStartSearch}
              className="bg-gradient-to-r from-brand-teal to-brand-purple hover:opacity-90 text-white font-bold text-sm px-6 py-3 rounded-xl transition shadow-lg shadow-brand-teal/10 active:scale-95"
            >
              Start Movie Discovery
            </button>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
export default Watchlist;
