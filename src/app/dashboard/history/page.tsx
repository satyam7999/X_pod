"use client";

import React from "react";
import { useAudio } from "@/context/AudioContext";
import { MOCK_EPISODES } from "@/data/mockData";
import { History, Play, Pause, Clock } from "lucide-react";
import Link from "next/link";

export default function HistoryPage() {
  const { listeningHistory, playEpisode, currentEpisode, isPlaying } = useAudio();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-[var(--text-primary)]">Listening History</h1>
        <p className="text-xs text-[var(--text-muted)] mt-1">Chronological log of spatial audio episodes played on your account.</p>
      </div>

      <div className="space-y-3">
        {listeningHistory.map((item, idx) => {
          const episode = MOCK_EPISODES.find((e) => e.id === item.episodeId) || MOCK_EPISODES[0];
          const isCurrentActive = currentEpisode?.id === episode.id;

          return (
            <div key={idx} className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-2xl p-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <img src={episode.coverImage} alt={episode.title} className="w-12 h-12 rounded-xl object-cover" />
                <div className="min-w-0">
                  <Link href={`/episodes/${episode.id}`} className="text-sm font-bold text-[var(--text-primary)] hover:text-[#FFB100] truncate block">
                    {episode.title}
                  </Link>
                  <div className="text-xs text-[var(--text-muted)]">Played on {item.date} • {episode.duration}</div>
                </div>
              </div>

              <button onClick={() => playEpisode(episode)} className="p-2.5 rounded-full bg-[#FFB100] text-[#111]">
                {isCurrentActive && isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
