"use client";

import React, { useState } from "react";
import { MessageSquare, ThumbsUp, Award, Flame, Send, Users } from "lucide-react";

export default function CommunityPage() {
  const [threads, setThreads] = useState([
    { id: "t1", title: "What are your top takeaways from Dr. Samira K.'s AGI Horizon episode?", author: "David Chen", votes: 84, replies: 19, time: "3 hours ago" },
    { id: "t2", title: "Which spatial audio headphone setup gives the best soundstage for X-POD?", author: "Sarah Jenkins", votes: 62, replies: 14, time: "6 hours ago" },
    { id: "t3", title: "Stoicism vs Modern Hyper-Noise: Practical habits for deep work", author: "Marcus R.", votes: 120, replies: 32, time: "1 day ago" },
  ]);

  const [newTopic, setNewTopic] = useState("");

  const handlePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTopic) {
      setThreads([
        { id: Date.now().toString(), title: newTopic, author: "You", votes: 1, replies: 0, time: "Just now" },
        ...threads,
      ]);
      setNewTopic("");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 space-y-10">
      <div className="max-w-2xl space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-[#FFB100]">
          Listener Hub
        </span>
        <h1 className="text-4xl md:text-6xl font-black text-[var(--text-primary)] tracking-tight">
          Community Discussions
        </h1>
        <p className="text-base text-[var(--text-secondary)]">
          Exchange ideas, question technical premises, and connect with fellow high-fidelity listeners.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-6">
          <form onSubmit={handlePost} className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-3xl p-6 space-y-3">
            <input
              type="text"
              required
              placeholder="Start a new technical thread or podcast debate..."
              value={newTopic}
              onChange={(e) => setNewTopic(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[#FFB100]"
            />
            <div className="flex justify-end">
              <button type="submit" className="px-6 py-2.5 rounded-xl bg-[#FFB100] text-[#111] font-bold text-xs flex items-center gap-2">
                Post Discussion <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>

          <div className="space-y-4">
            {threads.map((t) => (
              <div key={t.id} className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-2xl p-6 flex items-start gap-4 hover:border-[#FFB100] transition-colors">
                <button className="flex flex-col items-center p-2 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs font-bold text-[var(--text-primary)] hover:border-[#FFB100]">
                  <ThumbsUp className="w-4 h-4 text-[#FFB100]" />
                  <span>{t.votes}</span>
                </button>
                <div className="flex-1 space-y-2">
                  <h3 className="text-base font-bold text-[var(--text-primary)]">{t.title}</h3>
                  <div className="flex items-center gap-4 text-xs text-[var(--text-muted)]">
                    <span>By {t.author}</span>
                    <span>• {t.time}</span>
                    <span className="flex items-center gap-1"><MessageSquare className="w-3.5 h-3.5" /> {t.replies} Replies</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-3xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FFB100]">
              <Award className="w-4 h-4" /> Top Contributors
            </div>
            <div className="space-y-3">
              {[
                { name: "Dr. Samira K.", badge: "Master Contributor", points: "4,820 pts" },
                { name: "David Chen", badge: "Audio Enthusiast", points: "3,190 pts" },
                { name: "Elena Rostova", badge: "Host Veteran", points: "2,950 pts" },
              ].map((c, i) => (
                <div key={i} className="flex items-center justify-between p-2 rounded-xl hover:bg-[var(--bg-tertiary)] text-xs">
                  <div>
                    <div className="font-bold text-[var(--text-primary)]">{c.name}</div>
                    <div className="text-[10px] text-[var(--text-muted)]">{c.badge}</div>
                  </div>
                  <span className="font-mono text-[#FFB100] font-bold">{c.points}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
