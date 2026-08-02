"use client";

import React from "react";
import { useParams } from "next/navigation";
import { useAudio } from "@/context/AudioContext";
import { MOCK_CATEGORIES, MOCK_EPISODES } from "@/data/mockData";
import { Play, Pause, Clock, Bookmark, Heart, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function CategoryDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const category = MOCK_CATEGORIES.find((c) => c.slug === slug) || MOCK_CATEGORIES[0];

  const categoryEpisodes = MOCK_EPISODES.filter((e) => e.category === category.name);
  const displayEpisodes = categoryEpisodes.length > 0 ? categoryEpisodes : MOCK_EPISODES.slice(0, 4);

  const { currentEpisode, isPlaying, playEpisode, bookmarkedIds, likedIds, toggleBookmark, toggleLike } = useAudio();

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 space-y-10">
      <Link href="/categories" className="inline-flex items-center gap-2 text-xs font-bold text-[var(--text-muted)] hover:text-[#FFB100]">
        <ArrowLeft className="w-4 h-4" /> Back to Categories
      </Link>

      <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-3xl p-8 md:p-12 relative overflow-hidden">
        <div className="max-w-2xl space-y-3 relative z-10">
          <span className="px-3 py-1 rounded-full bg-[#FFB100]/20 text-[#FFB100] text-xs font-bold uppercase tracking-wider">
            Channel Category
          </span>
          <h1 className="text-4xl md:text-6xl font-black text-[var(--text-primary)]">
            {category.name}
          </h1>
          <p className="text-sm md:text-base text-[var(--text-secondary)]">
            {category.description}
          </p>
          <div className="pt-2 text-xs font-mono text-[var(--text-muted)]">
            {displayEpisodes.length} Episodes Available • {category.listenersCount} Active Subscribers
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayEpisodes.map((ep) => {
          const isCurrentActive = currentEpisode?.id === ep.id;
          const isBookmarked = bookmarkedIds.includes(ep.id);
          const isLiked = likedIds.includes(ep.id);

          return (
            <div
              key={ep.id}
              className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-3xl p-5 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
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

              <div className="pt-4 mt-4 border-t border-[var(--border-color)] flex items-center justify-between">
                <span className="text-xs font-medium text-[var(--text-muted)]">{ep.host.name}</span>
                <div className="flex items-center gap-1.5">
                  <button onClick={() => toggleLike(ep.id)} className={`p-1.5 rounded-lg ${isLiked ? "text-red-500 bg-red-500/10" : "text-[var(--text-muted)]"}`}>
                    <Heart className={`w-3.5 h-3.5 ${isLiked ? "fill-current" : ""}`} />
                  </button>
                  <button onClick={() => toggleBookmark(ep.id)} className={`p-1.5 rounded-lg ${isBookmarked ? "text-[#FFB100] bg-[#FFB100]/10" : "text-[var(--text-muted)]"}`}>
                    <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? "fill-current" : ""}`} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
