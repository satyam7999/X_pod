"use client";

import React, { useState } from "react";
import { useCommandPalette } from "@/context/CommandPaletteContext";
import { useAudio } from "@/context/AudioContext";
import { MOCK_EPISODES, MOCK_HOSTS, MOCK_CATEGORIES } from "@/data/mockData";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Play, Pause, Compass, Mic, Folder, ArrowRight, X } from "lucide-react";
import Link from "next/link";

export const CommandPalette: React.FC = () => {
  const { isOpen, closePalette } = useCommandPalette();
  const { playEpisode, isPlaying, togglePlay, currentEpisode } = useAudio();
  const [query, setQuery] = useState("");

  if (!isOpen) return null;

  const filteredEpisodes = MOCK_EPISODES.filter(
    (e) =>
      e.title.toLowerCase().includes(query.toLowerCase()) ||
      e.category.toLowerCase().includes(query.toLowerCase()) ||
      e.host.name.toLowerCase().includes(query.toLowerCase())
  );

  const filteredHosts = MOCK_HOSTS.filter((h) =>
    h.name.toLowerCase().includes(query.toLowerCase())
  );

  const filteredCategories = MOCK_CATEGORIES.filter((c) =>
    c.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[9990] flex items-start justify-center pt-20 px-4 bg-black/60 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          transition={{ duration: 0.2 }}
          className="w-full max-w-2xl bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-2xl shadow-2xl overflow-hidden"
        >
          {/* Search Header */}
          <div className="relative flex items-center px-4 border-b border-[var(--border-color)]">
            <Search className="w-5 h-5 text-[var(--text-muted)] mr-3" />
            <input
              type="text"
              autoFocus
              placeholder="Search episodes, hosts, categories or commands (Ctrl + K)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full py-4 text-base bg-transparent text-[var(--text-primary)] focus:outline-none placeholder-[var(--text-muted)] font-medium"
            />
            <button
              onClick={closePalette}
              className="p-2 text-[var(--text-muted)] hover:text-[var(--text-primary)] rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Results List */}
          <div className="max-h-[60vh] overflow-y-auto p-4 space-y-6">
            {/* Playback Controls */}
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] px-3 mb-2">
                Quick Actions
              </div>
              <button
                onClick={() => {
                  togglePlay();
                  closePalette();
                }}
                className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-[var(--bg-tertiary)] transition-colors group text-left"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#FFB100]/20 flex items-center justify-center text-[#FFB100]">
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[var(--text-primary)]">
                      {isPlaying ? "Pause Playback" : "Resume Playback"}
                    </div>
                    <div className="text-xs text-[var(--text-muted)]">
                      {currentEpisode?.title || "No track active"}
                    </div>
                  </div>
                </div>
                <span className="text-xs text-[var(--text-muted)] group-hover:text-[var(--text-primary)]">
                  Space
                </span>
              </button>
            </div>

            {/* Matching Episodes */}
            {filteredEpisodes.length > 0 && (
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] px-3 mb-2 flex items-center gap-2">
                  <Compass className="w-3.5 h-3.5" /> Episodes ({filteredEpisodes.length})
                </div>
                <div className="space-y-1">
                  {filteredEpisodes.slice(0, 4).map((ep) => (
                    <div
                      key={ep.id}
                      onClick={() => {
                        playEpisode(ep);
                        closePalette();
                      }}
                      className="flex items-center justify-between p-3 rounded-xl hover:bg-[var(--bg-tertiary)] transition-colors cursor-pointer group"
                    >
                      <div className="flex items-center gap-3 overflow-hidden">
                        <img
                          src={ep.coverImage}
                          alt={ep.title}
                          className="w-10 h-10 rounded-lg object-cover flex-shrink-0"
                        />
                        <div className="truncate">
                          <div className="text-sm font-medium text-[var(--text-primary)] truncate group-hover:text-[#FFB100] transition-colors">
                            {ep.title}
                          </div>
                          <div className="text-xs text-[var(--text-muted)]">
                            {ep.host.name} • {ep.duration}
                          </div>
                        </div>
                      </div>
                      <Play className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[#FFB100] flex-shrink-0" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Matching Hosts */}
            {filteredHosts.length > 0 && (
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] px-3 mb-2 flex items-center gap-2">
                  <Mic className="w-3.5 h-3.5" /> Hosts ({filteredHosts.length})
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {filteredHosts.map((host) => (
                    <Link
                      key={host.id}
                      href={`/hosts/${host.id}`}
                      onClick={closePalette}
                      className="flex items-center gap-3 p-3 rounded-xl hover:bg-[var(--bg-tertiary)] transition-colors group"
                    >
                      <img
                        src={host.avatar}
                        alt={host.name}
                        className="w-8 h-8 rounded-full object-cover"
                      />
                      <div className="truncate">
                        <div className="text-sm font-medium text-[var(--text-primary)] truncate group-hover:text-[#FFB100]">
                          {host.name}
                        </div>
                        <div className="text-[11px] text-[var(--text-muted)] truncate">
                          {host.role}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Quick Pages */}
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] px-3 mb-2 flex items-center gap-2">
                <Folder className="w-3.5 h-3.5" /> Navigation
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: "Episodes", href: "/episodes" },
                  { label: "Categories", href: "/categories" },
                  { label: "Hosts", href: "/hosts" },
                  { label: "Pricing", href: "/pricing" },
                  { label: "Dashboard", href: "/dashboard" },
                  { label: "Blog", href: "/blog" },
                ].map((nav) => (
                  <Link
                    key={nav.href}
                    href={nav.href}
                    onClick={closePalette}
                    className="flex items-center justify-between p-2.5 rounded-lg border border-[var(--border-color)] hover:border-[#FFB100] hover:bg-[var(--bg-tertiary)] transition-all text-xs font-medium text-[var(--text-primary)]"
                  >
                    <span>{nav.label}</span>
                    <ArrowRight className="w-3 h-3 text-[var(--text-muted)]" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="p-3 border-t border-[var(--border-color)] bg-[var(--bg-primary)]/50 text-[11px] text-[var(--text-muted)] flex items-center justify-between">
            <span>Press <kbd className="px-1.5 py-0.5 bg-[var(--bg-tertiary)] rounded border border-[var(--border-color)] font-mono">ESC</kbd> to exit</span>
            <span>X-POD Command Engine</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
