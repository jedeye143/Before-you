"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Calendar } from "lucide-react";
import { MemoryFrameData } from "@/types/story";

interface MemoryFrameProps {
  frame: MemoryFrameData;
  index: number;
}

/**
 * Wall memory item:
 * - When `imageSrc` is present, renders as a warm wooden & linen-matted photo frame.
 * - When `imageSrc` is absent (e.g. Feb 27, 2024), renders as a brass-pinned linen keepsake.
 * Mouse hover or touch tap reveals Date, Location, and Memory without double-toggling on mobile.
 */
export function MemoryFrame({ frame, index }: MemoryFrameProps) {
  const [revealed, setRevealed] = useState(false);

  const handlePointerEnter = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse") setRevealed(true);
  };

  const handlePointerLeave = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse") setRevealed(false);
  };

  if (!frame.imageSrc) {
    return (
      <motion.article
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.9, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
        style={{ rotate: `${frame.tilt * 0.7}deg` }}
        whileHover={{ y: -5, rotate: 0, transition: { duration: 0.35 } }}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onClick={() => setRevealed((prev) => !prev)}
        className="group relative cursor-pointer select-none"
      >
        <div
          aria-hidden="true"
          className="mx-auto -mb-1.5 h-2.5 w-2.5 rounded-full bg-[#b58d58] shadow-sm relative z-10"
        />
        <div className="paper-texture relative overflow-hidden rounded-sm border border-[#d8cbb9] bg-[#faf5ec]/95 p-6 sm:p-7 shadow-[0_14px_32px_-16px_rgba(43,37,34,0.22)] transition-shadow duration-500 group-hover:shadow-[0_20px_42px_-14px_rgba(43,37,34,0.3)] min-h-[210px] flex flex-col justify-between">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] uppercase tracking-[0.2em] text-[#8c7a6b]">
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3 w-3 opacity-75" />
              {frame.date}
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3 w-3 opacity-75" />
              {frame.location}
            </span>
          </div>

          <div className="my-5 text-center space-y-2">
            <div
              className="mx-auto h-1.5 w-8 rounded-full opacity-60"
              style={{ backgroundColor: frame.accentColor }}
            />
            <h3 className="font-serif text-xl sm:text-2xl text-[#2b2522]">
              {frame.title}
            </h3>
            <p className="text-[11px] italic text-[#8c7a6b]">
              No picture taken—only felt
            </p>
          </div>

          <div className="h-px w-full bg-[#e6dacb]" />

          <div
            className={`absolute inset-0 flex flex-col justify-center bg-[#2b2522]/92 p-5 sm:p-6 text-[#faf6f0] transition-opacity duration-500 ${
              revealed ? "opacity-100" : "opacity-0"
            }`}
          >
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] uppercase tracking-[0.18em] text-[#e5d8c8]">
                <span>{frame.date}</span>
                <span>·</span>
                <span>{frame.location}</span>
              </div>
              <p className="font-serif text-sm sm:text-base leading-relaxed text-[#fffdf9]">
                {frame.memory}
              </p>
            </div>
          </div>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.9, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotate: `${frame.tilt}deg` }}
      whileHover={{ y: -6, rotate: 0, transition: { duration: 0.4 } }}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onClick={() => setRevealed((prev) => !prev)}
      className="group relative cursor-pointer select-none"
    >
      <div className="rounded-sm bg-[#8c6647] p-2 sm:p-3 shadow-[0_18px_38px_-14px_rgba(43,37,34,0.28)] transition-shadow duration-500 group-hover:shadow-[0_24px_48px_-12px_rgba(43,37,34,0.36)]">
        <div className="bg-[#faf6f0] p-2 sm:p-3.5">
          <div className="relative overflow-hidden bg-[#ebe3d6]">
            <img
              src={frame.imageSrc}
              alt={frame.title}
              loading="lazy"
              className="w-full h-auto max-h-[320px] sm:max-h-[380px] object-contain mx-auto transition-transform duration-700 group-hover:scale-[1.02]"
            />

            <div
              className={`absolute inset-0 flex flex-col justify-end bg-[#2b2522]/85 p-4 text-[#faf6f0] transition-opacity duration-500 ${
                revealed ? "opacity-100" : "opacity-0"
              }`}
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] uppercase tracking-[0.18em] text-[#e5d8c8]">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {frame.date}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {frame.location}
                  </span>
                </div>
                <p className="font-serif text-xs sm:text-base leading-snug text-[#fffdf9]">
                  {frame.memory}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-2.5 flex items-center justify-between gap-2 px-1 text-xs text-[#6c6059]">
        <span className="font-serif italic">{frame.title}</span>
        <span className="text-[10px] tracking-widest uppercase opacity-70 shrink-0">
          {frame.date}
        </span>
      </div>
    </motion.article>
  );
}
