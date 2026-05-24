import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, MousePointerClick, Play, Film, ArrowRight, ShieldCheck } from 'lucide-react';
import { FaceMoodDetector } from '../components/FaceMoodDetector';
import { ManualMoodSelector } from '../components/ManualMoodSelector';
import { GenreSelector } from '../components/GenreSelector';
import { LocationSelector } from '../components/LocationSelector';
import { MovieRecommendation } from '../components/MovieRecommendation';

export function Dashboard({ 
  useFaceMoodHook, 
  watchlist = [], 
  onToggleWatchlist, 
  setActiveSection 
}) {
  const [step, setStep] = useState(0); // 0: Landing, 1: Choice, 2a: AI Scan, 2b: Manual, 3: Genre, 4: Location, 5: Recommendation
  const [selectedMood, setSelectedMood] = useState(null);
  const [selectedGenres, setSelectedGenres] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState("Global");

  // Step transitions
  const handleStart = () => setStep(1);
  
  const handleMoodSelect = (mood) => {
    setSelectedMood(mood);
    setStep(3); // Go to genre selection next
  };

  const handleGenreToggle = (genreName) => {
    setSelectedGenres((prev) =>
      prev.includes(genreName)
        ? prev.filter((g) => g !== genreName)
        : [...prev, genreName]
    );
  };

  const handleGenreConfirm = () => {
    setStep(4); // Go to location next
  };

  const handleLocationSelect = (country) => {
    setSelectedCountry(country);
    setStep(5); // Go to recommendation dashboard next
  };

  const handleReset = () => {
    setSelectedMood(null);
    setSelectedGenres([]);
    setSelectedCountry("Global");
    setStep(0);
  };

  // Framer Motion slide animation variants
  const slideVariants = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0, transition: { duration: 0.4, ease: "easeOut" } },
    exit: { opacity: 0, x: -20, transition: { duration: 0.3, ease: "easeIn" } }
  };

  return (
    <div className="w-full flex-grow flex flex-col justify-center py-10">
      <AnimatePresence mode="wait">
        
        {/* STEP 0: Cinematic Landing Page */}
        {step === 0 && (
          <motion.div
            key="step0"
            variants={slideVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="max-w-4xl mx-auto px-6 text-center space-y-8 relative z-10 py-16"
          >
            {/* Visual Header */}
            <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full mb-2">
              <SparklesIcon className="w-4 h-4 text-brand-teal" />
              <span className="text-xs font-semibold text-neutral-300 tracking-wider uppercase">Next-Gen AI Movie Curator</span>
            </div>

            {/* Core Hero Headline */}
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-tight text-white">
              Find the perfect movie for your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-teal via-brand-purple to-brand-red animate-[pulse_6s_infinite]">
                current mood.
              </span>
            </h1>

            <p className="text-neutral-400 text-sm sm:text-lg max-w-xl mx-auto leading-relaxed">
              Experience movie discovery re-imagined. Scan your facial expressions locally or configure manual vibes to locate streaming links instantly.
            </p>

            {/* Call to action button */}
            <div className="pt-6">
              <button
                onClick={handleStart}
                className="group relative inline-flex items-center justify-center space-x-3 bg-gradient-to-r from-brand-teal to-brand-purple hover:opacity-95 text-white font-black px-8 py-4.5 rounded-2xl transition shadow-xl shadow-brand-teal/10 hover:shadow-brand-purple/20 hover:scale-105 active:scale-95 text-base sm:text-lg"
              >
                <span>Start Recommendation</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Micro Feature Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-12 max-w-2xl mx-auto text-xs text-neutral-500">
              <div className="flex items-center justify-center space-x-2 bg-white/3 border border-white/5 py-3.5 px-4 rounded-xl">
                <ShieldCheck className="w-4 h-4 text-brand-teal" />
                <span>100% Privacy Scan</span>
              </div>
              <div className="flex items-center justify-center space-x-2 bg-white/3 border border-white/5 py-3.5 px-4 rounded-xl">
                <Film className="w-4 h-4 text-brand-purple" />
                <span>20+ Masterpieces</span>
              </div>
              <div className="flex items-center justify-center space-x-2 bg-white/3 border border-white/5 py-3.5 px-4 rounded-xl col-span-2 md:col-span-1">
                <Play className="w-4 h-4 text-brand-red" />
                <span>Localized OTT Data</span>
              </div>
            </div>

          </motion.div>
        )}

        {/* STEP 1: Choice of Mood Method */}
        {step === 1 && (
          <motion.div
            key="step1"
            variants={slideVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="max-w-4xl mx-auto px-6 text-center space-y-8 relative z-10 py-8"
          >
            <div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-2">
                How should we analyze your mood?
              </h2>
              <p className="text-neutral-400 text-sm sm:text-base">
                Choose automated expression parsing or choose your vibes manually
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
              
              {/* Option A: AI Scan */}
              <div
                onClick={() => setStep("2a")}
                className="cursor-pointer group rounded-2xl bg-neutral-900/40 border border-white/10 hover:border-brand-teal/40 hover:bg-neutral-800/40 p-6 flex flex-col justify-between items-center text-center transition duration-300 shadow-xl shadow-black/30 hover:shadow-brand-teal/5 active:scale-98"
              >
                <div className="p-4 bg-brand-teal/10 rounded-2xl text-brand-teal mb-4 group-hover:scale-110 transition-transform">
                  <Camera className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">AI Expression Scanner</h3>
                <p className="text-neutral-400 text-xs leading-relaxed max-w-xs mb-4">
                  Grant secure webcam access to scan your facial structures. Dominant expression maps directly to movie styles.
                </p>
                <span className="text-[10px] text-brand-teal bg-brand-teal/10 px-2 py-0.5 rounded font-semibold uppercase tracking-wider">
                  Recommended & Secure
                </span>
              </div>

              {/* Option B: Manual Cards */}
              <div
                onClick={() => setStep("2b")}
                className="cursor-pointer group rounded-2xl bg-neutral-900/40 border border-white/10 hover:border-brand-purple/40 hover:bg-neutral-800/40 p-6 flex flex-col justify-between items-center text-center transition duration-300 shadow-xl shadow-black/30 hover:shadow-brand-purple/5 active:scale-98"
              >
                <div className="p-4 bg-brand-purple/10 rounded-2xl text-brand-purple mb-4 group-hover:scale-110 transition-transform">
                  <MousePointerClick className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Manual Mood Cards</h3>
                <p className="text-neutral-400 text-xs leading-relaxed max-w-xs mb-4">
                  Browse a beautiful deck of custom-illustrated emotion cards (Happy, Romantic, Stressed) to pinpoint your preferences.
                </p>
                <span className="text-[10px] text-brand-purple bg-brand-purple/10 px-2 py-0.5 rounded font-semibold uppercase tracking-wider">
                  Classic Selection
                </span>
              </div>

            </div>

            {/* Back button */}
            <div className="pt-4">
              <button
                onClick={() => setStep(0)}
                className="text-neutral-500 hover:text-white transition text-xs font-semibold underline"
              >
                Back to Welcome Screen
              </button>
            </div>
          </motion.div>
        )}

        {/* STEP 2a: AI WebCam Scanning */}
        {step === "2a" && (
          <motion.div
            key="step2a"
            variants={slideVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <FaceMoodDetector
              useFaceMoodHook={useFaceMoodHook}
              onMoodDetected={handleMoodSelect}
              onFallback={() => setStep("2b")}
            />
          </motion.div>
        )}

        {/* STEP 2b: Manual Card Picker */}
        {step === "2b" && (
          <motion.div
            key="step2b"
            variants={slideVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <ManualMoodSelector onMoodSelect={handleMoodSelect} />
          </motion.div>
        )}

        {/* STEP 3: Genre Multi-Selector */}
        {step === 3 && (
          <motion.div
            key="step3"
            variants={slideVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <GenreSelector
              selectedGenres={selectedGenres}
              onGenreToggle={handleGenreToggle}
              onConfirm={handleGenreConfirm}
              onBack={() => setStep(1)}
            />
          </motion.div>
        )}

        {/* STEP 4: Region Localization */}
        {step === 4 && (
          <motion.div
            key="step4"
            variants={slideVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <LocationSelector
              onLocationSelected={handleLocationSelect}
              onBack={() => setStep(3)}
            />
          </motion.div>
        )}

        {/* STEP 5: Final Recommendation Dashboard */}
        {step === 5 && (
          <motion.div
            key="step5"
            variants={slideVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <MovieRecommendation
              mood={selectedMood}
              genres={selectedGenres}
              country={selectedCountry}
              watchlist={watchlist}
              onToggleWatchlist={onToggleWatchlist}
              onReset={handleReset}
            />
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}

// Sparkle utility icon
function SparklesIcon(props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2}
      stroke="currentColor"
      {...props}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9.813 15.904L9 21l-.813-5.096L3 15l5.096-.813L9 9l.813 5.187L15 15l-5.187.904zM18 10.5l-.5 2.5-2.5-.5.5-2.5 2.5.5zM6 4.5l-.25 1.25-1.25-.25.25-1.25 1.25.25z"
      />
    </svg>
  );
}

export default Dashboard;
