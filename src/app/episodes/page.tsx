"use client";

import React, { useState } from "react";
import { useAudio } from "@/context/AudioContext";
import { MOCK_EPISODES, MOCK_CATEGORIES } from "@/data/mockData";
import { Play, Pause, Search, Filter, Clock, Bookmark, Heart, Grid, List } from "lucide-react";
import Link from "next/link";

export default function EpisodesPage() {
  const { currentEpisode, isPlaying, playEpisode, bookmarkedIds, likedIds, toggleBookmark, toggleLike } = useAudio();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const filteredEpisodes = MOCK_EPISODES.filter((ep) => {
    const matchesSearch =
      ep.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ep.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ep.host.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || ep.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 space-y-10">
      {/* Page Header */}
      <div className="space-y-4 max-w-2xl">
        <span className="text-xs font-bold uppercase tracking-widest text-[#FFB100]">
          Audio Library
        </span>
        <h1 className="text-4xl md:text-6xl font-black text-[var(--text-primary)] tracking-tight">
          All Episodes
        </h1>
        <p className="text-base text-[var(--text-secondary)]">
          Explore our complete catalog of spatial podcasts, technical masterclasses, and executive dialogues.
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-color)]">
        {/* Search Input */}
        <div className="relative w-full md:w-96">
          <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search titles, hosts, or keywords..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[#FFB100]"
          />
        </div>

        {/* Categories Pills */}
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto py-1">
          {["All", ...MOCK_CATEGORIES.map((c) => c.name)].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-colors ${
                selectedCategory === cat
                  ? "bg-[#FFB100] text-[#111111]"
                  : "bg-[var(--bg-primary)] border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid/List View Toggle */}
        <div className="hidden sm:flex items-center gap-1 p-1 bg-[var(--bg-tertiary)] rounded-xl border border-[var(--border-color)]">
          <button
            onClick={() => setViewMode("grid")}
            className={`p-2 rounded-lg ${viewMode === "grid" ? "bg-[#FFB100] text-[#111]" : "text-[var(--text-muted)]"}`}
          >
            <Grid className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode("list")}
            className={`p-2 rounded-lg ${viewMode === "list" ? "bg-[#FFB100] text-[#111]" : "text-[var(--text-muted)]"}`}
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Episodes List Display */}
      {filteredEpisodes.length === 0 ? (
        <div className="text-center py-20 bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-3xl space-y-3">
          <Filter className="w-10 h-10 text-[var(--text-muted)] mx-auto" />
          <h3 className="text-lg font-bold text-[var(--text-primary)]">No matching episodes found</h3>
          <p className="text-xs text-[var(--text-muted)]">Try adjusting your search terms or category filter.</p>
        </div>
      ) : viewMode === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEpisodes.map((ep) => {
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
                    <img
                      src={ep.coverImage}
                      alt={ep.title}
                      className="w-full aspect-video rounded-2xl object-cover"
                    />
                    <button
                      onClick={() => playEpisode(ep)}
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
                      {ep.category}
                    </span>
                    <span className="flex items-center gap-1 font-mono">
                      <Clock className="w-3.5 h-3.5" /> {ep.duration}
                    </span>
                  </div>

                  <Link href={`/episodes/${ep.id}`}>
                    <h3 className="text-lg font-extrabold text-[var(--text-primary)] group-hover:text-[#FFB100] transition-colors line-clamp-2 leading-snug">
                      {ep.title}
                    </h3>
                  </Link>

                  <p className="text-xs text-[var(--text-muted)] line-clamp-2 leading-relaxed">
                    {ep.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-[var(--border-color)] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <img
                      src={ep.host.avatar}
                      alt={ep.host.name}
                      className="w-6 h-6 rounded-full object-cover"
                    />
                    <span className="text-xs font-medium text-[var(--text-muted)]">
                      {ep.host.name}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => toggleLike(ep.id)}
                      className={`p-1.5 rounded-lg transition-colors ${
                        isLiked ? "text-red-500 bg-red-500/10" : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      <Heart className={`w-3.5 h-3.5 ${isLiked ? "fill-current" : ""}`} />
                    </button>
                    <button
                      onClick={() => toggleBookmark(ep.id)}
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
      ) : (
        <div className="space-y-4">
          {filteredEpisodes.map((ep) => {
            const isCurrentActive = currentEpisode?.id === ep.id;
            const isBookmarked = bookmarkedIds.includes(ep.id);
            const isLiked = likedIds.includes(ep.id);

            return (
              <div
                key={ep.id}
                className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 hover:border-[#FFB100] transition-colors"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <img
                    src={ep.coverImage}
                    alt={ep.title}
                    className="w-20 h-20 rounded-xl object-cover flex-shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#FFB100]">
                        {ep.category}
                      </span>
                      <span className="text-xs text-[var(--text-muted)]">• {ep.duration}</span>
                    </div>
                    <Link
                      href={`/episodes/${ep.id}`}
                      className="text-base font-extrabold text-[var(--text-primary)] hover:text-[#FFB100] transition-colors truncate block mt-0.5"
                    >
                      {ep.title}
                    </Link>
                    <p className="text-xs text-[var(--text-muted)] truncate max-w-xl mt-1">
                      {ep.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 flex-shrink-0">
                  <button
                    onClick={() => playEpisode(ep)}
                    className="px-5 py-2.5 rounded-full bg-[#FFB100] text-[#111] font-bold text-xs flex items-center gap-2 hover:bg-[#ffbd1a] transition-all"
                  >
                    {isCurrentActive && isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
                    <span>{isCurrentActive && isPlaying ? "Pause" : "Play"}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
