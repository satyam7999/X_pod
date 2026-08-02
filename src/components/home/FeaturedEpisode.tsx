"use client";

import React from "react";
import { useAudio } from "@/context/AudioContext";
import { MOCK_EPISODES } from "@/data/mockData";
import { Play, Pause, Bookmark, Heart, Share2, Sparkles, Clock, Calendar, ArrowRight } from "lucide-react";
import Link from "next/link";

export const FeaturedEpisode: React.FC = () => {
  const { currentEpisode, isPlaying, togglePlay, playEpisode, bookmarkedIds, likedIds, toggleBookmark, toggleLike } = useAudio();
  const episode = MOCK_EPISODES[0];
  const isCurrentActive = currentEpisode?.id === episode.id;
  const isBookmarked = bookmarkedIds.includes(episode.id);
  const isLiked = likedIds.includes(episode.id);

  return (
    <section className="py-20 max-w-7xl mx-auto px-4 md:px-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#FFB100]">
            Editor's Choice
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-[var(--text-primary)] mt-1">
            Featured Episode
          </h2>
        </div>
        <Link
          href="/episodes"
          className="hidden sm:flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] hover:text-[#FFB100] transition-colors"
        >
          <span>View All Episodes</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-3xl p-6 md:p-10 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative overflow-hidden group">
        {/* Decorative Glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#FFB100]/10 rounded-full blur-3xl pointer-events-none" />

        {/* Cover Art */}
        <div className="lg:col-span-5 relative">
          <img
            src={episode.coverImage}
            alt={episode.title}
            className="w-full aspect-[4/3] rounded-2xl object-cover shadow-xl group-hover:scale-[1.02] transition-transform duration-500"
          />
          <button
            onClick={() => playEpisode(episode)}
            className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-[#FFB100] text-[#111] flex items-center justify-center shadow-2xl shadow-[#FFB100]/40 hover:scale-110 active:scale-95 transition-transform"
          >
            {isCurrentActive && isPlaying ? (
              <Pause className="w-7 h-7 fill-current" />
            ) : (
              <Play className="w-7 h-7 fill-current ml-1" />
            )}
          </button>
        </div>

        {/* Episode Content */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-[#FFB100]/15 text-[#FFB100] text-xs font-bold uppercase">
              {episode.category}
            </span>
            <span className="flex items-center gap-1.5 text-xs text-[var(--text-muted)] font-medium">
              <Clock className="w-3.5 h-3.5" /> {episode.duration}
            </span>
            <span className="flex items-center gap-1.5 text-xs text-[var(--text-muted)] font-medium">
              <Calendar className="w-3.5 h-3.5" /> {episode.publishedAt}
            </span>
          </div>

          <Link href={`/episodes/${episode.id}`} className="block">
            <h3 className="text-2xl md:text-3xl font-extrabold text-[var(--text-primary)] hover:text-[#FFB100] transition-colors leading-snug">
              {episode.title}
            </h3>
          </Link>

          <p className="text-sm md:text-base text-[var(--text-secondary)] leading-relaxed">
            {episode.description}
          </p>

          {/* Host Info & Quick Actions */}
          <div className="pt-4 border-t border-[var(--border-color)] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img
                src={episode.host.avatar}
                alt={episode.host.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <div className="text-sm font-semibold text-[var(--text-primary)]">{episode.host.name}</div>
                <div className="text-xs text-[var(--text-muted)]">{episode.host.role}</div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => toggleLike(episode.id)}
                className={`p-2.5 rounded-xl border border-[var(--border-color)] transition-colors ${
                  isLiked ? "bg-red-500/10 border-red-500/30 text-red-500" : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                <Heart className={`w-4 h-4 ${isLiked ? "fill-current" : ""}`} />
              </button>

              <button
                onClick={() => toggleBookmark(episode.id)}
                className={`p-2.5 rounded-xl border border-[var(--border-color)] transition-colors ${
                  isBookmarked ? "bg-[#FFB100]/10 border-[#FFB100]/30 text-[#FFB100]" : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                <Bookmark className={`w-4 h-4 ${isBookmarked ? "fill-current" : ""}`} />
              </button>

              <button
                onClick={() => navigator.clipboard.writeText(window.location.href)}
                className="p-2.5 rounded-xl border border-[var(--border-color)] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                title="Share Link"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
