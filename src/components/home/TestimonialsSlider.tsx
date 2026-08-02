"use client";

import React from "react";
import { MOCK_TESTIMONIALS } from "@/data/mockData";
import { Star, Quote } from "lucide-react";

export const TestimonialsSlider: React.FC = () => {
  return (
    <section className="py-20 bg-[var(--bg-secondary)] border-y border-[var(--border-color)]">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#FFB100]">
            User Stories
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-[var(--text-primary)] mt-1">
            Loved by Visionaries
          </h2>
          <p className="text-sm text-[var(--text-muted)] mt-3">
            See how high-profile designers, tech executives, and audio creators describe their experience with X-POD.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {MOCK_TESTIMONIALS.map((test) => (
            <div
              key={test.id}
              className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative group"
            >
              <Quote className="w-10 h-10 text-[#FFB100]/20 absolute top-6 right-6" />

              <div className="space-y-4">
                <div className="flex items-center gap-1 text-[#FFB100]">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                <p className="text-sm md:text-base text-[var(--text-secondary)] italic leading-relaxed">
                  "{test.quote}"
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-[var(--border-color)] flex items-center gap-3">
                <img
                  src={test.avatar}
                  alt={test.name}
                  className="w-11 h-11 rounded-full object-cover"
                />
                <div>
                  <div className="text-sm font-bold text-[var(--text-primary)]">{test.name}</div>
                  <div className="text-xs text-[var(--text-muted)]">
                    {test.role} • <span className="text-[#FFB100]">{test.company}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
