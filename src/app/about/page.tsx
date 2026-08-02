import React from "react";
import { Sparkles, ShieldCheck, Zap, Globe, Award, Heart } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 space-y-16">
      {/* Hero */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-[#FFB100]">
          Our Manifesto
        </span>
        <h1 className="text-4xl md:text-6xl font-black text-[var(--text-primary)] tracking-tight">
          Redefining the Future of Audio Engineering
        </h1>
        <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
          X-POD was born from a singular obsession: to elevate digital podcasts from compressed audio streams into spatial, interactive, luxury intellectual experiences.
        </p>
      </div>

      {/* Grid Features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { title: "Spatial Fidelity", text: "Multi-channel binaural rendering engineered for 96kHz 32-bit lossless streaming.", icon: Zap },
          { title: "AI Transcripts", text: "Real-time timestamped transcript search allowing instant navigation to core ideas.", icon: Sparkles },
          { title: "Direct Monetization", text: "Zero-fee creator memberships that allow independent podcasters to thrive.", icon: ShieldCheck },
        ].map((item, i) => (
          <div key={i} className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-3xl p-8 space-y-4 shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-[#FFB100]/15 text-[#FFB100] flex items-center justify-center">
              <item.icon className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-[var(--text-primary)]">{item.title}</h3>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed">{item.text}</p>
          </div>
        ))}
      </div>

      {/* Company Timeline */}
      <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-3xl p-8 md:p-12 space-y-8">
        <h2 className="text-3xl font-black text-[var(--text-primary)] text-center">Company Milestones</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
          {[
            { year: "2024", label: "Founded in San Francisco", detail: "Initial spatial audio R&D" },
            { year: "2025", label: "Series A Funding", detail: "$18M led by Sequoia & Founders Fund" },
            { year: "2026", label: "1 Million Listeners", detail: "Global expansion across 140 countries" },
            { year: "Future", label: "Neural Audio Streaming", detail: "Real-time AI voice synthesis" },
          ].map((m, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-color)] space-y-2">
              <div className="text-2xl font-black text-[#FFB100]">{m.year}</div>
              <div className="text-sm font-bold text-[var(--text-primary)]">{m.label}</div>
              <div className="text-xs text-[var(--text-muted)]">{m.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
