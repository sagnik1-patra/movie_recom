import React from 'react';
import { Film } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-neutral-950 border-t border-white/5 py-8 mt-auto z-10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
        
        {/* Left Side: Brand info */}
        <div className="flex items-center space-x-2">
          <Film className="w-5 h-5 text-brand-red" />
          <span className="text-sm font-semibold tracking-wider text-neutral-400">
            MOODFLIX AI © {new Date().getFullYear()}
          </span>
        </div>

        {/* Center/Right Side: Stack tags */}
        <div className="flex flex-wrap justify-center gap-2 text-xs text-neutral-500">
          <span className="bg-white/5 px-2 py-1 rounded border border-white/5 hover:text-white transition-colors">React</span>
          <span className="bg-white/5 px-2 py-1 rounded border border-white/5 hover:text-white transition-colors">Three.js</span>
          <span className="bg-white/5 px-2 py-1 rounded border border-white/5 hover:text-white transition-colors">Framer Motion</span>
          <span className="bg-white/5 px-2 py-1 rounded border border-white/5 hover:text-white transition-colors">Face-API.js</span>
          <span className="bg-white/5 px-2 py-1 rounded border border-white/5 hover:text-white transition-colors">Tailwind CSS</span>
        </div>

        {/* Right Side: Security disclaimer */}
        <div className="text-xs text-neutral-500">
          Secure, local AI computing
        </div>
      </div>
    </footer>
  );
}
export default Footer;
