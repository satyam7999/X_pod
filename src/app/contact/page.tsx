"use client";

import React, { useState } from "react";
import { Mail, MapPin, Phone, Send, Check, MessageSquare } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 space-y-12">
      <div className="max-w-2xl space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-[#FFB100]">
          Get in Touch
        </span>
        <h1 className="text-4xl md:text-6xl font-black text-[var(--text-primary)] tracking-tight">
          Contact & Executive Support
        </h1>
        <p className="text-base text-[var(--text-secondary)]">
          Have questions regarding Enterprise hosting, Creator membership, or spatial audio engineering? Our studio team is ready.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Contact Form */}
        <div className="lg:col-span-7 bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-3xl p-8 shadow-xl">
          {submitted ? (
            <div className="py-16 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#25D366]/20 text-[#25D366] flex items-center justify-center mx-auto">
                <Check className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-[var(--text-primary)]">Message Sent Successfully</h3>
              <p className="text-xs text-[var(--text-muted)] max-w-sm mx-auto">
                Thank you for reaching out. An X-POD audio strategist will respond to your query within 4 business hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-[var(--text-primary)] block mb-1.5">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Elena Rostova"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[#FFB100]"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-[var(--text-primary)] block mb-1.5">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="elena@studio.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[#FFB100]"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-[var(--text-primary)] block mb-1.5">Subject</label>
                <input
                  type="text"
                  required
                  placeholder="Creator Hosting / Enterprise Inquiry..."
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[#FFB100]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[var(--text-primary)] block mb-1.5">Message</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Describe your inquiry in detail..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[#FFB100]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-2xl bg-[#FFB100] text-[#111111] font-extrabold text-sm hover:bg-[#ffbd1a] shadow-lg shadow-[#FFB100]/20 transition-all flex items-center justify-center gap-2"
              >
                Send Message <Send className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>

        {/* Office Details & Map Widget Mock */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-3xl p-8 space-y-6">
            <h3 className="text-xl font-extrabold text-[var(--text-primary)]">Global HQ</h3>

            <div className="space-y-4 text-xs text-[var(--text-secondary)]">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#FFB100] flex-shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-[var(--text-primary)]">San Francisco Office</div>
                  <div>500 Howard Street, Suite 800, San Francisco, CA 94105</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#FFB100] flex-shrink-0" />
                <span>support@x-pod.com</span>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#FFB100] flex-shrink-0" />
                <span>+1 (800) 555-XPOD</span>
              </div>
            </div>
          </div>

          {/* Interactive Map Visual Mock */}
          <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-3xl p-6 h-60 relative overflow-hidden flex items-center justify-center text-center">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#111] to-[#222] opacity-80" />
            <div className="relative z-10 space-y-2 text-white">
              <MapPin className="w-8 h-8 text-[#FFB100] mx-auto animate-bounce" />
              <div className="font-bold text-sm">Interactive Studio Map</div>
              <div className="text-xs text-gray-400">San Francisco • London • Tokyo</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
