"use client";

import React, { useState } from "react";
import { ListMusic, Plus, Play } from "lucide-react";

export default function PlaylistsPage() {
  const [playlists, setPlaylists] = useState([
    { id: "p1", name: "AI & AGI Horizons", count: 6, color: "#FFB100" },
    { id: "p2", name: "Spatial Design Masterclass", count: 4, color: "#3F5BFF" },
    { id: "p3", name: "Neuro-Optimization Protocols", count: 8, color: "#25D366" },
  ]);

  const [newPlaylistName, setNewPlaylistName] = useState("");

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPlaylistName) {
      setPlaylists([
        ...playlists,
        { id: Date.now().toString(), name: newPlaylistName, count: 0, color: "#FFB100" },
      ]);
      setNewPlaylistName("");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-[var(--text-primary)]">Custom Playlists</h1>
          <p className="text-xs text-[var(--text-muted)] mt-1">Organize episodes into custom spatial playlists for focus sessions.</p>
        </div>
      </div>

      <form onSubmit={handleCreate} className="flex gap-2">
        <input
          type="text"
          placeholder="New playlist title..."
          value={newPlaylistName}
          onChange={(e) => setNewPlaylistName(e.target.value)}
          className="flex-1 px-4 py-2.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-color)] text-xs text-[var(--text-primary)] focus:outline-none focus:border-[#FFB100]"
        />
        <button type="submit" className="px-5 py-2.5 rounded-xl bg-[#FFB100] text-[#111] font-bold text-xs flex items-center gap-1.5">
          <Plus className="w-4 h-4" /> Create
        </button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {playlists.map((pl) => (
          <div key={pl.id} className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-3xl p-6 space-y-4 hover:border-[#FFB100] transition-colors">
            <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-[#111] font-bold" style={{ backgroundColor: pl.color }}>
              <ListMusic className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-[var(--text-primary)]">{pl.name}</h3>
              <p className="text-xs text-[var(--text-muted)]">{pl.count} Episodes</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
