"use client";

import React from "react";
import Link from "next/link";
import { useAudio } from "@/context/AudioContext";
import { MOCK_EPISODES } from "@/data/mockData";
import { Play, Pause, Bookmark, Heart, Clock, TrendingUp, Sparkles } from "lucide-react";

export const TrendingEpisodes: React.FC = () => {
  const { currentEpisode, isPlaying, playEpisode, bookmarkedIds, likedIds, toggleBookmark, toggleLike } = useAudio();

  return (
    <section className="py-20 bg-[var(--bg-secondary)] border-y border-[var(--border-color)]">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between mb-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#FFB100] flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4" /> Live Chart
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-[var(--text-primary)] mt-1">
              Trending Episodes
            </h2>
          </div>
          <Link
            href="/episodes"
            className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] hover:text-[#FFB100] transition-colors"
          >
            Browse All (12+)
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_EPISODES.slice(0, 6).map((episode, idx) => {
            const isCurrentActive = currentEpisode?.id === episode.id;
            const isBookmarked = bookmarkedIds.includes(episode.id);
            const isLiked = likedIds.includes(episode.id);

            return (
              <div
                key={episode.id}
                className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-3xl p-5 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  {/* Image & Rank Badge */}
                  <div className="relative">
                    <img
                      src={episode.coverImage}
                      alt={episode.title}
                      className="w-full aspect-video rounded-2xl object-cover"
                    />
                    <span className="absolute top-3 left-3 w-8 h-8 rounded-xl bg-[#111111]/80 backdrop-blur-md text-white text-xs font-black flex items-center justify-center border border-white/10">
                      0{idx + 1}
                    </span>
                    <button
                      onClick={() => playEpisode(episode)}
                      className="absolute bottom-3 right-3 w-12 h-12 rounded-full bg-[#FFB100] text-[#111] flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
                    >
                      {isCurrentActive && isPlaying ? (
                        <Pause className="w-5 h-5 fill-current" />
                      ) : (
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      )}
                    </button>
                  </div>

                  <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                    <span className="font-bold text-[#FFB100] uppercase tracking-wider">
                      {episode.category}
                    </span>
                    <span className="flex items-center gap-1 font-mono">
                      <Clock className="w-3.5 h-3.5" /> {episode.duration}
                    </span>
                  </div>

                  <Link href={`/episodes/${episode.id}`}>
                    <h3 className="text-base font-extrabold text-[var(--text-primary)] group-hover:text-[#FFB100] transition-colors line-clamp-2 leading-snug">
                      {episode.title}
                    </h3>
                  </Link>

                  <p className="text-xs text-[var(--text-muted)] line-clamp-2 leading-relaxed">
                    {episode.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-[var(--border-color)] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <img
                      src={episode.host.avatar}
                      alt={episode.host.name}
                      className="w-6 h-6 rounded-full object-cover"
                    />
                    <span className="text-xs font-medium text-[var(--text-muted)]">
                      {episode.host.name}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => toggleLike(episode.id)}
                      className={`p-1.5 rounded-lg transition-colors ${
                        isLiked ? "text-red-500 bg-red-500/10" : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      <Heart className={`w-3.5 h-3.5 ${isLiked ? "fill-current" : ""}`} />
                    </button>
                    <button
                      onClick={() => toggleBookmark(episode.id)}
                      className={`p-1.5 rounded-lg transition-colors ${
                        isBookmarked ? "text-[#FFB100] bg-[#FFB100]/10" : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? "fill-current" : ""}`} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
