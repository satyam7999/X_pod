"use client";

import React from "react";
import Link from "next/link";
import { MOCK_CATEGORIES } from "@/data/mockData";
import { Cpu, Palette, TrendingUp, Brain, BookOpen, Headphones, ArrowRight } from "lucide-react";

export const CategoriesGrid: React.FC = () => {
  const getCategoryIcon = (name: string) => {
    switch (name) {
      case "Cpu":
        return Cpu;
      case "Palette":
        return Palette;
      case "TrendingUp":
        return TrendingUp;
      case "Brain":
        return Brain;
      case "BookOpen":
        return BookOpen;
      default:
        return Headphones;
    }
  };

  return (
    <section className="py-20 bg-[var(--bg-secondary)] border-y border-[var(--border-color)]">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#FFB100]">
              Curated Topics
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-[var(--text-primary)] mt-1">
              Explore by Category
            </h2>
          </div>
          <p className="text-sm text-[var(--text-muted)] max-w-md">
            Hand-selected channels featuring industry visionaries, technical breakdowns, and deep cultural conversations.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_CATEGORIES.map((cat) => {
            const IconComp = getCategoryIcon(cat.iconName);

            return (
              <Link
                key={cat.id}
                href={`/categories/${cat.slug}`}
                className="group relative bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-3xl p-6 hover:border-[#FFB100] transition-all duration-300 shadow-sm hover:shadow-xl overflow-hidden flex flex-col justify-between"
              >
                {/* Background Cover Image with Soft Zoom */}
                <div className="absolute inset-0 z-0 opacity-5 group-hover:opacity-15 transition-opacity duration-500">
                  <img
                    src={cat.coverImage}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>

                <div className="relative z-10 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-[#FFB100]/15 text-[#FFB100] flex items-center justify-center group-hover:bg-[#FFB100] group-hover:text-[#111] transition-colors">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[var(--bg-tertiary)] text-[var(--text-muted)] group-hover:text-[var(--text-primary)] transition-colors">
                      {cat.episodesCount} Episodes
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-[var(--text-primary)] group-hover:text-[#FFB100] transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-[var(--text-muted)] mt-2 line-clamp-2 leading-relaxed">
                      {cat.description}
                    </p>
                  </div>
                </div>

                <div className="relative z-10 pt-6 mt-6 border-t border-[var(--border-color)] flex items-center justify-between text-xs font-bold">
                  <span className="text-[var(--text-muted)]">{cat.listenersCount} Listeners</span>
                  <span className="text-[#FFB100] flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    Listen Now <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
