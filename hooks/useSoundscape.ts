"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface SoundscapeState {
  isPlaying: boolean;
  startSound: () => void;
  toggleSound: () => void;
}

/**
 * Hybrid soundscape engine:
 * - Procedural soft rain (prominent in Scene 1, softens as warmth rises)
 * - Real romantic piano MP3s:
 *   1. "Until We Meet Again" fades in gently at Scene 2 (First Light)
 *   2. Crossfades smoothly into "LOVE" as the story reaches Memories & Today
 */
export function useSoundscape(warmth: number): SoundscapeState {
  const [isPlaying, setIsPlaying] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const rainGainRef = useRef<GainNode | null>(null);
  const track1Ref = useRef<HTMLAudioElement | null>(null);
  const track2Ref = useRef<HTMLAudioElement | null>(null);
  const warmthRef = useRef(warmth);

  // Smoothly update rain & crossfade track volumes as warmth changes
  useEffect(() => {
    warmthRef.current = warmth;
    if (!isPlaying) return;

    const ctx = ctxRef.current;
    if (ctx && rainGainRef.current) {
      const targetRain = Math.max(0.015, 0.13 - warmth * 0.11);
      rainGainRef.current.gain.setTargetAtTime(targetRain, ctx.currentTime, 0.45);
    }

    // Music fades in softly starting around warmth = 0.12 (Scene 2)
    const musicMaster = Math.max(0, Math.min(1, (warmth - 0.12) / 0.35)) * 0.45;
    // Crossfade from track 1 ("Until We Meet Again") to track 2 ("LOVE") between warmth 0.55 -> 0.85
    const crossfade = Math.max(0, Math.min(1, (warmth - 0.55) / 0.3));

    if (track1Ref.current) {
      track1Ref.current.volume = Math.max(0, Math.min(1, musicMaster * (1 - crossfade)));
    }
    if (track2Ref.current) {
      track2Ref.current.volume = Math.max(0, Math.min(1, musicMaster * crossfade));
    }
  }, [warmth, isPlaying]);

  const initAudio = useCallback(() => {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioCtx && !ctxRef.current) {
      const ctx = new AudioCtx();
      ctxRef.current = ctx;

      const bufferSize = ctx.sampleRate * 3;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let b0 = 0;
      let b1 = 0;
      let b2 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99765 * b0 + white * 0.099046;
        b1 = 0.963 * b1 + white * 0.2965164;
        b2 = 0.57 * b2 + white * 1.0526913;
        output[i] = (b0 + b1 + b2 + white * 0.1848) * 0.08;
      }

      const rainSource = ctx.createBufferSource();
      rainSource.buffer = noiseBuffer;
      rainSource.loop = true;

      const rainFilter = ctx.createBiquadFilter();
      rainFilter.type = "bandpass";
      rainFilter.frequency.value = 920;
      rainFilter.Q.value = 0.65;

      const rainGain = ctx.createGain();
      rainGain.gain.value = Math.max(0.015, 0.13 - warmthRef.current * 0.11);

      rainSource.connect(rainFilter);
      rainFilter.connect(rainGain);
      rainGain.connect(ctx.destination);
      rainSource.start();
      rainGainRef.current = rainGain;
    }

    if (!track1Ref.current) {
      const t1 = new Audio("/audio/until-we-meet-again.mp3");
      t1.loop = true;
      t1.volume = 0;
      track1Ref.current = t1;
    }

    if (!track2Ref.current) {
      const t2 = new Audio("/audio/love.mp3");
      t2.loop = true;
      t2.volume = 0;
      track2Ref.current = t2;
    }
  }, []);

  const startSound = useCallback(() => {
    if (isPlaying) return;
    initAudio();

    if (ctxRef.current && ctxRef.current.state === "suspended") {
      void ctxRef.current.resume();
    }

    const w = warmthRef.current;
    const musicMaster = Math.max(0, Math.min(1, (w - 0.12) / 0.35)) * 0.45;
    const crossfade = Math.max(0, Math.min(1, (w - 0.55) / 0.3));

    if (track1Ref.current) {
      track1Ref.current.volume = Math.max(0, Math.min(1, musicMaster * (1 - crossfade)));
      void track1Ref.current.play().catch(() => {});
    }
    if (track2Ref.current) {
      track2Ref.current.volume = Math.max(0, Math.min(1, musicMaster * crossfade));
      void track2Ref.current.play().catch(() => {});
    }

    setIsPlaying(true);
  }, [isPlaying, initAudio]);

  const toggleSound = useCallback(() => {
    if (!isPlaying) {
      startSound();
    } else {
      if (ctxRef.current && ctxRef.current.state === "running") {
        void ctxRef.current.suspend();
      }
      track1Ref.current?.pause();
      track2Ref.current?.pause();
      setIsPlaying(false);
    }
  }, [isPlaying, startSound]);

  useEffect(() => {
    return () => {
      track1Ref.current?.pause();
      track2Ref.current?.pause();
      if (ctxRef.current) {
        void ctxRef.current.close();
      }
    };
  }, []);

  return { isPlaying, startSound, toggleSound };
}
