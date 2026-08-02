"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, Bookmark, History, Download, ListMusic, Settings, User, Flame, Sparkles } from "lucide-react";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const sidebarLinks = [
    { label: "Overview", href: "/dashboard", icon: Compass },
    { label: "Saved Podcasts", href: "/dashboard/saved", icon: Bookmark },
    { label: "Listening History", href: "/dashboard/history", icon: History },
    { label: "Offline Downloads", href: "/dashboard/downloads", icon: Download },
    { label: "Custom Playlists", href: "/dashboard/playlists", icon: ListMusic },
    { label: "Account Settings", href: "/dashboard/settings", icon: Settings },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Sidebar Navigation */}
      <aside className="lg:col-span-3 space-y-6">
        <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-3xl p-6 space-y-6">
          {/* User Badge */}
          <div className="flex items-center gap-3 pb-4 border-b border-[var(--border-color)]">
            <div className="w-12 h-12 rounded-full bg-[#FFB100] text-[#111] font-black flex items-center justify-center text-lg">
              AL
            </div>
            <div>
              <div className="text-sm font-extrabold text-[var(--text-primary)]">Alex Listener</div>
              <div className="text-xs text-[#FFB100] font-semibold flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> Premium Executive
              </div>
            </div>
          </div>

          {/* Listening Streak */}
          <div className="p-3.5 rounded-2xl bg-[#FFB100]/10 border border-[#FFB100]/20 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <Flame className="w-4 h-4 text-[#FFB100] animate-bounce" />
              <span className="font-bold text-[var(--text-primary)]">14 Day Streak</span>
            </div>
            <span className="font-mono text-[#FFB100] font-bold">18.4 hrs</span>
          </div>

          {/* Menu */}
          <nav className="space-y-1">
            {sidebarLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition-all ${
                    isActive
                      ? "bg-[#FFB100] text-[#111111] shadow-md"
                      : "text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)]"
                  }`}
                >
                  <link.icon className="w-4 h-4" />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>

      {/* Main Dashboard Content Area */}
      <main className="lg:col-span-9">{children}</main>
    </div>
  );
}
