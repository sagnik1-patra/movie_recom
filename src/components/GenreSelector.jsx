import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Flame, Laugh, Heart, Zap, Ghost, Clapperboard, Rocket, 
  Sparkles, Eye, Palette, FileText, Users, Shield, Map,
  ChevronRight, ArrowLeft
} from 'lucide-react';

const genresList = [
  { name: "Action", icon: Flame, color: "from-red-500 to-orange-500" },
  { name: "Comedy", icon: Laugh, color: "from-amber-400 to-yellow-500" },
  { name: "Romance", icon: Heart, color: "from-pink-500 to-rose-500" },
  { name: "Thriller", icon: Zap, color: "from-indigo-500 to-purple-500" },
  { name: "Horror", icon: Ghost, color: "from-neutral-700 to-red-950" },
  { name: "Drama", icon: Clapperboard, color: "from-sky-500 to-blue-600" },
  { name: "Sci-Fi", icon: Rocket, color: "from-purple-600 to-cyan-500" },
  { name: "Fantasy", icon: Sparkles, color: "from-teal-400 to-emerald-500" },
  { name: "Mystery", icon: Eye, color: "from-violet-600 to-fuchsia-600" },
  { name: "Animation", icon: Palette, color: "from-pink-400 to-orange-400" },
  { name: "Documentary", icon: FileText, color: "from-emerald-500 to-teal-600" },
  { name: "Family", icon: Users, color: "from-blue-400 to-indigo-500" },
  { name: "Crime", icon: Shield, color: "from-red-600 to-zinc-900" },
  { name: "Adventure", icon: Map, color: "from-orange-500 to-yellow-600" }
];

export function GenreSelector({ selectedGenres = [], onGenreToggle, onConfirm, onBack }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.03 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 120 } }
  };

  const handleToggle = (genreName) => {
    onGenreToggle(genreName);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 relative z-10">
      
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-2">
          Select Your Favorite Genres
        </h2>
        <p className="text-neutral-400 text-sm sm:text-base">
          Choose one or more categories (we'll filter and cross-reference with your mood)
        </p>
      </div>

      {/* Grid */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4"
      >
        {genresList.map((genre) => {
          const isSelected = selectedGenres.includes(genre.name);
          const IconComponent = genre.icon;
          
          return (
            <motion.div
              key={genre.name}
              variants={itemVariants}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleToggle(genre.name)}
              className={`cursor-pointer rounded-xl p-5 border flex items-center space-x-4 transition-all duration-300 backdrop-blur-md ${
                isSelected 
                  ? `bg-gradient-to-r ${genre.color} border-white/20 text-white shadow-[0_0_20px_rgba(20,184,166,0.2)]` 
                  : 'bg-neutral-900/40 border-white/10 hover:border-white/20 text-neutral-400 hover:text-white hover:bg-neutral-800/40'
              }`}
            >
              {/* Genre Icon Badge */}
              <div className={`p-2.5 rounded-lg ${
                isSelected ? 'bg-white/20' : 'bg-white/5 group-hover:bg-white/10'
              } transition-colors duration-200`}>
                <IconComponent className="w-5 h-5" />
              </div>

              {/* Title & Checkbox */}
              <div className="flex-grow">
                <span className="font-bold block text-sm sm:text-base tracking-wide">
                  {genre.name}
                </span>
                <span className="text-[10px] text-white/50 block">
                  {isSelected ? "Selected" : "Click to select"}
                </span>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Footer Navigation Bar */}
      <div className="mt-12 flex justify-between items-center border-t border-white/10 pt-6">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white px-5 py-3 rounded-xl transition border border-white/5 font-semibold text-sm active:scale-95"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        <button
          onClick={onConfirm}
          className="flex items-center space-x-2 bg-gradient-to-r from-brand-teal to-brand-purple hover:opacity-90 text-white px-6 py-3.5 rounded-xl transition shadow-lg shadow-brand-teal/10 font-bold text-sm active:scale-95"
        >
          <span>Continue</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
}
export default GenreSelector;
