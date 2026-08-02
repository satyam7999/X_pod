"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { useAudio } from "@/context/AudioContext";
import { MOCK_EPISODES } from "@/data/mockData";
import { Play, Sparkles, Mic, Headphones, Radio, ArrowRight, Volume2, ShieldCheck } from "lucide-react";
import Link from "next/link";

export const HeroSection: React.FC = () => {
  const { playEpisode } = useAudio();
  const featured = MOCK_EPISODES[0];

  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden py-12 md:py-20">
      {/* Background Decorative Gradients & Mesh */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-[#FFB100]/20 via-[#3F5BFF]/10 to-transparent rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Headline Column */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 space-y-8 text-left"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--bg-secondary)] border border-[var(--border-color)] shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#FFB100] animate-ping" />
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-primary)] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#FFB100]" /> Spatial Audio 2.0 Released
            </span>
          </div>

          {/* Large Bold Editorial Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.05] text-[var(--text-primary)]">
            AUDIO AT THE <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFB100] via-[#ffc73b] to-[#3F5BFF]">
              SPEED OF THOUGHT
            </span>
          </h1>

          <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-xl font-normal leading-relaxed">
            The pinnacle podcast ecosystem built for hyper-curious minds. Losslessly engineered 3D spatial soundscapes, real-time AI transcripts, and ad-free listening.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={() => playEpisode(featured)}
              className="px-8 py-4 rounded-full bg-[#FFB100] hover:bg-[#ffbd1a] text-[#111111] font-extrabold text-sm sm:text-base shadow-xl shadow-[#FFB100]/25 transition-transform active:scale-95 flex items-center gap-3"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>Listen to Latest Drop</span>
            </button>

            <Link
              href="/episodes"
              className="px-8 py-4 rounded-full bg-[var(--bg-secondary)] hover:bg-[var(--bg-tertiary)] border border-[var(--border-color)] text-[var(--text-primary)] font-bold text-sm sm:text-base transition-colors flex items-center gap-2"
            >
              <span>Explore Library</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Quick Platform Metrics */}
          <div className="pt-8 border-t border-[var(--border-color)] grid grid-cols-3 gap-4 max-w-md">
            <div>
              <div className="text-2xl sm:text-3xl font-black text-[var(--text-primary)]">1M+</div>
              <div className="text-xs text-[var(--text-muted)] font-medium">Active Listeners</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-black text-[var(--text-primary)]">5M+</div>
              <div className="text-xs text-[var(--text-muted)] font-medium">Downloads</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-black text-[#FFB100]">100%</div>
              <div className="text-xs text-[var(--text-muted)] font-medium">Ad-Free Stream</div>
            </div>
          </div>
        </motion.div>

        {/* Right Animated Microphone & Spatial Card Visualizer */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 relative"
        >
          <div className="relative mx-auto max-w-md aspect-square rounded-3xl p-6 glass-panel border border-[var(--border-color)] shadow-2xl flex flex-col justify-between overflow-hidden">
            {/* Background Glow Inside Card */}
            <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-[#FFB100]/20 rounded-full blur-3xl" />

            {/* Top Bar inside hero card */}
            <div className="flex items-center justify-between z-10">
              <div className="flex items-center gap-2">
                <Headphones className="w-5 h-5 text-[#FFB100]" />
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                  Live Spatial Stream
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#25D366] animate-pulse" />
                <span className="text-[11px] font-bold text-[#25D366]">96kHz / 32-bit</span>
              </div>
            </div>

            {/* Animated Soundwave Visualizer in Center */}
            <div className="my-8 flex items-center justify-center gap-2 h-28 z-10">
              {[30, 60, 90, 45, 80, 100, 75, 40, 65, 85, 95, 50, 70, 40, 80, 60, 30].map((h, i) => (
                <motion.div
                  key={i}
                  animate={{ height: [`${h * 0.4}%`, `${h}%`, `${h * 0.4}%`] }}
                  transition={{
                    duration: 1.2,
                    repeat: Infinity,
                    delay: i * 0.08,
                    ease: "easeInOut",
                  }}
                  className="w-1.5 bg-gradient-to-t from-[#FFB100] to-[#3F5BFF] rounded-full"
                />
              ))}
            </div>

            {/* Bottom Episode Quick Preview */}
            <div className="z-10 bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-2xl p-4 flex items-center gap-3">
              <img
                src={featured.coverImage}
                alt={featured.title}
                className="w-12 h-12 rounded-xl object-cover"
              />
              <div className="min-w-0 flex-1">
                <div className="text-xs font-bold text-[#FFB100] uppercase tracking-wider">
                  Featured Ep #{featured.id.split("-")[1]}
                </div>
                <div className="text-xs font-semibold text-[var(--text-primary)] truncate mt-0.5">
                  {featured.title}
                </div>
              </div>
              <button
                onClick={() => playEpisode(featured)}
                className="w-9 h-9 rounded-full bg-[#FFB100] text-[#111] flex items-center justify-center flex-shrink-0 hover:scale-105 transition-transform"
              >
                <Play className="w-4 h-4 fill-current ml-0.5" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
