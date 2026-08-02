"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import { useAudio } from "@/context/AudioContext";
import { MOCK_EPISODES } from "@/data/mockData";
import { AudioWaveform } from "@/components/player/AudioWaveform";
import { Play, Pause, Bookmark, Heart, Share2, Download, MessageSquare, FileText, Clock, Sparkles, Send, Check } from "lucide-react";
import Link from "next/link";

export default function EpisodeDetailPage() {
  const params = useParams();
  const id = params?.id as string;
  const episode = MOCK_EPISODES.find((e) => e.id === id) || MOCK_EPISODES[0];

  const { currentEpisode, isPlaying, playEpisode, togglePlay, seek, currentTime, duration, bookmarkedIds, likedIds, toggleBookmark, toggleLike } = useAudio();

  const isCurrentActive = currentEpisode?.id === episode.id;
  const isBookmarked = bookmarkedIds.includes(episode.id);
  const isLiked = likedIds.includes(episode.id);

  const [activeTab, setActiveTab] = useState<"transcript" | "shownotes" | "comments">("transcript");
  const [comments, setComments] = useState([
    { id: "c1", author: "Alex Vance", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80", time: "2 hours ago", text: "The breakdown of test-time compute scaling at minute 12:30 blew my mind!" },
    { id: "c2", author: "Elena M.", avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80", time: "5 hours ago", text: "Lossless spatial audio on this episode sounds unreal through AirPods Pro." },
  ]);
  const [newCommentText, setNewCommentText] = useState("");
  const [downloaded, setDownloaded] = useState(false);

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (newCommentText) {
      setComments([
        ...comments,
        {
          id: Date.now().toString(),
          author: "You (Executive Listener)",
          avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
          time: "Just now",
          text: newCommentText,
        },
      ]);
      setNewCommentText("");
    }
  };

  const handleDownload = () => {
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 4000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 space-y-12">
      {/* Hero Cover Header */}
      <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-3xl p-6 md:p-12 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Cover */}
        <div className="lg:col-span-5 relative group">
          <img
            src={episode.coverImage}
            alt={episode.title}
            className="w-full aspect-square rounded-2xl object-cover shadow-xl"
          />
          <button
            onClick={() => playEpisode(episode)}
            className="absolute inset-0 m-auto w-20 h-20 rounded-full bg-[#FFB100] text-[#111] flex items-center justify-center shadow-2xl shadow-[#FFB100]/40 hover:scale-110 transition-transform"
          >
            {isCurrentActive && isPlaying ? (
              <Pause className="w-9 h-9 fill-current" />
            ) : (
              <Play className="w-9 h-9 fill-current ml-1" />
            )}
          </button>
        </div>

        {/* Content Info */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3.5 py-1 rounded-full bg-[#FFB100]/15 text-[#FFB100] text-xs font-bold uppercase tracking-wider">
              {episode.category}
            </span>
            <span className="text-xs text-[var(--text-muted)] font-mono">
              Published {episode.publishedAt}
            </span>
            <span className="text-xs text-[var(--text-muted)] font-mono flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> {episode.duration}
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-black text-[var(--text-primary)] leading-tight">
            {episode.title}
          </h1>

          <p className="text-base text-[var(--text-secondary)] leading-relaxed">
            {episode.description}
          </p>

          {/* Interactive Player Scrubber Section */}
          <div className="p-4 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-color)] space-y-3">
            <div className="flex items-center justify-between text-xs font-bold text-[var(--text-primary)]">
              <span>{isCurrentActive && isPlaying ? "Live Spatial Playback" : "Episode Waveform Preview"}</span>
              <span className="text-[#FFB100] font-mono">{episode.playsCount.toLocaleString()} Plays</span>
            </div>
            <AudioWaveform
              isPlaying={isCurrentActive && isPlaying}
              progress={isCurrentActive && duration ? currentTime / duration : 0.35}
              bars={episode.waveform}
              height={36}
              onSeek={(ratio) => {
                if (isCurrentActive) seek(ratio * duration);
                else playEpisode(episode);
              }}
            />
          </div>

          {/* Action Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <button
              onClick={() => playEpisode(episode)}
              className="px-8 py-3.5 rounded-full bg-[#FFB100] text-[#111111] font-extrabold text-sm shadow-xl shadow-[#FFB100]/20 hover:bg-[#ffbd1a] transition-all flex items-center gap-2"
            >
              {isCurrentActive && isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
              <span>{isCurrentActive && isPlaying ? "Pause Audio" : "Listen Now"}</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                onClick={handleDownload}
                className="px-4 py-2.5 rounded-xl border border-[var(--border-color)] text-xs font-bold text-[var(--text-primary)] hover:border-[#FFB100] transition-colors flex items-center gap-1.5"
              >
                {downloaded ? <Check className="w-4 h-4 text-[#25D366]" /> : <Download className="w-4 h-4" />}
                <span>{downloaded ? "Saved Offline" : "Download MP3"}</span>
              </button>

              <button
                onClick={() => toggleLike(episode.id)}
                className={`p-2.5 rounded-xl border border-[var(--border-color)] transition-colors ${
                  isLiked ? "bg-red-500/10 border-red-500/30 text-red-500" : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                <Heart className={`w-4 h-4 ${isLiked ? "fill-current" : ""}`} />
              </button>

              <button
                onClick={() => toggleBookmark(episode.id)}
                className={`p-2.5 rounded-xl border border-[var(--border-color)] transition-colors ${
                  isBookmarked ? "bg-[#FFB100]/10 border-[#FFB100]/30 text-[#FFB100]" : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                <Bookmark className={`w-4 h-4 ${isBookmarked ? "fill-current" : ""}`} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Detail Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Column: Interactive Tabs (Transcript, Show Notes, Comments) */}
        <div className="lg:col-span-8 space-y-6">
          <div className="flex items-center gap-3 border-b border-[var(--border-color)] pb-3">
            {[
              { id: "transcript", label: "Interactive Transcript", icon: FileText },
              { id: "shownotes", label: "Show Notes & Links", icon: Sparkles },
              { id: "comments", label: `Discussion (${comments.length})`, icon: MessageSquare },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeTab === tab.id
                    ? "bg-[#FFB100] text-[#111111]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Transcript View */}
          {activeTab === "transcript" && (
            <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-3xl p-6 space-y-4">
              <p className="text-xs text-[var(--text-muted)] italic">
                Click any timestamp to jump spatial playback to that exact moment.
              </p>
              <div className="space-y-4">
                {(episode.transcript || [
                  { timestamp: "00:00", speaker: episode.host.name, text: "Welcome to this edition of X-POD. Today we are diving into the frontier of spatial design and neural reasoning." },
                  { timestamp: "05:15", speaker: episode.guests?.[0]?.name || "Guest Specialist", text: "When we look at architectural breakthroughs, spatial compute allows full immersion without cognitive friction." },
                  { timestamp: "18:40", speaker: episode.host.name, text: "How does this change the developer paradigm for 120 FPS web applications?" },
                ]).map((t, idx) => (
                  <div
                    key={idx}
                    onClick={() => {
                      playEpisode(episode);
                      const parts = t.timestamp.split(":");
                      const secs = parseInt(parts[0]) * 60 + parseInt(parts[1]);
                      seek(secs);
                    }}
                    className="p-4 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-color)] hover:border-[#FFB100] transition-colors cursor-pointer space-y-1 group"
                  >
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-[#FFB100] font-bold group-hover:underline">{t.timestamp}</span>
                      <span className="font-bold text-[var(--text-primary)]">{t.speaker}</span>
                    </div>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{t.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Show Notes View */}
          {activeTab === "shownotes" && (
            <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-3xl p-6 space-y-4">
              <h3 className="text-lg font-bold text-[var(--text-primary)]">Key Timestamps & Resources</h3>
              <ul className="space-y-3 text-sm text-[var(--text-secondary)]">
                {(episode.showNotes || [
                  "00:00 - Introduction to Spatial Computing",
                  "12:30 - Transformer Architecture Limits",
                  "34:10 - Embodied Intelligence in Spatial VR",
                  "58:00 - Q&A with Executive Members",
                ]).map((note, i) => (
                  <li key={i} className="flex items-start gap-2 p-2 rounded-lg hover:bg-[var(--bg-tertiary)] transition-colors">
                    <span className="w-2 h-2 rounded-full bg-[#FFB100] mt-2 flex-shrink-0" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Comments View */}
          {activeTab === "comments" && (
            <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-3xl p-6 space-y-6">
              <form onSubmit={handleAddComment} className="space-y-3">
                <textarea
                  rows={3}
                  required
                  placeholder="Join the discussion... Share your thoughts on this episode."
                  value={newCommentText}
                  onChange={(e) => setNewCommentText(e.target.value)}
                  className="w-full p-4 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[#FFB100]"
                />
                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-[#FFB100] text-[#111] font-bold text-xs flex items-center gap-2 hover:bg-[#ffbd1a]"
                  >
                    Post Comment <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>

              <div className="space-y-4 pt-4 border-t border-[var(--border-color)]">
                {comments.map((c) => (
                  <div key={c.id} className="p-4 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-color)] space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <img src={c.avatar} alt={c.author} className="w-7 h-7 rounded-full object-cover" />
                        <span className="text-xs font-bold text-[var(--text-primary)]">{c.author}</span>
                      </div>
                      <span className="text-[10px] text-[var(--text-muted)]">{c.time}</span>
                    </div>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed pl-9">{c.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Sidebar: Host Profile & Up Next */}
        <div className="lg:col-span-4 space-y-6">
          {/* Host Card */}
          <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-3xl p-6 space-y-4">
            <div className="text-xs font-bold uppercase tracking-wider text-[#FFB100]">Hosted By</div>
            <div className="flex items-center gap-4">
              <img src={episode.host.avatar} alt={episode.host.name} className="w-14 h-14 rounded-2xl object-cover" />
              <div>
                <Link href={`/hosts/${episode.host.id}`} className="text-base font-extrabold text-[var(--text-primary)] hover:text-[#FFB100] transition-colors">
                  {episode.host.name}
                </Link>
                <div className="text-xs text-[var(--text-muted)]">{episode.host.role}</div>
              </div>
            </div>
            <Link
              href={`/hosts/${episode.host.id}`}
              className="w-full py-2.5 rounded-xl border border-[var(--border-color)] text-xs font-bold text-[var(--text-primary)] hover:border-[#FFB100] transition-colors flex items-center justify-center"
            >
              View Host Profile
            </Link>
          </div>

          {/* Recommended Episodes */}
          <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-3xl p-6 space-y-4">
            <div className="text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">Recommended For You</div>
            <div className="space-y-3">
              {MOCK_EPISODES.filter((e) => e.id !== episode.id).slice(0, 3).map((rec) => (
                <div key={rec.id} onClick={() => playEpisode(rec)} className="p-2.5 rounded-xl hover:bg-[var(--bg-tertiary)] transition-colors cursor-pointer flex items-center gap-3 group">
                  <img src={rec.coverImage} alt={rec.title} className="w-12 h-12 rounded-lg object-cover flex-shrink-0" />
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-[var(--text-primary)] group-hover:text-[#FFB100] transition-colors truncate">
                      {rec.title}
                    </div>
                    <div className="text-[10px] text-[var(--text-muted)]">{rec.duration}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
