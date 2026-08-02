"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mic, Send, Twitter, Linkedin, Youtube, Radio, ArrowUpRight, Heart, Sparkles } from "lucide-react";

export const Footer: React.FC = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="bg-[var(--bg-secondary)] border-t border-[var(--border-color)] pt-20 pb-32 relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#FFB100]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Newsletter Banner */}
        <div className="bg-[#111111] dark:bg-[#181820] rounded-3xl p-8 md:p-14 text-white mb-20 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#FFB100]/15 rounded-full blur-3xl" />
          <div className="relative z-10 max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#FFB100] mb-3">
              <Sparkles className="w-4 h-4" /> Weekly Curated Audio Digest
            </span>
            <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight">
              Get handpicked episode takeaways & transcript notes.
            </h2>
            <p className="text-sm md:text-base text-gray-400 mt-3">
              Join over 120,000 tech visionaries, designers, and founders who receive our Friday dispatch.
            </p>

            {subscribed ? (
              <div className="mt-6 p-4 rounded-xl bg-[#25D366]/20 border border-[#25D366]/40 text-[#25D366] text-sm font-semibold flex items-center gap-2">
                ✓ You are subscribed! Check your inbox for the latest release.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-6 flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  required
                  placeholder="Enter your executive email..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-5 py-3.5 rounded-xl bg-white/10 border border-white/15 text-white placeholder-gray-500 focus:outline-none focus:border-[#FFB100] text-sm font-medium"
                />
                <button
                  type="submit"
                  className="px-8 py-3.5 rounded-xl bg-[#FFB100] text-[#111111] font-bold text-sm hover:bg-[#ffbd1a] transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#FFB100]/20"
                >
                  Subscribe Now <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Footer Navigation Columns */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 pb-16 border-b border-[var(--border-color)]">
          {/* Brand Info */}
          <div className="col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#FFB100] flex items-center justify-center text-[#111111] font-black text-lg shadow-md">
                X
              </div>
              <span className="font-black text-2xl tracking-tight text-[var(--text-primary)]">
                X-POD
              </span>
            </Link>
            <p className="text-xs md:text-sm text-[var(--text-muted)] max-w-sm leading-relaxed">
              The pinnacle podcast platform engineered for high-fidelity spatial audio, interactive real-time transcripts, and editorial luxury.
            </p>
            <div className="flex items-center gap-3 pt-2">
              {[
                { icon: Twitter, href: "https://twitter.com" },
                { icon: Linkedin, href: "https://linkedin.com" },
                { icon: Youtube, href: "https://youtube.com" },
                { icon: Radio, href: "https://spotify.com" },
              ].map((soc, i) => (
                <a
                  key={i}
                  href={soc.href}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-xl bg-[var(--bg-tertiary)] border border-[var(--border-color)] text-[var(--text-muted)] hover:text-[#FFB100] hover:border-[#FFB100] transition-all"
                >
                  <soc.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[var(--text-primary)] mb-4">
              Explore
            </div>
            <ul className="space-y-2.5 text-xs text-[var(--text-muted)]">
              {["Episodes", "Categories", "Leading Hosts", "Pricing Plans", "Community"].map((item) => (
                <li key={item}>
                  <Link
                    href={`/${item.toLowerCase().replace(/\s+/g, "")}`}
                    className="hover:text-[#FFB100] transition-colors flex items-center gap-1 group"
                  >
                    <span>{item}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Membership & Platform */}
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[var(--text-primary)] mb-4">
              Platform
            </div>
            <ul className="space-y-2.5 text-xs text-[var(--text-muted)]">
              {["Premium Membership", "Creator Suite", "User Dashboard", "Search Directory", "FAQ Hub"].map((item) => (
                <li key={item}>
                  <Link
                    href={`/${item === "User Dashboard" ? "dashboard" : item === "Search Directory" ? "search" : item === "FAQ Hub" ? "faq" : item.toLowerCase().replace(/\s+/g, "")}`}
                    className="hover:text-[#FFB100] transition-colors flex items-center gap-1 group"
                  >
                    <span>{item}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Company */}
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[var(--text-primary)] mb-4">
              Company
            </div>
            <ul className="space-y-2.5 text-xs text-[var(--text-muted)]">
              {[
                { label: "About X-POD", href: "/about" },
                { label: "Blog & Magazine", href: "/blog" },
                { label: "Contact & Support", href: "/contact" },
                { label: "Privacy Policy", href: "/privacy" },
                { label: "Terms of Service", href: "/terms" },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="hover:text-[#FFB100] transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Credits & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
          <div>
            © {new Date().getFullYear()} X-POD Inc. All rights reserved. Engineered with Awwwards precision.
          </div>
          <div className="flex items-center gap-2">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-current" />
            <span>for Spatial Audio Enthusiasts</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
