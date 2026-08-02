import { HeroSection } from "@/components/home/HeroSection";
import { PlatformsMarquee } from "@/components/home/PlatformsMarquee";
import { FeaturedEpisode } from "@/components/home/FeaturedEpisode";
import { CategoriesGrid } from "@/components/home/CategoriesGrid";
import { TopHosts } from "@/components/home/TopHosts";
import { TrendingEpisodes } from "@/components/home/TrendingEpisodes";
import { StatsSection } from "@/components/home/StatsSection";
import { TestimonialsSlider } from "@/components/home/TestimonialsSlider";
import { PricingSection } from "@/components/home/PricingSection";

export default function Home() {
  return (
    <div className="space-y-4">
      <HeroSection />
      <PlatformsMarquee />
      <FeaturedEpisode />
      <CategoriesGrid />
      <TopHosts />
      <TrendingEpisodes />
      <StatsSection />
      <TestimonialsSlider />
      <PricingSection />
    </div>
  );
}
