import React from "react";

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 md:px-8 py-12 space-y-8">
      <h1 className="text-4xl font-black text-[var(--text-primary)]">Privacy Policy</h1>
      <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-3xl p-8 space-y-6 text-sm text-[var(--text-secondary)] leading-relaxed">
        <p>Last updated: August 02, 2026</p>
        <p>
          At X-POD, we prioritize your data sovereignty and privacy. We do not sell user listening telemetry or transcript bookmarks to third-party ad brokers.
        </p>
        <h2 className="text-xl font-bold text-[var(--text-primary)]">Data Encryption & Security</h2>
        <p>
          All audio streams and account tokens are encrypted in transit via TLS 1.3 and at rest using AES-256 standards.
        </p>
      </div>
    </div>
  );
}
