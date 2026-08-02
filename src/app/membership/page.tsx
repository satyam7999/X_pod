"use client";

import React, { useState } from "react";
import { Sparkles, Check, ShieldCheck, Zap, Lock, CreditCard } from "lucide-react";
import Link from "next/link";

export default function MembershipPage() {
  const [purchased, setPurchased] = useState(false);

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-8 py-12 space-y-12">
      <div className="text-center space-y-4">
        <span className="px-4 py-1.5 rounded-full bg-[#FFB100]/20 text-[#FFB100] text-xs font-bold uppercase tracking-wider">
          Executive Membership
        </span>
        <h1 className="text-4xl md:text-6xl font-black text-[var(--text-primary)]">
          Unlock Unlimited Spatial Audio
        </h1>
        <p className="text-base text-[var(--text-secondary)] max-w-xl mx-auto">
          Ad-free listening, 320kbps lossless streams, offline sync, and exclusive subscriber drops.
        </p>
      </div>

      {/* Checkout Preview Box */}
      <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-3xl p-8 md:p-12 shadow-2xl space-y-8">
        <div className="flex items-center justify-between pb-6 border-b border-[var(--border-color)]">
          <div>
            <div className="text-xl font-bold text-[var(--text-primary)]">Premium Annual Plan</div>
            <div className="text-xs text-[var(--text-muted)]">Billed annually at $99/yr ($8.25/mo)</div>
          </div>
          <span className="text-2xl font-black text-[#FFB100]">$99/yr</span>
        </div>

        <div className="space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">Included Benefits</div>
          {[
            "100% Ad-Free Listening Across All Shows",
            "Ultra HD Spatial Audio (96kHz 32-bit Lossless)",
            "Interactive Transcript Search & Timestamps",
            "Unlimited Offline Downloads on PWA & Web",
            "Priority Q&A Access in Host Discussions",
          ].map((benefit, i) => (
            <div key={i} className="flex items-center gap-3 text-xs font-medium text-[var(--text-primary)]">
              <Check className="w-4 h-4 text-[#FFB100]" />
              <span>{benefit}</span>
            </div>
          ))}
        </div>

        {purchased ? (
          <div className="p-6 rounded-2xl bg-[#25D366]/20 border border-[#25D366]/40 text-[#25D366] text-center space-y-2">
            <ShieldCheck className="w-8 h-8 mx-auto" />
            <div className="text-lg font-bold">Welcome to Premium Membership!</div>
            <p className="text-xs">Your account has been upgraded. Enjoy unlimited lossless spatial audio.</p>
            <Link href="/dashboard" className="inline-block mt-2 px-6 py-2 rounded-xl bg-[#25D366] text-[#111] font-bold text-xs">
              Go to Dashboard
            </Link>
          </div>
        ) : (
          <button
            onClick={() => setPurchased(true)}
            className="w-full py-4 rounded-2xl bg-[#FFB100] text-[#111111] font-extrabold text-base hover:bg-[#ffbd1a] shadow-xl shadow-[#FFB100]/25 transition-all flex items-center justify-center gap-3"
          >
            <CreditCard className="w-5 h-5" /> Confirm Membership Upgrade ($99/yr)
          </button>
        )}
      </div>
    </div>
  );
}
