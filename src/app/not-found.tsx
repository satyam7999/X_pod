import React from "react";
import Link from "next/link";
import { Mic, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center text-center px-4">
      <div className="max-w-md space-y-6">
        <div className="w-20 h-20 rounded-3xl bg-[#FFB100]/20 text-[#FFB100] flex items-center justify-center mx-auto text-3xl font-black">
          404
        </div>
        <h1 className="text-4xl font-black text-[var(--text-primary)]">Track Not Found</h1>
        <p className="text-sm text-[var(--text-secondary)]">
          The requested episode or spatial frequency could not be located on the X-POD network.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#FFB100] text-[#111111] font-bold text-sm hover:bg-[#ffbd1a] transition-all shadow-lg shadow-[#FFB100]/20"
        >
          <ArrowLeft className="w-4 h-4" /> Return to Home Platform
        </Link>
      </div>
    </div>
  );
}
