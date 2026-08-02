"use client";

import React from "react";
import { MOCK_EPISODES } from "@/data/mockData";
import { Download, Play, Check, Trash2 } from "lucide-react";

export default function DownloadsPage() {
  const downloadedEpisodes = MOCK_EPISODES.slice(0, 3);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-[var(--text-primary)]">Offline Downloads Manager</h1>
        <p className="text-xs text-[var(--text-muted)] mt-1">High-fidelity 320kbps MP3 audio files cached for offline listening.</p>
      </div>

      <div className="p-4 rounded-2xl bg-[#25D366]/10 border border-[#25D366]/20 flex items-center justify-between text-xs text-[#25D366] font-bold">
        <span>Offline PWA Storage: 1.4 GB / 32 GB Used</span>
        <span>Auto-Sync Active</span>
      </div>

      <div className="space-y-3">
        {downloadedEpisodes.map((ep) => (
          <div key={ep.id} className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-2xl p-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <img src={ep.coverImage} alt={ep.title} className="w-12 h-12 rounded-xl object-cover" />
              <div className="min-w-0">
                <div className="text-sm font-bold text-[var(--text-primary)] truncate">{ep.title}</div>
                <div className="text-xs text-[var(--text-muted)]">320 kbps Lossless • 142 MB</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-full bg-[#25D366]/20 text-[#25D366] text-[10px] font-bold flex items-center gap-1">
                <Check className="w-3 h-3" /> Downloaded
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
