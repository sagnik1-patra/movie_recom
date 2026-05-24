import { movieData } from '../data/movieData';

/**
 * Recommends movies based on mood, selected genres, region, and optional search filters.
 * Designed with async structure to facilitate future TMDB/OTT API integrations.
 * 
 * @param {Object} params
 * @param {string} params.mood - Selected mood (e.g. "Happy", "Sad")
 * @param {string[]} params.genres - User selected genres (e.g. ["Action", "Sci-Fi"])
 * @param {string} params.country - Detected/selected country (e.g. "USA", "India", "UK", "Global")
 * @param {Object} params.filters - Additional search/filter params
 * @param {string} params.filters.ott - Filter by specific OTT platform (e.g. "Netflix")
 * @param {number} params.filters.minRating - Filter by minimum IMDb rating
 * @param {string} params.filters.searchQuery - Search by movie title
 * @param {string} params.filters.language - Filter by language
 */
export async function getRecommendations({
  mood,
  genres = [],
  country = "Global",
  filters = {}
}) {
  // Simulate API delay for a premium loading experience
  await new Promise(resolve => setTimeout(resolve, 800));

  const countryKey = ["India", "USA", "UK"].includes(country) ? country : "Global";

  let movies = [...movieData];

  // 1. Apply Search Query Filter if active
  if (filters.searchQuery && filters.searchQuery.trim() !== "") {
    const query = filters.searchQuery.toLowerCase();
    movies = movies.filter(m => m.title.toLowerCase().includes(query));
  }

  // 2. Apply Language Filter
  if (filters.language && filters.language !== "All") {
    movies = movies.filter(m => m.language === filters.language);
  }

  // 3. Filter by OTT Platform availability in the user's country
  if (filters.ott && filters.ott !== "All") {
    movies = movies.filter(m => {
      const countryOtts = m.ottPlatforms[countryKey] || m.ottPlatforms["Global"] || [];
      return countryOtts.includes(filters.ott);
    });
  }

  // 4. Filter by Minimum IMDb Rating
  if (filters.minRating) {
    movies = movies.filter(m => m.rating >= filters.minRating);
  }

  // 5. Score and rank movies based on Mood and Genre preferences
  const scoredMovies = movies.map(movie => {
    let score = 0;
    
    // Mood weight: 45% of total score
    const isMoodMatch = movie.moods.includes(mood);
    if (isMoodMatch) {
      score += 45;
    } else {
      // Partial match for similar moods
      const overlappingMoods = movie.moods.filter(m => m !== mood);
      if (overlappingMoods.length > 0) score += 15;
    }

    // Genre weight: 35% of total score
    if (genres.length > 0) {
      const matchingGenres = movie.genres.filter(g => genres.includes(g));
      const genreOverlapRatio = matchingGenres.length / Math.max(genres.length, 1);
      score += Math.round(genreOverlapRatio * 35);
    } else {
      // If no genres are selected, give default 20 points
      score += 20;
    }

    // IMDb Rating weight: 20% of total score
    score += Math.round((movie.rating / 10) * 20);

    // Limit maximum score to 99% (looks more organic than 100%)
    const finalScore = Math.min(Math.max(score, 30), 99);

    // Get available platforms in user country
    const localOtts = movie.ottPlatforms[countryKey] || movie.ottPlatforms["Global"] || [];

    return {
      ...movie,
      matchScore: finalScore,
      availablePlatforms: localOtts
    };
  });

  // Sort by match score descending, then by rating descending
  scoredMovies.sort((a, b) => {
    if (b.matchScore !== a.matchScore) {
      return b.matchScore - a.matchScore;
    }
    return b.rating - a.rating;
  });

  return scoredMovies;
}
