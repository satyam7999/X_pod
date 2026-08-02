export interface Episode {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  audioUrl: string;
  duration: string;
  durationSeconds: number;
  publishedAt: string;
  category: string;
  coverImage: string;
  host: {
    name: string;
    avatar: string;
    role: string;
    id: string;
  };
  guests?: Array<{
    name: string;
    avatar: string;
    company: string;
  }>;
  waveform: number[];
  likesCount: number;
  bookmarksCount: number;
  playsCount: number;
  featured?: boolean;
  trending?: boolean;
  transcript?: Array<{
    timestamp: string;
    speaker: string;
    text: string;
  }>;
  showNotes?: string[];
}

export interface Host {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatar: string;
  coverImage: string;
  followersCount: number;
  episodesCount: number;
  rating: number;
  socials: {
    twitter?: string;
    linkedin?: string;
    spotify?: string;
    youtube?: string;
  };
  featuredEpisodeId?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  iconName: string;
  episodesCount: number;
  listenersCount: string;
  coverImage: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  author: {
    name: string;
    avatar: string;
    role: string;
  };
  category: string;
  readTime: string;
  publishedAt: string;
  featured?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  quote: string;
  rating: number;
}

export interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  monthlyPrice: number;
  yearlyPrice: number;
  popular?: boolean;
  features: string[];
  ctaText: string;
}
