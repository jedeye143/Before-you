"use client";

import { LITTLE_THINGS } from "@/lib/storyData";
import { LittleThingNote } from "./LittleThingNote";

/**
 * Scene 5: "Little Things"
 * Ordinary moments presented naturally as handwritten notes, sticky notes, postcards, and polaroids.
 */
export function SceneLittleThings() {
  return (
    <section
      id="scene-little-things"
      data-scene="little-things"
      className="relative min-h-dvh py-20 sm:py-36 px-5 sm:px-6 md:px-16 z-10"
    >
      <div className="mx-auto max-w-5xl">
        <div className="story-reveal max-w-lg mx-auto text-center space-y-4 mb-16 sm:mb-20">
          <p className="text-[11px] uppercase tracking-[0.32em] text-[#8c7a6b]">
            Scene V · Little Things
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal leading-[1.18] text-[#2b2522]">
            It was never the grand gestures.
          </h2>
          <p className="text-sm sm:text-base text-[#6c6059] font-light leading-relaxed">
            It was the quiet, ordinary pieces left scattered across our days.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-9 items-start">
          {LITTLE_THINGS.map((item, index) => (
            <LittleThingNote key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
