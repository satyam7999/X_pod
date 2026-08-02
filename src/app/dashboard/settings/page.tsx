"use client";

import React, { useState } from "react";
import { useTheme } from "@/context/ThemeContext";
import { Moon, Sun, ShieldCheck, Check } from "lucide-react";

export default function SettingsPage() {
  const { theme, toggleTheme } = useTheme();
  const [quality, setQuality] = useState("spatial-lossless");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-black text-[var(--text-primary)]">Account & Preferences</h1>
        <p className="text-xs text-[var(--text-muted)] mt-1">Manage audio streaming quality, spatial theme rendering, and security settings.</p>
      </div>

      <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-3xl p-6 space-y-6">
        {/* Theme Settings */}
        <div className="flex items-center justify-between pb-6 border-b border-[var(--border-color)]">
          <div>
            <div className="text-sm font-bold text-[var(--text-primary)]">Appearance Mode</div>
            <div className="text-xs text-[var(--text-muted)]">Switch between Editorial Light and Luxury Dark mode</div>
          </div>
          <button
            onClick={toggleTheme}
            className="px-4 py-2 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs font-bold text-[var(--text-primary)] flex items-center gap-2"
          >
            {theme === "dark" ? <Sun className="w-4 h-4 text-[#FFB100]" /> : <Moon className="w-4 h-4" />}
            <span>{theme === "dark" ? "Dark Mode" : "Light Mode"}</span>
          </button>
        </div>

        {/* Streaming Quality */}
        <div className="space-y-3 pb-6 border-b border-[var(--border-color)]">
          <div className="text-sm font-bold text-[var(--text-primary)]">Audio Streaming Quality</div>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: "standard", label: "192kbps Standard" },
              { id: "hd", label: "320kbps High Def" },
              { id: "spatial-lossless", label: "96kHz Spatial Lossless" },
            ].map((q) => (
              <button
                key={q.id}
                onClick={() => setQuality(q.id)}
                className={`p-3 rounded-xl text-xs font-bold border transition-colors ${
                  quality === q.id
                    ? "bg-[#FFB100] text-[#111] border-[#FFB100]"
                    : "bg-[var(--bg-primary)] border-[var(--border-color)] text-[var(--text-muted)]"
                }`}
              >
                {q.label}
              </button>
            ))}
          </div>
        </div>

        {/* Save Button */}
        <div className="flex items-center justify-between">
          {saved && <span className="text-xs text-[#25D366] font-bold flex items-center gap-1"><Check className="w-4 h-4" /> Settings Saved</span>}
          <button onClick={handleSave} className="ml-auto px-6 py-2.5 rounded-xl bg-[#FFB100] text-[#111] font-bold text-xs">
            Save Preferences
          </button>
        </div>
      </div>
    </div>
  );
}
