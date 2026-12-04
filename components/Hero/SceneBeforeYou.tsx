"use client";

import { ChevronDown } from "lucide-react";

/**
 * Scene 1: "Before You"
 * Five slow, monochrome beats honoring the weight of losing a friend on August 8, 2022
 * and the long, drained season before she arrived.
 */
export function SceneBeforeYou() {
  return (
    <section
      id="scene-before-you"
      data-scene="before-you"
      className="relative z-10 px-6"
    >
      {/* Beat 1: The quiet room & glowing monitor */}
        <div className="min-h-dvh flex flex-col items-center justify-center text-center relative">
          <div className="max-w-xl mx-auto space-y-6">
            <p className="text-[11px] uppercase tracking-[0.36em] text-[#7f858f]">
              Scene I · Quiet Rain
            </p>

            <div className="mx-auto max-w-md py-6 space-y-5">
              <h1 className="font-serif text-4xl sm:text-6xl font-normal tracking-tight text-[#e5e7eb]">
                Before you
                <span className="animate-cursor inline-block ml-1 font-light text-[#9ca3af]">
                  |
                </span>
              </h1>
              <div className="mx-auto h-px w-14 bg-white/15" />
              <p className="text-sm sm:text-base text-[#878d97] font-light leading-relaxed">
                A small room. Dim light. Rain against the glass.
              </p>
            </div>

            <p className="text-xs text-[#686e78] tracking-wide">
              Scroll slowly. Nothing here is in a hurry.
            </p>
          </div>

          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#737984]">
            <span className="text-[10px] uppercase tracking-[0.28em]">Scroll</span>
            <ChevronDown className="h-4 w-4 animate-bounce opacity-60" />
          </div>
        </div>

        {/* Beat 2: August 8, 2022 */}
        <div className="min-h-[115vh] flex items-center justify-center">
          <div className="story-reveal max-w-lg text-center space-y-5">
            <p className="text-[10px] uppercase tracking-[0.34em] text-[#7a808a]">
              August 8, 2022
            </p>
            <p className="font-serif italic text-2xl sm:text-3xl font-normal leading-relaxed text-[#cfd4dc]">
              &ldquo;I lost my friend in an accident, and something inside me went
              quiet that day.&rdquo;
            </p>
            <div className="mx-auto h-px w-12 bg-white/15" />
            <p className="text-sm sm:text-base text-[#8a909a] font-light leading-relaxed">
              It felt like someone pulled the color straight out of the air. You
              still wake up, still answer messages, still sit at the same desk—but
              everything feels miles away.
            </p>
          </div>
        </div>

        {/* Beat 3: Going through the motions */}
        <div className="min-h-[115vh] flex items-center justify-center">
          <div className="story-reveal max-w-md text-center space-y-5">
            <p className="font-serif text-2xl sm:text-3xl leading-relaxed text-[#c2c8d1]">
              Days blurred into each other.
            </p>
            <p className="text-sm sm:text-base text-[#828892] font-light leading-relaxed">
              People ask how you&apos;re doing and you say &ldquo;okay,&rdquo;
              because explaining how empty a normal afternoon can feel takes too
              much energy when you&apos;re already drained.
            </p>
          </div>
        </div>

        {/* Beat 4: Stopped expecting anything bright */}
        <div className="min-h-[110vh] flex items-center justify-center">
          <div className="story-reveal max-w-md text-center space-y-4">
            <p className="font-serif italic text-xl sm:text-2xl leading-relaxed text-[#b8bec7]">
              &ldquo;I stopped waiting for good news. I just got used to the
              rain.&rdquo;
            </p>
            <div className="mx-auto h-px w-10 bg-white/15" />
            <p className="text-xs sm:text-sm text-[#767c86] font-light">
              For more than a year, that quiet gray room was all there was.
            </p>
          </div>
        </div>

        {/* Beat 5: The breath before November 19, 2023 */}
        <div className="min-h-[95vh] flex items-center justify-center">
          <div className="story-reveal max-w-sm text-center space-y-3">
            <p className="text-[11px] uppercase tracking-[0.32em] text-[#8d939e]">
              Until one evening in November
            </p>
            <p className="font-serif text-xl sm:text-2xl text-[#d8dde5]">
              My phone lit up with four letters.
            </p>
          </div>
        </div>
    </section>
  );
}
