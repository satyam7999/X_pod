"use client";

import React from "react";
import { useAudio } from "@/context/AudioContext";
import { MOCK_EPISODES } from "@/data/mockData";
import { Play, Pause, Bookmark, Trash2 } from "lucide-react";
import Link from "next/link";

export default function SavedPodcastsPage() {
  const { bookmarkedIds, toggleBookmark, playEpisode, currentEpisode, isPlaying } = useAudio();
  const savedEpisodes = MOCK_EPISODES.filter((ep) => bookmarkedIds.includes(ep.id));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-[var(--text-primary)]">Saved & Bookmarked Podcasts</h1>
        <p className="text-xs text-[var(--text-muted)] mt-1">Episodes you have bookmarked for deep study or future listening.</p>
      </div>

      {savedEpisodes.length === 0 ? (
        <div className="py-16 text-center bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-3xl space-y-2">
          <Bookmark className="w-8 h-8 text-[var(--text-muted)] mx-auto" />
          <div className="text-sm font-bold text-[var(--text-primary)]">No saved podcasts yet</div>
          <p className="text-xs text-[var(--text-muted)]">Click the bookmark icon on any episode to add it here.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {savedEpisodes.map((ep) => {
            const isCurrentActive = currentEpisode?.id === ep.id;

            return (
              <div key={ep.id} className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-2xl p-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <img src={ep.coverImage} alt={ep.title} className="w-12 h-12 rounded-xl object-cover" />
                  <div className="min-w-0">
                    <Link href={`/episodes/${ep.id}`} className="text-sm font-bold text-[var(--text-primary)] hover:text-[#FFB100] truncate block">
                      {ep.title}
                    </Link>
                    <div className="text-xs text-[var(--text-muted)]">{ep.category} • {ep.duration}</div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button onClick={() => playEpisode(ep)} className="p-2.5 rounded-full bg-[#FFB100] text-[#111]">
                    {isCurrentActive && isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
                  </button>
                  <button onClick={() => toggleBookmark(ep.id)} className="p-2.5 rounded-xl text-red-500 hover:bg-red-500/10">
                    <Trash2 className="w-4 h-4" />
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
