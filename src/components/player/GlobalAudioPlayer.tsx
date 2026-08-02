"use client";

import React, { useState } from "react";
import { useAudio } from "@/context/AudioContext";
import { AudioWaveform } from "./AudioWaveform";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  Pause,
  RotateCcw,
  RotateCw,
  Volume2,
  VolumeX,
  Bookmark,
  Heart,
  ListMusic,
  Maximize2,
  Minimize2,
  Sparkles,
  X,
  ChevronUp,
} from "lucide-react";
import Link from "next/link";

export const GlobalAudioPlayer: React.FC = () => {
  const {
    currentEpisode,
    isPlaying,
    currentTime,
    duration,
    volume,
    playbackRate,
    queue,
    isExpanded,
    bookmarkedIds,
    likedIds,
    togglePlay,
    seek,
    setVolume,
    setPlaybackRate,
    toggleBookmark,
    toggleLike,
    toggleExpand,
    playNext,
    playPrev,
    removeFromQueue,
  } = useAudio();

  const [showQueue, setShowQueue] = useState(false);
  const [showSpeedMenu, setShowSpeedMenu] = useState(false);

  if (!currentEpisode) return null;

  const progressRatio = duration ? currentTime / duration : 0;
  const isBookmarked = bookmarkedIds.includes(currentEpisode.id);
  const isLiked = likedIds.includes(currentEpisode.id);

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainder = Math.floor(secs % 60);
    return `${mins}:${remainder < 10 ? "0" : ""}${remainder}`;
  };

  return (
    <>
      {/* Sticky Bottom Mini Player Bar */}
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="fixed bottom-4 left-4 right-4 md:left-8 md:right-8 z-[9000]"
      >
        <div className="glass-panel bg-[var(--bg-secondary)]/90 backdrop-blur-2xl border border-[var(--border-color)] rounded-2xl p-3 md:p-4 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Track Info */}
          <div className="flex items-center gap-3.5 w-full md:w-1/3 min-w-0">
            <div className="relative group flex-shrink-0 cursor-pointer" onClick={toggleExpand}>
              <img
                src={currentEpisode.coverImage}
                alt={currentEpisode.title}
                className="w-12 h-12 md:w-14 md:h-14 rounded-xl object-cover shadow-md transition-transform group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/40 rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-4 h-4 text-white" />
              </div>
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#FFB100]/15 text-[#FFB100]">
                  {currentEpisode.category}
                </span>
                <span className="text-xs text-[var(--text-muted)] truncate hidden sm:inline">
                  Hosted by {currentEpisode.host.name}
                </span>
              </div>
              <Link
                href={`/episodes/${currentEpisode.id}`}
                className="text-sm font-semibold text-[var(--text-primary)] hover:text-[#FFB100] transition-colors truncate block mt-0.5"
              >
                {currentEpisode.title}
              </Link>
            </div>
          </div>

          {/* Center Playback Controls & Waveform */}
          <div className="flex flex-col items-center gap-1.5 w-full md:w-1/3">
            <div className="flex items-center gap-4">
              <button
                onClick={() => seek(Math.max(0, currentTime - 15))}
                className="p-1.5 text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                title="Rewind 15s"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              <button
                onClick={togglePlay}
                className="w-11 h-11 rounded-full bg-[#FFB100] hover:bg-[#ffbd1a] text-[#111111] flex items-center justify-center shadow-lg shadow-[#FFB100]/25 transition-transform active:scale-95"
              >
                {isPlaying ? (
                  <Pause className="w-5 h-5 fill-current" />
                ) : (
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                )}
              </button>

              <button
                onClick={() => seek(Math.min(duration, currentTime + 15))}
                className="p-1.5 text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                title="Forward 15s"
              >
                <RotateCw className="w-4 h-4" />
              </button>
            </div>

            {/* Time & Scrubber Slider */}
            <div className="w-full flex items-center gap-3 text-xs font-mono text-[var(--text-muted)]">
              <span>{formatTime(currentTime)}</span>
              <div className="flex-1 relative flex items-center">
                <AudioWaveform
                  isPlaying={isPlaying}
                  progress={progressRatio}
                  bars={currentEpisode.waveform}
                  height={24}
                  onSeek={(ratio) => seek(ratio * duration)}
                />
              </div>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          {/* Right Action Tools & Volume */}
          <div className="flex items-center justify-end gap-3 w-full md:w-1/3">
            {/* Speed Selector */}
            <div className="relative">
              <button
                onClick={() => setShowSpeedMenu(!showSpeedMenu)}
                className="px-2 py-1 text-xs font-mono font-semibold text-[var(--text-muted)] hover:text-[var(--text-primary)] rounded bg-[var(--bg-tertiary)] transition-colors"
              >
                {playbackRate}x
              </button>
              {showSpeedMenu && (
                <div className="absolute bottom-full mb-2 right-0 bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl shadow-xl p-1 z-50 flex flex-col gap-1 min-w-[70px]">
                  {[0.75, 1.0, 1.25, 1.5, 2.0].map((rate) => (
                    <button
                      key={rate}
                      onClick={() => {
                        setPlaybackRate(rate);
                        setShowSpeedMenu(false);
                      }}
                      className={`text-xs px-2.5 py-1 rounded-lg text-left ${
                        playbackRate === rate
                          ? "bg-[#FFB100] text-[#111]"
                          : "text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)]"
                      }`}
                    >
                      {rate}x
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Like */}
            <button
              onClick={() => toggleLike(currentEpisode.id)}
              className={`p-2 rounded-xl transition-colors ${
                isLiked ? "text-red-500 bg-red-500/10" : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              <Heart className={`w-4 h-4 ${isLiked ? "fill-current" : ""}`} />
            </button>

            {/* Bookmark */}
            <button
              onClick={() => toggleBookmark(currentEpisode.id)}
              className={`p-2 rounded-xl transition-colors ${
                isBookmarked ? "text-[#FFB100] bg-[#FFB100]/10" : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? "fill-current" : ""}`} />
            </button>

            {/* Queue Toggle */}
            <button
              onClick={() => setShowQueue(!showQueue)}
              className="relative p-2 rounded-xl text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
              title="Up Next Queue"
            >
              <ListMusic className="w-4 h-4" />
              {queue.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#FFB100] text-[#111] text-[9px] font-bold flex items-center justify-center">
                  {queue.length}
                </span>
              )}
            </button>

            {/* Volume */}
            <div className="hidden lg:flex items-center gap-2">
              <button
                onClick={() => setVolume(volume === 0 ? 0.8 : 0)}
                className="text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                {volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={volume}
                onChange={(e) => setVolume(parseFloat(e.target.value))}
                className="w-16 h-1 accent-[#FFB100] bg-[var(--bg-tertiary)] rounded-lg cursor-pointer"
              />
            </div>

            {/* Expand Drawer Button */}
            <button
              onClick={toggleExpand}
              className="p-2 rounded-xl text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
            >
              <ChevronUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Up Next Queue Drawer */}
      <AnimatePresence>
        {showQueue && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-24 right-4 md:right-8 z-[9001] w-80 max-w-[calc(100vw-2rem)] bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-2xl shadow-2xl p-4 overflow-hidden"
          >
            <div className="flex items-center justify-between pb-3 border-b border-[var(--border-color)] mb-3">
              <div className="flex items-center gap-2">
                <ListMusic className="w-4 h-4 text-[#FFB100]" />
                <span className="text-sm font-semibold text-[var(--text-primary)]">Up Next Queue</span>
              </div>
              <button onClick={() => setShowQueue(false)} className="text-[var(--text-muted)] hover:text-[var(--text-primary)]">
                <X className="w-4 h-4" />
              </button>
            </div>

            {queue.length === 0 ? (
              <div className="py-8 text-center text-xs text-[var(--text-muted)]">
                No episodes queued. Add any episode from the library!
              </div>
            ) : (
              <div className="max-h-60 overflow-y-auto space-y-2">
                {queue.map((ep) => (
                  <div
                    key={ep.id}
                    className="flex items-center justify-between p-2 rounded-xl hover:bg-[var(--bg-tertiary)] transition-colors group"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img src={ep.coverImage} alt={ep.title} className="w-9 h-9 rounded-lg object-cover flex-shrink-0" />
                      <div className="truncate">
                        <div className="text-xs font-semibold text-[var(--text-primary)] truncate">{ep.title}</div>
                        <div className="text-[10px] text-[var(--text-muted)]">{ep.duration}</div>
                      </div>
                    </div>
                    <button
                      onClick={() => removeFromQueue(ep.id)}
                      className="text-[var(--text-muted)] hover:text-red-500 p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Expanded Full-Screen Overlay View */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, y: "100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[9999] bg-[var(--bg-primary)] p-6 md:p-12 overflow-y-auto flex flex-col justify-between"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#FFB100]" />
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                  Now Playing • Spatial Mode
                </span>
              </div>
              <button
                onClick={toggleExpand}
                className="p-3 rounded-full bg-[var(--bg-tertiary)] text-[var(--text-primary)] hover:bg-[#FFB100] hover:text-[#111] transition-colors"
              >
                <Minimize2 className="w-5 h-5" />
              </button>
            </div>

            <div className="max-w-4xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center my-auto py-8">
              {/* Cover Art */}
              <div className="relative group">
                <img
                  src={currentEpisode.coverImage}
                  alt={currentEpisode.title}
                  className="w-full aspect-square rounded-3xl object-cover shadow-2xl border border-[var(--border-color)]"
                />
              </div>

              {/* Episode Info & Transcript Snippet */}
              <div className="space-y-6">
                <div>
                  <span className="px-3 py-1 rounded-full bg-[#FFB100]/20 text-[#FFB100] text-xs font-bold tracking-wide uppercase">
                    {currentEpisode.category}
                  </span>
                  <h1 className="text-2xl md:text-4xl font-extrabold text-[var(--text-primary)] mt-4 leading-tight">
                    {currentEpisode.title}
                  </h1>
                  <p className="text-sm md:text-base text-[var(--text-secondary)] mt-3 leading-relaxed">
                    {currentEpisode.description}
                  </p>
                </div>

                <div className="flex items-center gap-4 py-4 border-y border-[var(--border-color)]">
                  <img
                    src={currentEpisode.host.avatar}
                    alt={currentEpisode.host.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="text-sm font-semibold text-[var(--text-primary)]">{currentEpisode.host.name}</div>
                    <div className="text-xs text-[var(--text-muted)]">{currentEpisode.host.role}</div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <button
                    onClick={togglePlay}
                    className="px-8 py-4 rounded-2xl bg-[#FFB100] text-[#111111] font-bold text-base shadow-xl shadow-[#FFB100]/25 hover:bg-[#ffbd1a] transition-all flex items-center gap-3"
                  >
                    {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current" />}
                    {isPlaying ? "Pause Episode" : "Play Episode"}
                  </button>
                  <Link
                    href={`/episodes/${currentEpisode.id}`}
                    onClick={toggleExpand}
                    className="px-6 py-4 rounded-2xl border border-[var(--border-color)] hover:border-[var(--text-primary)] text-sm font-semibold text-[var(--text-primary)] transition-colors"
                  >
                    View Full Show Notes & Transcript
                  </Link>
                </div>
              </div>
            </div>

            <div className="text-center text-xs text-[var(--text-muted)]">
              X-POD Lossless Audio Engine • 320kbps 96kHz Spatial Processing
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
