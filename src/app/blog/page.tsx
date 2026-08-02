import React from "react";
import Link from "next/link";
import { MOCK_BLOG_POSTS } from "@/data/mockData";
import { Clock, ArrowRight, BookOpen } from "lucide-react";

export default function BlogPage() {
  const featured = MOCK_BLOG_POSTS[0];

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 space-y-12">
      <div className="max-w-2xl space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-[#FFB100]">
          Magazine & Research
        </span>
        <h1 className="text-4xl md:text-6xl font-black text-[var(--text-primary)] tracking-tight">
          X-POD Dispatch
        </h1>
        <p className="text-base text-[var(--text-secondary)]">
          Deep dives into spatial audio technology, design architecture, and creator economy monetization.
        </p>
      </div>

      {/* Featured Story */}
      <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-3xl p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-xl">
        <div className="lg:col-span-6 relative">
          <img src={featured.coverImage} alt={featured.title} className="w-full aspect-video rounded-2xl object-cover" />
        </div>
        <div className="lg:col-span-6 space-y-4">
          <span className="px-3 py-1 rounded-full bg-[#FFB100]/20 text-[#FFB100] text-xs font-bold uppercase tracking-wider">
            {featured.category}
          </span>
          <Link href={`/blog/${featured.slug}`}>
            <h2 className="text-2xl md:text-4xl font-black text-[var(--text-primary)] hover:text-[#FFB100] transition-colors leading-tight mt-2">
              {featured.title}
            </h2>
          </Link>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            {featured.excerpt}
          </p>
          <div className="flex items-center gap-3 pt-2 text-xs text-[var(--text-muted)] font-mono">
            <span>By {featured.author.name}</span>
            <span>• {featured.readTime}</span>
          </div>
        </div>
      </div>

      {/* Article Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {MOCK_BLOG_POSTS.map((post) => (
          <div key={post.id} className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-3xl p-6 flex flex-col justify-between hover:border-[#FFB100] transition-all group">
            <div className="space-y-4">
              <img src={post.coverImage} alt={post.title} className="w-full aspect-video rounded-2xl object-cover" />
              <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                <span className="font-bold text-[#FFB100]">{post.category}</span>
                <span className="font-mono">{post.readTime}</span>
              </div>
              <Link href={`/blog/${post.slug}`}>
                <h3 className="text-lg font-extrabold text-[var(--text-primary)] group-hover:text-[#FFB100] transition-colors line-clamp-2">
                  {post.title}
                </h3>
              </Link>
              <p className="text-xs text-[var(--text-muted)] line-clamp-3 leading-relaxed">
                {post.excerpt}
              </p>
            </div>
            <div className="pt-4 mt-4 border-t border-[var(--border-color)] text-xs text-[var(--text-muted)] flex items-center justify-between">
              <span>{post.publishedAt}</span>
              <ArrowRight className="w-4 h-4 text-[#FFB100] group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
