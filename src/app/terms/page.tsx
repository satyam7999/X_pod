import React from "react";

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 md:px-8 py-12 space-y-8">
      <h1 className="text-4xl font-black text-[var(--text-primary)]">Terms of Service</h1>
      <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-3xl p-8 space-y-6 text-sm text-[var(--text-secondary)] leading-relaxed">
        <p>Last updated: August 02, 2026</p>
        <p>
          By accessing X-POD services, you agree to comply with our acceptable use policies, creator distribution rights, and subscription billing terms.
        </p>
      </div>
    </div>
  );
}
