"use client";

import { motion } from "framer-motion";

/**
 * Scene 6: "Today"
 * The room is fully alive in warm golden-hour sunlight.
 * Celebrates the 11th monthsary with a romantic greeting and drifting rose petals.
 */
export function SceneToday() {
  return (
    <section
      id="scene-today"
      data-scene="today"
      className="relative min-h-[125vh] flex items-center justify-center px-6 text-center z-10"
    >
      <div
        className="story-reveal max-w-2xl mx-auto space-y-8 py-16 px-6 rounded-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(250, 246, 240, 0.88) 0%, rgba(250, 246, 240, 0) 78%)",
        }}
      >
        <p className="text-[11px] uppercase tracking-[0.36em] text-[#8c7a6b]">
          Scene VI · Today
        </p>

        <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-[#2b2522] leading-[1.12]">
          This is my life now.
        </h2>

        <p className="font-serif italic text-xl sm:text-2xl md:text-3xl text-[#5c5048]">
          And you&apos;re the reason it looks this way.
        </p>

        {/* Romantic 11th Monthsary Celebration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 12 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="pt-4 space-y-3"
        >
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#c96b6b]/45" />
            <span className="text-[10px] uppercase tracking-[0.32em] text-[#9b4d47]">
              December 4, 2026
            </span>
            <span className="h-px w-10 bg-[#c96b6b]/45" />
          </div>

          <p className="font-serif italic text-2xl sm:text-4xl text-[#8c423d]">
            Happy 11th monthsary, mylove ❤️
          </p>

          <p className="text-xs sm:text-sm text-[#6c6059] font-light max-w-md mx-auto leading-relaxed">
            Eleven months of choosing each other, growing in faith, and
            turning an ordinary room into home.
          </p>
        </motion.div>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3 text-[11px] uppercase tracking-[0.26em] text-[#7c6d60]">
          <span>Warm sunlight</span>
          <span>·</span>
          <span>Growing plants</span>
          <span>·</span>
          <span>Home</span>
        </div>
      </div>
    </section>
  );
}
