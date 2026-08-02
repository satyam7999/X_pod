import Link from "next/link";
import { MOCK_CATEGORIES } from "@/data/mockData";
import { Cpu, Palette, TrendingUp, Brain, BookOpen, Headphones, ArrowRight } from "lucide-react";

export default function CategoriesPage() {
  const getCategoryIcon = (name: string) => {
    switch (name) {
      case "Cpu": return Cpu;
      case "Palette": return Palette;
      case "TrendingUp": return TrendingUp;
      case "Brain": return Brain;
      case "BookOpen": return BookOpen;
      default: return Headphones;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 space-y-10">
      <div className="max-w-2xl space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-[#FFB100]">
          Topic Directory
        </span>
        <h1 className="text-4xl md:text-6xl font-black text-[var(--text-primary)] tracking-tight">
          Explore Categories
        </h1>
        <p className="text-base text-[var(--text-secondary)]">
          Discover curated audio channels sorted by technological horizons, executive strategy, and spatial design.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_CATEGORIES.map((cat) => {
          const IconComp = getCategoryIcon(cat.iconName);

          return (
            <Link
              key={cat.id}
              href={`/categories/${cat.slug}`}
              className="group relative bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-3xl p-8 hover:border-[#FFB100] transition-all duration-300 shadow-sm hover:shadow-2xl overflow-hidden flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-[#FFB100]/15 text-[#FFB100] flex items-center justify-center group-hover:bg-[#FFB100] group-hover:text-[#111] transition-colors">
                  <IconComp className="w-7 h-7" />
                </div>

                <div>
                  <h3 className="text-2xl font-black text-[var(--text-primary)] group-hover:text-[#FFB100] transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] mt-2 leading-relaxed">
                    {cat.description}
                  </p>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-[var(--border-color)] flex items-center justify-between text-xs font-bold">
                <span className="text-[var(--text-muted)]">{cat.episodesCount} Episodes • {cat.listenersCount} Listeners</span>
                <ArrowRight className="w-4 h-4 text-[#FFB100] group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
