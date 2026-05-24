import React from 'react';
import { motion } from 'framer-motion';
import { moodMapping } from '../data/moodMapping';

export function ManualMoodSelector({ onMoodSelect }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 relative z-10">
      
      {/* Header */}
      <div className="text-center mb-10">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-2">
          How's Your Vibe Today?
        </h2>
        <p className="text-neutral-400 text-sm sm:text-base">
          Select a mood below and we will tailor your movie choices accordingly
        </p>
      </div>

      {/* Grid */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5"
      >
        {moodMapping.manualMoods.map((mood) => (
          <motion.div
            key={mood.id}
            variants={itemVariants}
            whileHover={{ scale: 1.05, y: -4 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onMoodSelect(mood.id)}
            className={`cursor-pointer rounded-2xl bg-neutral-900/40 border border-white/10 backdrop-blur-md p-6 flex flex-col justify-between items-center text-center transition-all duration-300 group hover:border-white/20 hover:bg-neutral-800/40 ${mood.accentGlow}`}
          >
            {/* Animated Emoji Sphere */}
            <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${mood.gradient} flex items-center justify-center text-3xl mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
              {mood.emoji}
            </div>

            {/* Content */}
            <div className="flex-grow flex flex-col justify-center">
              <h3 className="text-lg font-bold text-white mb-1 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-brand-teal transition-all duration-300">
                {mood.label}
              </h3>
              <p className="text-neutral-500 text-xs line-clamp-2 px-2">
                {mood.description}
              </p>
            </div>
            
            {/* Pulse Indicator */}
            <div className="mt-4 w-6 h-1 rounded bg-transparent group-hover:bg-white/30 transition-colors duration-300"></div>

          </motion.div>
        ))}
      </motion.div>

    </div>
  );
}
export default ManualMoodSelector;
