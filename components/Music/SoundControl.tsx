"use client";

import { Volume2, VolumeX } from "lucide-react";

interface SoundControlProps {
  isPlaying: boolean;
  onToggle: () => void;
  warmth: number;
  activeSceneLabel: string;
}

/**
 * Minimal, unobtrusive floating pill for sound toggle and current chapter whisper.
 */
export function SoundControl({
  isPlaying,
  onToggle,
  warmth,
  activeSceneLabel,
}: SoundControlProps) {
  const isWarm = warmth > 0.45;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-5 md:px-10 md:py-6 pointer-events-none transition-colors duration-700 ${
        isWarm
          ? "bg-gradient-to-b from-[#f4ede3]/90 via-[#f4ede3]/55 to-transparent"
          : "bg-gradient-to-b from-[#0b0c0f]/90 via-[#0b0c0f]/55 to-transparent"
      }`}
    >
      <div
        className={`flex items-center gap-3 text-xs tracking-[0.2em] uppercase transition-colors duration-700 ${
          isWarm ? "text-[#5a4e46]" : "text-[#9ca3af]"
        }`}
      >
        <span
          className={`inline-block h-1.5 w-1.5 rounded-full transition-colors duration-700 ${
            isWarm ? "bg-[#c59b76]" : "bg-[#6b7280]"
          }`}
        />
        <span className="font-medium">{activeSceneLabel}</span>
      </div>

      <button
        type="button"
        onClick={onToggle}
        aria-label={isPlaying ? "Mute ambient sound" : "Play ambient sound"}
        className={`pointer-events-auto flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs tracking-wide transition-all duration-500 border ${
          isWarm
            ? "bg-[#fffdf9]/85 border-[#dfd3c3] text-[#2b2522] hover:bg-[#fffdf9]"
            : "bg-[#16181c]/75 border-white/10 text-[#d1d5db] hover:bg-[#1f2228]"
        }`}
      >
        {isPlaying ? (
          <>
            <Volume2 className="h-3.5 w-3.5 opacity-80" />
            <span>Sound On</span>
          </>
        ) : (
          <>
            <VolumeX className="h-3.5 w-3.5 opacity-70" />
            <span>Sound Off</span>
          </>
        )}
      </button>
    </header>
  );
}
