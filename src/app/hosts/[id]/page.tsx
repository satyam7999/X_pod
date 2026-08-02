"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import { useAudio } from "@/context/AudioContext";
import { MOCK_HOSTS, MOCK_EPISODES } from "@/data/mockData";
import { Star, Users, Mic, UserPlus, Check, ArrowLeft, Play, Pause, Clock } from "lucide-react";
import Link from "next/link";

export default function HostProfilePage() {
  const params = useParams();
  const id = params?.id as string;
  const host = MOCK_HOSTS.find((h) => h.id === id) || MOCK_HOSTS[0];

  const hostEpisodes = MOCK_EPISODES.filter((e) => e.host.name === host.name || e.host.id === host.id);
  const displayEpisodes = hostEpisodes.length > 0 ? hostEpisodes : MOCK_EPISODES.slice(0, 3);

  const { currentEpisode, isPlaying, playEpisode } = useAudio();
  const [isFollowing, setIsFollowing] = useState(false);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 space-y-10">
      <Link href="/hosts" className="inline-flex items-center gap-2 text-xs font-bold text-[var(--text-muted)] hover:text-[#FFB100]">
        <ArrowLeft className="w-4 h-4" /> Back to Creator Guild
      </Link>

      {/* Host Banner Card */}
      <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center gap-8">
        <img
          src={host.avatar}
          alt={host.name}
          className="w-36 h-36 md:w-44 md:h-44 rounded-3xl object-cover shadow-2xl flex-shrink-0"
        />

        <div className="space-y-4 flex-1 text-center md:text-left">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
            <span className="px-3 py-1 rounded-full bg-[#FFB100]/20 text-[#FFB100] text-xs font-bold uppercase tracking-wider">
              Verified Creator
            </span>
            <span className="text-xs text-[var(--text-muted)] font-bold flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-[#FFB100] text-[#FFB100]" /> {host.rating} Rating
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-black text-[var(--text-primary)]">
            {host.name}
          </h1>

          <div className="text-sm font-bold text-[#FFB100]">
            {host.role}
          </div>

          <p className="text-sm text-[var(--text-secondary)] max-w-2xl leading-relaxed">
            {host.bio}
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-4">
            <button
              onClick={() => setIsFollowing(!isFollowing)}
              className={`px-6 py-3 rounded-xl font-bold text-xs flex items-center gap-2 transition-all shadow-md ${
                isFollowing ? "bg-[var(--bg-tertiary)] text-[var(--text-primary)]" : "bg-[#FFB100] text-[#111] hover:bg-[#ffbd1a]"
              }`}
            >
              {isFollowing ? <Check className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />}
              <span>{isFollowing ? "Following Creator" : "Follow Creator"}</span>
            </button>

            <div className="text-xs text-[var(--text-muted)] font-mono">
              {(host.followersCount / 1000).toFixed(0)}k Followers • {host.episodesCount} Episodes Released
            </div>
          </div>
        </div>
      </div>

      {/* Shows Hosted */}
      <div className="space-y-6">
        <h2 className="text-2xl font-black text-[var(--text-primary)]">Episodes Hosted by {host.name}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayEpisodes.map((ep) => {
            const isCurrentActive = currentEpisode?.id === ep.id;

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
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
