import React from 'react';
import { Cpu, Box, Sparkles, Shield, Heart } from 'lucide-react';

export function About() {
  const cards = [
    {
      icon: Cpu,
      title: "Local AI Classification",
      description: "Uses TFJS-powered neural networks (vladmandic/face-api fork) directly in the browser. Zero image data or audio bytes are sent to any remote server, protecting user privacy.",
      color: "text-brand-teal bg-brand-teal/10 border-brand-teal/20"
    },
    {
      icon: Box,
      title: "WebGL 3D Rendering",
      description: "Powered by Three.js, React Three Fiber, and Drei to construct interactive particle backdrops, rotating cinema globes, and responsive 3D floating meshes.",
      color: "text-brand-purple bg-brand-purple/10 border-brand-purple/20"
    },
    {
      icon: Sparkles,
      title: "Framer Motion Physics",
      description: "Smooth animations, staggered text flows, card dragging behaviors, and detail drawer overlays that create a responsive and futuristic experience.",
      color: "text-amber-500 bg-amber-500/10 border-amber-500/20"
    },
    {
      icon: Shield,
      title: "Geo-Privacy Standards",
      description: "Browser coordinates are mapped locally to stream platform regions using keyless reverse geocoding lookups, ensuring full control over location permission.",
      color: "text-brand-red bg-brand-red/10 border-brand-red/20"
    }
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 relative z-10">
      
      {/* Header */}
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">
          Behind the Scenes: MoodFlix AI
        </h2>
        <p className="text-neutral-400 text-sm sm:text-base max-w-xl mx-auto">
          A futuristic, client-side application merging convolutional neural networks with WebGL environments for instant entertainment suggestions.
        </p>
      </div>

      {/* Grid of details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        {cards.map((card, i) => {
          const Icon = card.icon;
          return (
            <div 
              key={i}
              className="p-6 rounded-2xl bg-neutral-900/40 border border-white/5 backdrop-blur-md flex items-start space-x-4"
            >
              <div className={`p-3 rounded-xl border shrink-0 ${card.color}`}>
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-2">{card.title}</h3>
                <p className="text-neutral-400 text-sm leading-relaxed">{card.description}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Developer signature banner */}
      <div className="bg-gradient-to-r from-brand-teal/5 via-brand-purple/5 to-brand-red/5 border border-white/5 rounded-2xl p-6 text-center">
        <p className="text-neutral-300 text-sm flex items-center justify-center gap-1.5 font-semibold">
          <span>Crafted with passion for cinema & AI architectures</span>
          <Heart className="w-4 h-4 text-brand-red fill-brand-red animate-pulse" />
        </p>
        <span className="text-neutral-500 text-[10px] block mt-1.5 uppercase tracking-widest">
          Version 1.0.0 (API-Ready Blueprint)
        </span>
      </div>

    </div>
  );
}
export default About;
