"use client";

import React, { useState } from "react";
import { useAudio } from "@/context/AudioContext";
import { MOCK_EPISODES, MOCK_CATEGORIES } from "@/data/mockData";
import { Search, Mic, Sparkles, Play, Pause, Clock, Filter } from "lucide-react";
import Link from "next/link";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [isListening, setIsListening] = useState(false);
  const { currentEpisode, isPlaying, playEpisode } = useAudio();

  const handleVoiceSearch = () => {
    setIsListening(true);
    setTimeout(() => {
      setQuery("Artificial Intelligence");
      setIsListening(false);
    }, 2000);
  };

  const results = MOCK_EPISODES.filter((ep) =>
    ep.title.toLowerCase().includes(query.toLowerCase()) ||
    ep.category.toLowerCase().includes(query.toLowerCase()) ||
    ep.description.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 space-y-10">
      <div className="max-w-2xl space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-[#FFB100]">
          Search & Discovery
        </span>
        <h1 className="text-4xl md:text-6xl font-black text-[var(--text-primary)]">
          Find Any Podcast
        </h1>
        <p className="text-base text-[var(--text-secondary)]">
          Search by keyword, host name, transcript phrase, or use AI Voice Search.
        </p>
      </div>

      {/* Search Input Bar with Voice Trigger */}
      <div className="relative max-w-3xl bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-3xl p-3 shadow-2xl flex items-center gap-3">
        <Search className="w-6 h-6 text-[var(--text-muted)] ml-3" />
        <input
          type="text"
          placeholder="Search episodes, transcript topics, or hosts..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-1 py-3 text-lg bg-transparent text-[var(--text-primary)] focus:outline-none placeholder-[var(--text-muted)] font-medium"
        />
        <button
          onClick={handleVoiceSearch}
          className={`p-3 rounded-2xl flex items-center gap-2 text-xs font-bold transition-all ${
            isListening ? "bg-red-500 text-white animate-pulse" : "bg-[#FFB100] text-[#111] hover:bg-[#ffbd1a]"
          }`}
          title="Voice Search"
        >
          <Mic className="w-5 h-5" />
          <span>{isListening ? "Listening..." : "Voice AI"}</span>
        </button>
      </div>

      {/* AI Recommendations Pills */}
      <div className="space-y-3">
        <div className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#FFB100]" /> AI Recommended Prompts
        </div>
        <div className="flex flex-wrap gap-2">
          {["AGI Reasoning Models", "Spatial UX Design", "Circadian Neuro-Optimization", "Macro VC Market Trends"].map((tag) => (
            <button
              key={tag}
              onClick={() => setQuery(tag)}
              className="px-4 py-2 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-color)] text-xs font-bold text-[var(--text-secondary)] hover:text-[#FFB100] hover:border-[#FFB100] transition-all"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Results Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
        {results.map((ep) => {
          const isCurrentActive = currentEpisode?.id === ep.id;

          return (
            <div key={ep.id} className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-3xl p-5 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
              <div className="space-y-4">
                <div className="relative">
                  <img src={ep.coverImage} alt={ep.title} className="w-full aspect-video rounded-2xl object-cover" />
                  <button
                    onClick={() => playEpisode(ep)}
                    className="absolute bottom-3 right-3 w-12 h-12 rounded-full bg-[#FFB100] text-[#111] flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
                  >
                    {isCurrentActive && isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
                  </button>
                </div>

                <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                  <span className="font-bold text-[#FFB100]">{ep.category}</span>
                  <span className="flex items-center gap-1 font-mono"><Clock className="w-3.5 h-3.5" /> {ep.duration}</span>
                </div>

                <Link href={`/episodes/${ep.id}`}>
                  <h3 className="text-base font-extrabold text-[var(--text-primary)] group-hover:text-[#FFB100] transition-colors line-clamp-2 leading-snug">
                    {ep.title}
                  </h3>
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
