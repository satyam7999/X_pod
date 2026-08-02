"use client";

import React, { createContext, useContext, useState, useEffect, useRef } from "react";
import { Episode } from "@/types";
import { MOCK_EPISODES } from "@/data/mockData";

interface AudioContextType {
  currentEpisode: Episode | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  playbackRate: number;
  queue: Episode[];
  isExpanded: boolean;
  bookmarkedIds: string[];
  likedIds: string[];
  listeningHistory: { episodeId: string; timestamp: number; date: string }[];
  playEpisode: (episode: Episode) => void;
  togglePlay: () => void;
  seek: (time: number) => void;
  setVolume: (vol: number) => void;
  setPlaybackRate: (rate: number) => void;
  toggleBookmark: (id: string) => void;
  toggleLike: (id: string) => void;
  toggleExpand: () => void;
  addToQueue: (episode: Episode) => void;
  removeFromQueue: (id: string) => void;
  playNext: () => void;
  playPrev: () => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentEpisode, setCurrentEpisode] = useState<Episode | null>(MOCK_EPISODES[0]);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(MOCK_EPISODES[0].durationSeconds);
  const [volume, setVolumeState] = useState<number>(0.85);
  const [playbackRate, setPlaybackRateState] = useState<number>(1);
  const [queue, setQueue] = useState<Episode[]>(MOCK_EPISODES.slice(1));
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(["ep-1", "ep-3"]);
  const [likedIds, setLikedIds] = useState<string[]>(["ep-1"]);
  const [listeningHistory, setListeningHistory] = useState<
    { episodeId: string; timestamp: number; date: string }[]
  >([
    { episodeId: "ep-1", timestamp: 1450, date: "Aug 02, 2026" },
    { episodeId: "ep-2", timestamp: 2910, date: "Aug 01, 2026" },
  ]);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      audioRef.current = new Audio();
      audioRef.current.volume = volume;
    }
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
      if (audio.duration) setDuration(audio.duration);
    };

    const handleEnded = () => {
      setIsPlaying(false);
      playNext();
    };

    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("ended", handleEnded);
    };
  }, [queue, currentEpisode]);

  const playEpisode = (episode: Episode) => {
    if (currentEpisode?.id === episode.id) {
      togglePlay();
      return;
    }

    setCurrentEpisode(episode);
    setCurrentTime(0);
    setIsPlaying(true);

    if (audioRef.current) {
      audioRef.current.src = episode.audioUrl;
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {
        // Fallback for autoplay restrictions
        setIsPlaying(true);
      });
    }

    // Add to history log
    setListeningHistory((prev) => [
      { episodeId: episode.id, timestamp: 0, date: new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }) },
      ...prev.filter((item) => item.episodeId !== episode.id),
    ]);
  };

  const togglePlay = () => {
    if (!currentEpisode) return;

    if (isPlaying) {
      setIsPlaying(false);
      audioRef.current?.pause();
    } else {
      setIsPlaying(true);
      if (audioRef.current) {
        if (!audioRef.current.src || audioRef.current.src !== currentEpisode.audioUrl) {
          audioRef.current.src = currentEpisode.audioUrl;
        }
        audioRef.current.play().catch(() => setIsPlaying(true));
      }
    }
  };

  const seek = (time: number) => {
    setCurrentTime(time);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
    }
  };

  const setVolume = (vol: number) => {
    setVolumeState(vol);
    if (audioRef.current) {
      audioRef.current.volume = vol;
    }
  };

  const setPlaybackRate = (rate: number) => {
    setPlaybackRateState(rate);
    if (audioRef.current) {
      audioRef.current.playbackRate = rate;
    }
  };

  const toggleBookmark = (id: string) => {
    setBookmarkedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleLike = (id: string) => {
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleExpand = () => setIsExpanded(!isExpanded);

  const addToQueue = (episode: Episode) => {
    if (!queue.find((e) => e.id === episode.id)) {
      setQueue((prev) => [...prev, episode]);
    }
  };

  const removeFromQueue = (id: string) => {
    setQueue((prev) => prev.filter((e) => e.id !== id));
  };

  const playNext = () => {
    if (queue.length > 0) {
      const nextEp = queue[0];
      setQueue((prev) => prev.slice(1));
      playEpisode(nextEp);
    } else {
      setIsPlaying(false);
    }
  };

  const playPrev = () => {
    if (currentTime > 5) {
      seek(0);
    } else {
      const prevEp = MOCK_EPISODES.find((e) => e.id !== currentEpisode?.id);
      if (prevEp) playEpisode(prevEp);
    }
  };

  return (
    <AudioContext.Provider
      value={{
        currentEpisode,
        isPlaying,
        currentTime,
        duration,
        volume,
        playbackRate,
        queue,
        isExpanded,
        bookmarkedIds,
        likedIds,
        listeningHistory,
        playEpisode,
        togglePlay,
        seek,
        setVolume,
        setPlaybackRate,
        toggleBookmark,
        toggleLike,
        toggleExpand,
        addToQueue,
        removeFromQueue,
        playNext,
        playPrev,
      }}
    >
      {children}
    </AudioContext.Provider>
  );
};

export const useAudio = () => {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error("useAudio must be used within an AudioProvider");
  }
  return context;
};
