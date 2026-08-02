"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MOCK_HOSTS } from "@/data/mockData";
import { Star, Users, Mic, UserPlus, Check } from "lucide-react";

export default function HostsPage() {
  const [followingIds, setFollowingIds] = useState<string[]>(["host-1"]);

  const toggleFollow = (id: string) => {
    setFollowingIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 space-y-10">
      <div className="max-w-2xl space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-[#FFB100]">
          Creator Guild
        </span>
        <h1 className="text-4xl md:text-6xl font-black text-[var(--text-primary)] tracking-tight">
          Leading Podcasters
        </h1>
        <p className="text-base text-[var(--text-secondary)]">
          Meet the visionary voices shaping artificial intelligence, high-performance neuroscience, spatial UX, and macro-economics.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {MOCK_HOSTS.map((host) => {
          const isFollowing = followingIds.includes(host.id);

          return (
            <div
              key={host.id}
              className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-3xl p-6 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="relative">
                  <img
                    src={host.avatar}
                    alt={host.name}
                    className="w-24 h-24 rounded-2xl object-cover shadow-md mx-auto group-hover:scale-105 transition-transform"
                  />
                  <div className="absolute -bottom-2 right-1/2 translate-x-1/2 bg-[#FFB100] text-[#111] text-[10px] font-extrabold px-2 py-0.5 rounded-full flex items-center gap-1 shadow">
                    <Star className="w-3 h-3 fill-current" /> {host.rating}
                  </div>
                </div>

                <div className="text-center pt-2">
                  <Link
                    href={`/hosts/${host.id}`}
                    className="text-xl font-black text-[var(--text-primary)] hover:text-[#FFB100] transition-colors block"
                  >
                    {host.name}
                  </Link>
                  <div className="text-xs text-[#FFB100] font-semibold mt-0.5">
                    {host.role}
                  </div>
                  <p className="text-xs text-[var(--text-muted)] mt-2 leading-relaxed line-clamp-3">
                    {host.bio}
                  </p>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-[var(--border-color)] flex items-center justify-between gap-2">
                <div className="text-xs text-[var(--text-muted)]">
                  <span className="font-bold text-[var(--text-primary)] block">
                    {(host.followersCount / 1000).toFixed(0)}k
                  </span>
                  Followers
                </div>

                <button
                  onClick={() => toggleFollow(host.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                    isFollowing
                      ? "bg-[var(--bg-tertiary)] text-[var(--text-primary)]"
                      : "bg-[#FFB100] text-[#111111] hover:bg-[#ffbd1a] shadow-md"
                  }`}
                >
                  {isFollowing ? (
                    <>
                      <Check className="w-3.5 h-3.5" /> Following
                    </>
                  ) : (
                    <>
                      <UserPlus className="w-3.5 h-3.5" /> Follow
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
