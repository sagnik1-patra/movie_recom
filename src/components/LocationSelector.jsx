import React, { useState } from 'react';
import { MapPin, Globe, Loader2, ArrowLeft, AlertCircle } from 'lucide-react';
import { detectLocation } from '../utils/locationService';

export function LocationSelector({ onLocationSelected, onBack }) {
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);

  const handleDetect = async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const result = await detectLocation();
      setLoading(false);
      onLocationSelected(result.mappedCountry);
    } catch (err) {
      setLoading(false);
      console.error(err);
      if (err.message === "PERMISSION_DENIED") {
        setErrorMsg("Location access was denied. Please select your region manually below.");
      } else if (err.message === "TIMEOUT") {
        setErrorMsg("Location request timed out. Please select your region manually.");
      } else {
        setErrorMsg("Unable to detect location. Choose your region manually.");
      }
    }
  };

  const countries = [
    { id: "India", name: "India", code: "IN", emoji: "🇮🇳", platforms: "JioCinema, Hotstar, Zee5, Prime Video..." },
    { id: "USA", name: "United States", code: "US", emoji: "🇺🇸", platforms: "Hulu, Max, Peacock, Disney+, Netflix..." },
    { id: "UK", name: "United Kingdom", code: "GB", emoji: "🇬🇧", platforms: "BBC iPlayer, ITVX, Disney+, Apple TV+..." },
    { id: "Global", name: "Global / Other", code: "GL", emoji: "🌐", platforms: "Netflix, Prime Video, YouTube Movies..." }
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 relative z-10">
      
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-2">
          Localize Your Streaming Platforms
        </h2>
        <p className="text-neutral-400 text-sm sm:text-base">
          We customize OTT platform recommendations based on where you are watching from
        </p>
      </div>

      {/* Main Card */}
      <div className="bg-neutral-900/40 border border-white/10 backdrop-blur-md rounded-2xl p-6 sm:p-8 text-center space-y-6">
        
        {/* Detection Button */}
        <div>
          <button
            onClick={handleDetect}
            disabled={loading}
            className="mx-auto flex items-center justify-center space-x-3 bg-gradient-to-r from-brand-teal to-brand-purple hover:opacity-90 disabled:opacity-50 text-white font-bold px-8 py-4 rounded-xl transition shadow-lg shadow-brand-teal/15 active:scale-95 text-base"
          >
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <MapPin className="w-5 h-5 text-white" />
            )}
            <span>{loading ? "Locating streaming grid..." : "Detect Location Automatically"}</span>
          </button>
        </div>

        {/* Geolocation Error Alert Banner */}
        {errorMsg && (
          <div className="max-w-md mx-auto flex items-start space-x-2.5 bg-brand-red/5 border border-brand-red/20 rounded-xl p-3 text-left text-xs text-brand-red animate-[fadeIn_0.3s_ease-out]">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Divider */}
        <div className="flex items-center justify-center space-x-4 max-w-sm mx-auto">
          <div className="h-[1px] bg-white/10 flex-grow"></div>
          <span className="text-neutral-500 text-xs font-semibold uppercase tracking-wider">Or Select Manually</span>
          <div className="h-[1px] bg-white/10 flex-grow"></div>
        </div>

        {/* Manual Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {countries.map((country) => (
            <div
              key={country.id}
              onClick={() => onLocationSelected(country.id)}
              className="cursor-pointer bg-white/5 border border-white/5 hover:border-white/20 hover:bg-white/10 rounded-xl p-4 text-left transition duration-300 flex items-center justify-between group active:scale-98"
            >
              <div className="flex items-center space-x-3.5">
                <span className="text-3xl filter drop-shadow">{country.emoji}</span>
                <div>
                  <h4 className="text-white font-bold text-sm tracking-wide group-hover:text-brand-teal transition-colors">
                    {country.name}
                  </h4>
                  <p className="text-neutral-500 text-[10px] line-clamp-1 mt-0.5">
                    {country.platforms}
                  </p>
                </div>
              </div>
              
              <Globe className="w-4 h-4 text-neutral-600 group-hover:text-brand-teal transition-all group-hover:rotate-12" />
            </div>
          ))}
        </div>

      </div>

      {/* Back Button */}
      <div className="mt-8">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white px-5 py-3 rounded-xl transition border border-white/5 font-semibold text-sm active:scale-95"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>
      </div>

    </div>
  );
}
export default LocationSelector;
