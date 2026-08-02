"use client";

import React from "react";
import { useParams } from "next/navigation";
import { MOCK_BLOG_POSTS } from "@/data/mockData";
import { ArrowLeft, Clock, Share2, Bookmark } from "lucide-react";
import Link from "next/link";

export default function BlogDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const post = MOCK_BLOG_POSTS.find((p) => p.slug === slug) || MOCK_BLOG_POSTS[0];

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-8 py-12 space-y-10">
      <Link href="/blog" className="inline-flex items-center gap-2 text-xs font-bold text-[var(--text-muted)] hover:text-[#FFB100]">
        <ArrowLeft className="w-4 h-4" /> Back to Magazine
      </Link>

      <div className="space-y-6">
        <span className="px-3 py-1 rounded-full bg-[#FFB100]/20 text-[#FFB100] text-xs font-bold uppercase tracking-wider">
          {post.category}
        </span>
        <h1 className="text-3xl md:text-5xl font-black text-[var(--text-primary)] leading-tight">
          {post.title}
        </h1>

        <div className="flex items-center gap-4 py-4 border-y border-[var(--border-color)]">
          <img src={post.author.avatar} alt={post.author.name} className="w-12 h-12 rounded-full object-cover" />
          <div>
            <div className="text-sm font-bold text-[var(--text-primary)]">{post.author.name}</div>
            <div className="text-xs text-[var(--text-muted)]">{post.author.role} • {post.readTime} • Published {post.publishedAt}</div>
          </div>
        </div>
      </div>

      <img src={post.coverImage} alt={post.title} className="w-full aspect-video rounded-3xl object-cover shadow-2xl" />

      <div className="prose dark:prose-invert max-w-none text-base text-[var(--text-secondary)] leading-relaxed space-y-6">
        <p className="text-lg font-medium text-[var(--text-primary)]">{post.excerpt}</p>
        <p>{post.content}</p>
        <p>
          As we look towards next-generation audio platforms, spatial immersion coupled with high-fidelity lossless streaming is redefining how listeners absorb complex ideas. By structuring information in clear, timestamped chapters, platforms can dramatically increase retention and engagement.
        </p>
      </div>
    </div>
  );
}
