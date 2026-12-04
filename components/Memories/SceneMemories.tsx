"use client";

import { MEMORY_FRAMES } from "@/lib/storyData";
import { MemoryFrame } from "./MemoryFrame";

/**
 * Scene 4: "Memories"
 * The wall becomes a curated memory gallery where photos gently float into place.
 */
export function SceneMemories() {
  return (
    <section
      id="scene-memories"
      data-scene="memories"
      className="relative min-h-dvh py-20 sm:py-36 px-5 sm:px-6 md:px-16 z-10"
    >
      <div className="mx-auto max-w-6xl">
        <div className="story-reveal max-w-lg space-y-4 mb-14 sm:mb-20">
          <p className="text-[11px] uppercase tracking-[0.32em] text-[#8c7a6b]">
            Scene IV · Memories
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal leading-[1.16] text-[#2b2522]">
            The wall began to remember us.
          </h2>
          <p className="text-sm sm:text-base text-[#6c6059] font-light leading-relaxed">
            Our favorite frames—plus the one day we never photographed. Hover or
            tap any of them to linger in the moment.
          </p>
        </div>

        {/* Organic gallery hanging layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12 items-center">
          {MEMORY_FRAMES.map((frame, index) => (
            <div
              key={frame.id}
              className={
                index === 1
                  ? "lg:translate-y-8"
                  : index === 3
                    ? "lg:-translate-y-4"
                    : ""
              }
            >
              <MemoryFrame frame={frame} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
