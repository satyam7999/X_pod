"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MOCK_HOSTS } from "@/data/mockData";
import { Star, Users, Mic, ArrowRight, UserPlus, Check } from "lucide-react";

export const TopHosts: React.FC = () => {
  const [followingIds, setFollowingIds] = useState<string[]>(["host-1"]);

  const toggleFollow = (id: string) => {
    setFollowingIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  return (
    <section className="py-20 max-w-7xl mx-auto px-4 md:px-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#FFB100]">
            World-Class Voices
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-[var(--text-primary)] mt-1">
            Leading Podcasters
          </h2>
        </div>
        <Link
          href="/hosts"
          className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] hover:text-[#FFB100] transition-colors"
        >
          <span>View All Hosts</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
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
                    className="w-20 h-20 rounded-2xl object-cover shadow-md mx-auto group-hover:scale-105 transition-transform"
                  />
                  <div className="absolute -bottom-2 right-1/2 translate-x-1/2 bg-[#FFB100] text-[#111] text-[10px] font-extrabold px-2 py-0.5 rounded-full flex items-center gap-1 shadow">
                    <Star className="w-3 h-3 fill-current" /> {host.rating}
                  </div>
                </div>

                <div className="text-center pt-2">
                  <Link
                    href={`/hosts/${host.id}`}
                    className="text-lg font-extrabold text-[var(--text-primary)] hover:text-[#FFB100] transition-colors block"
                  >
                    {host.name}
                  </Link>
                  <div className="text-xs text-[#FFB100] font-semibold mt-0.5">
                    {host.role}
                  </div>
                  <p className="text-xs text-[var(--text-muted)] mt-2 line-clamp-3 leading-relaxed">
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
    </section>
  );
};
