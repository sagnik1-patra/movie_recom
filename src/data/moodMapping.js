export const moodMapping = {
  // Manual mood configuration for cards
  manualMoods: [
    {
      id: "Happy",
      emoji: "😊",
      label: "Happy",
      description: "Joyful, lighthearted, and feel-good stories",
      genres: ["Comedy", "Adventure", "Animation", "Family"],
      gradient: "from-amber-400 to-orange-500",
      accentGlow: "shadow-[0_0_20px_rgba(245,158,11,0.5)]"
    },
    {
      id: "Sad",
      emoji: "😢",
      label: "Sad",
      description: "Emotional dramas and moving stories",
      genres: ["Drama", "Romance", "Family"],
      gradient: "from-blue-500 to-indigo-600",
      accentGlow: "shadow-[0_0_20px_rgba(59,130,246,0.5)]"
    },
    {
      id: "Romantic",
      emoji: "💖",
      label: "Romantic",
      description: "Sweet connections and passionate love stories",
      genres: ["Romance", "Drama", "Comedy"],
      gradient: "from-pink-500 to-rose-600",
      accentGlow: "shadow-[0_0_20px_rgba(236,72,153,0.5)]"
    },
    {
      id: "Excited",
      emoji: "⚡",
      label: "Excited",
      description: "Fast-paced blockbusters and rollercoasters",
      genres: ["Action", "Sci-Fi", "Adventure", "Thriller"],
      gradient: "from-purple-500 to-fuchsia-600",
      accentGlow: "shadow-[0_0_20px_rgba(168,85,247,0.5)]"
    },
    {
      id: "Stressed",
      emoji: "🧘",
      label: "Stressed",
      description: "Calm, comforting, and therapeutic watches",
      genres: ["Comedy", "Animation", "Fantasy", "Family"],
      gradient: "from-teal-400 to-emerald-600",
      accentGlow: "shadow-[0_0_20px_rgba(20,184,166,0.5)]"
    },
    {
      id: "Bored",
      emoji: "🥱",
      label: "Bored",
      description: "Gripping mysteries and mind-bending Sci-Fi",
      genres: ["Mystery", "Thriller", "Sci-Fi", "Crime"],
      gradient: "from-violet-500 to-indigo-700",
      accentGlow: "shadow-[0_0_20px_rgba(139,92,246,0.5)]"
    },
    {
      id: "Motivated",
      emoji: "🔥",
      label: "Motivated",
      description: "Inspiring biographies and triumphant dramas",
      genres: ["Drama", "Documentary", "Adventure"],
      gradient: "from-red-500 to-orange-600",
      accentGlow: "shadow-[0_0_20px_rgba(239,68,68,0.5)]"
    },
    {
      id: "Lonely",
      emoji: "🤗",
      label: "Lonely",
      description: "Warm, cozy, and companionable movies",
      genres: ["Family", "Comedy", "Drama", "Animation"],
      gradient: "from-cyan-400 to-blue-500",
      accentGlow: "shadow-[0_0_20px_rgba(34,211,238,0.5)]"
    },
    {
      id: "Nostalgic",
      emoji: "📼",
      label: "Nostalgic",
      description: "Retro classics and heartwarming memories",
      genres: ["Drama", "Animation", "Family", "Romance"],
      gradient: "from-amber-600 to-amber-900",
      accentGlow: "shadow-[0_0_20px_rgba(217,119,6,0.4)]"
    },
    {
      id: "Angry",
      emoji: "😡",
      label: "Angry",
      description: "High-octane action, thrillers, and revenge sagas",
      genres: ["Action", "Thriller", "Crime", "Horror"],
      gradient: "from-red-700 to-neutral-900",
      accentGlow: "shadow-[0_0_20px_rgba(185,28,28,0.6)]"
    }
  ],

  // Translation of face-api emotions to movie category settings
  faceEmotionToMoodMap: {
    happy: {
      mappedMood: "Happy",
      genres: ["Comedy", "Adventure"],
      message: "Looking bright! How about a lighthearted adventure or comedy?",
      color: "from-yellow-400 to-orange-500"
    },
    sad: {
      mappedMood: "Sad",
      genres: ["Drama", "Family"], // feel-good / drama
      message: "Sending warm vibes. Let's find a comforting drama or feel-good story.",
      color: "from-blue-500 to-indigo-600"
    },
    angry: {
      mappedMood: "Angry",
      genres: ["Action", "Thriller"],
      message: "Need to vent? Feel the rush with an action-packed thriller.",
      color: "from-red-600 to-neutral-950"
    },
    neutral: {
      mappedMood: "Nostalgic", // Popular / Trending
      genres: ["Drama", "Sci-Fi", "Comedy"], 
      message: "Feeling chill. Let's look at some popular and critically acclaimed hits.",
      color: "from-teal-400 to-emerald-600"
    },
    surprised: {
      mappedMood: "Bored", // Mystery / Sci-Fi
      genres: ["Mystery", "Sci-Fi"],
      message: "Wow! Get ready for mind-bending sci-fi and jaw-dropping mystery.",
      color: "from-purple-500 to-fuchsia-600"
    },
    fearful: {
      mappedMood: "Stressed",
      genres: ["Horror", "Thriller"],
      message: "On the edge of your seat? Thrilling tension or horror awaits.",
      color: "from-red-900 to-black"
    },
    disgusted: {
      mappedMood: "Angry",
      genres: ["Crime", "Thriller"],
      message: "Skeptical? Dive into a dark crime drama or psychological thriller.",
      color: "from-teal-700 to-slate-900"
    }
  }
};
