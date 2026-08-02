import type { Metadata } from "next";
import "@/styles/globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import { AudioProvider } from "@/context/AudioContext";
import { CommandPaletteProvider } from "@/context/CommandPaletteContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GlobalAudioPlayer } from "@/components/player/GlobalAudioPlayer";
import { CommandPalette } from "@/components/ui/CommandPalette";
import { CustomCursor } from "@/components/ui/CustomCursor";

export const metadata: Metadata = {
  title: "X-POD — Luxury Spatial Podcast Platform",
  description:
    "Experience Awwwards-level podcasting with losslessly engineered spatial audio, real-time interactive transcripts, and luxury editorial design.",
  keywords: ["podcast platform", "spatial audio", "episodes", "tech podcasts", "ai podcasts", "luxury design"],
  openGraph: {
    title: "X-POD — Premium Podcast Platform",
    description: "The pinnacle podcast experience for high-fidelity spatial audio and interactive transcripts.",
    url: "https://x-pod.com",
    siteName: "X-POD",
    images: [
      {
        url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <body className="antialiased min-h-screen flex flex-col justify-between selection:bg-[#FFB100] selection:text-[#111111]">
        <ThemeProvider>
          <AudioProvider>
            <CommandPaletteProvider>
              <CustomCursor />
              <Navbar />
              <main className="flex-1 pt-24">{children}</main>
              <Footer />
              <GlobalAudioPlayer />
              <CommandPalette />
            </CommandPaletteProvider>
          </AudioProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
