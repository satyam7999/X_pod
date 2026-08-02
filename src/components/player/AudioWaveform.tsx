"use client";

import React, { useEffect, useRef } from "react";

interface AudioWaveformProps {
  isPlaying: boolean;
  progress: number; // 0 to 1
  bars?: number[];
  height?: number;
  barWidth?: number;
  barGap?: number;
  activeColor?: string;
  inactiveColor?: string;
  onSeek?: (ratio: number) => void;
}

export const AudioWaveform: React.FC<AudioWaveformProps> = ({
  isPlaying,
  progress,
  bars = [20, 40, 65, 80, 50, 90, 100, 75, 45, 60, 30, 85, 95, 60, 40, 70, 85, 30, 55, 75, 90, 60, 35, 80, 55, 40, 70, 95, 65, 30],
  height = 40,
  barWidth = 3,
  barGap = 2,
  activeColor = "#FFB100",
  inactiveColor = "#333338",
  onSeek,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let phase = 0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const totalBars = bars.length;
      const calculatedWidth = totalBars * (barWidth + barGap);
      canvas.width = Math.max(calculatedWidth, canvas.clientWidth || 300);
      canvas.height = height;

      if (isPlaying) {
        phase += 0.15;
      }

      bars.forEach((baseHeightPct, i) => {
        const x = i * (barWidth + barGap);

        // Calculate dynamic height if playing
        let dynamicPct = baseHeightPct;
        if (isPlaying) {
          const wave = Math.sin(phase + i * 0.4) * 20;
          dynamicPct = Math.max(10, Math.min(100, baseHeightPct + wave));
        }

        const barH = (dynamicPct / 100) * (height - 6);
        const y = (height - barH) / 2;

        const isBarActive = i / totalBars <= progress;

        ctx.fillStyle = isBarActive ? activeColor : inactiveColor;
        ctx.beginPath();
        ctx.roundRect(x, y, barWidth, barH, 2);
        ctx.fill();
      });

      if (isPlaying) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [isPlaying, progress, bars, height, barWidth, barGap, activeColor, inactiveColor]);

  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!onSeek || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const ratio = Math.max(0, Math.min(1, clickX / rect.width));
    onSeek(ratio);
  };

  return (
    <canvas
      ref={canvasRef}
      onClick={handleClick}
      className="w-full cursor-pointer rounded-lg transition-opacity hover:opacity-90"
      style={{ height: `${height}px` }}
    />
  );
};
