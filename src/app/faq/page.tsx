import React from "react";
import { MOCK_FAQS } from "@/data/mockData";
import { HelpCircle } from "lucide-react";

export default function FAQPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 md:px-8 py-12 space-y-10">
      <div className="text-center space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-[#FFB100]">
          Help & Support
        </span>
        <h1 className="text-4xl md:text-6xl font-black text-[var(--text-primary)]">
          Frequently Asked Questions
        </h1>
        <p className="text-base text-[var(--text-secondary)]">
          Everything you need to know about spatial audio rendering, creator memberships, and offline sync.
        </p>
      </div>

      <div className="space-y-4">
        {MOCK_FAQS.map((faq, i) => (
          <div key={i} className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-3xl p-6 space-y-2">
            <h3 className="text-lg font-bold text-[var(--text-primary)] flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-[#FFB100]" />
              <span>{faq.question}</span>
            </h3>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed pl-7">{faq.answer}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
