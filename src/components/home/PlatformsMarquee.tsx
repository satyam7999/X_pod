"use client";

import React from "react";
import { Radio, Youtube, Disc, Music, Headphones, Volume2 } from "lucide-react";

export const PlatformsMarquee: React.FC = () => {
  const platforms = [
    { name: "Spotify Podcasts", icon: Disc, color: "#1DB954" },
    { name: "Apple Podcasts", icon: Headphones, color: "#A349A4" },
    { name: "YouTube Audio", icon: Youtube, color: "#FF0000" },
    { name: "Audible Originals", icon: Volume2, color: "#FF9900" },
    { name: "Google Podcasts", icon: Radio, color: "#4285F4" },
    { name: "Amazon Music", icon: Music, color: "#00A8E1" },
  ];

  return (
    <section className="py-12 border-y border-[var(--border-color)] bg-[var(--bg-secondary)]/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 text-center mb-6">
        <span className="text-xs font-bold uppercase tracking-widest text-[var(--text-muted)]">
          Stream Everywhere • Lossless Audio Synchronization
        </span>
      </div>

      <div className="relative w-full overflow-hidden flex">
        <div className="animate-marquee flex items-center gap-12 whitespace-nowrap">
          {[...platforms, ...platforms, ...platforms].map((plat, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-sm font-bold text-[var(--text-primary)] hover:border-[#FFB100] transition-colors shadow-sm cursor-pointer group"
            >
              <plat.icon className="w-5 h-5 transition-transform group-hover:scale-110" style={{ color: plat.color }} />
              <span>{plat.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
