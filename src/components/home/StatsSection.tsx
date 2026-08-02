"use client";

import React from "react";
import { Headphones, Radio, Download, Zap } from "lucide-react";

export const StatsSection: React.FC = () => {
  const stats = [
    { label: "Active Global Listeners", value: "1.2M+", icon: Headphones, subtext: "Across 140+ countries" },
    { label: "Total Stream Downloads", value: "5.8M+", icon: Download, subtext: "Lossless spatial audio" },
    { label: "Exclusive Show Series", value: "145+", icon: Radio, subtext: "Award-winning hosts" },
    { label: "Network Uptime SLA", value: "99.99%", icon: Zap, subtext: "Zero latency CDN" },
  ];

  return (
    <section className="py-20 max-w-7xl mx-auto px-4 md:px-8">
      <div className="bg-[#111111] dark:bg-[#181820] rounded-3xl p-10 md:p-16 text-white relative overflow-hidden shadow-2xl">
        {/* Glow Effects */}
        <div className="absolute top-0 left-0 w-80 h-80 bg-[#FFB100]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#3F5BFF]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-8 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
          {stats.map((stat, i) => (
            <div key={i} className={`pt-6 lg:pt-0 ${i !== 0 ? "lg:pl-8" : ""}`}>
              <div className="w-10 h-10 rounded-xl bg-[#FFB100]/20 text-[#FFB100] flex items-center justify-center mb-4">
                <stat.icon className="w-5 h-5" />
              </div>
              <div className="text-3xl md:text-5xl font-black text-white tracking-tight">
                {stat.value}
              </div>
              <div className="text-sm font-bold text-gray-200 mt-2">
                {stat.label}
              </div>
              <div className="text-xs text-gray-400 mt-1">
                {stat.subtext}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
