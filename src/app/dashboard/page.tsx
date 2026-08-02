"use client";

import React from "react";
import { useAudio } from "@/context/AudioContext";
import { MOCK_EPISODES } from "@/data/mockData";
import { Play, Pause, Clock, Sparkles, TrendingUp, Heart, Bookmark } from "lucide-react";
import Link from "next/link";

export default function DashboardOverviewPage() {
  const { currentEpisode, isPlaying, playEpisode } = useAudio();
  const recentEpisode = MOCK_EPISODES[0];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-black text-[var(--text-primary)]">Welcome back, Alex</h1>
        <p className="text-xs text-[var(--text-muted)] mt-1">Here is your daily audio digest and quick resume player.</p>
      </div>

      {/* Quick Resume Active Track Card */}
      <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-3xl p-6 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4 min-w-0">
          <img src={recentEpisode.coverImage} alt={recentEpisode.title} className="w-16 h-16 rounded-2xl object-cover" />
          <div className="min-w-0">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#FFB100]">Resume Listening</span>
            <div className="text-base font-extrabold text-[var(--text-primary)] truncate mt-0.5">{recentEpisode.title}</div>
            <div className="text-xs text-[var(--text-muted)]">34% Completed • 28 mins remaining</div>
          </div>
        </div>

        <button
          onClick={() => playEpisode(recentEpisode)}
          className="px-6 py-3 rounded-2xl bg-[#FFB100] text-[#111] font-bold text-xs flex items-center gap-2 hover:bg-[#ffbd1a] flex-shrink-0"
        >
          {currentEpisode?.id === recentEpisode.id && isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
          <span>{currentEpisode?.id === recentEpisode.id && isPlaying ? "Pause Audio" : "Resume Stream"}</span>
        </button>
      </div>

      {/* Recommended Grid */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--text-primary)]">Recommended For You Today</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {MOCK_EPISODES.slice(1, 5).map((ep) => (
            <div key={ep.id} className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-2xl p-4 flex items-center justify-between gap-4 hover:border-[#FFB100] transition-colors">
              <div className="flex items-center gap-3 min-w-0">
                <img src={ep.coverImage} alt={ep.title} className="w-12 h-12 rounded-xl object-cover flex-shrink-0" />
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[var(--text-primary)] truncate">{ep.title}</div>
                  <div className="text-[10px] text-[var(--text-muted)]">{ep.host.name} • {ep.duration}</div>
                </div>
              </div>
              <button onClick={() => playEpisode(ep)} className="p-2.5 rounded-full bg-[#FFB100] text-[#111]">
                <Play className="w-4 h-4 fill-current ml-0.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
