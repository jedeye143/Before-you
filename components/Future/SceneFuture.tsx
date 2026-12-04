"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Sprout, Frame } from "lucide-react";
import { MILESTONE_DATA } from "@/lib/storyData";

/**
 * Scene 7: "The Future"
 * Handcrafted, sacred, and editorial:
 * - Minimal waiting artifacts (empty frames, open album, growing plant)
 * - Christian Scripture centerpiece (Song of Solomon 3:4 & 1 Corinthians 13:7)
 * - Wax-sealed interactive letter with 11th monthsary greeting
 * - Clean architectural 335 -> 365 Days milestone timeline
 */
export function SceneFuture() {
  const [letterOpen, setLetterOpen] = useState(false);

  const progressPct = Math.round(
    (MILESTONE_DATA.daysTogether / MILESTONE_DATA.nextMilestone) * 100
  );

  return (
    <section
      id="scene-the-future"
      data-scene="the-future"
      className="relative min-h-[130vh] py-32 sm:py-40 px-6 md:px-16 z-10 flex flex-col justify-center"
    >
      <div className="mx-auto max-w-4xl w-full space-y-20">
        {/* Heading */}
        <div className="story-reveal text-center space-y-4">
          <p className="text-[11px] uppercase tracking-[0.36em] text-[#8c7a6b]">
            Scene VII · The Future
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal text-[#2b2522] tracking-tight">
            We&apos;re still writing our story.
          </h2>
          <p className="text-sm sm:text-base text-[#5c5048] font-light max-w-md mx-auto leading-relaxed">
            Guided by grace, rooted in patience—the best chapters of this room
            are still ahead of us.
          </p>
        </div>

        {/* Christian Scripture Centerpiece */}
        <div className="story-reveal mx-auto max-w-2xl text-center space-y-6 py-4">
          <div className="flex items-center justify-center gap-4 text-[#b58d58]">
            <span className="h-px w-12 bg-[#c59b76]/45" />
            <span className="text-[10px] uppercase tracking-[0.34em] text-[#8c6647]">
              Our Prayer &amp; Promise
            </span>
            <span className="h-px w-12 bg-[#c59b76]/45" />
          </div>

          <blockquote className="font-serif italic text-2xl sm:text-3xl leading-relaxed text-[#2b2522]">
            &ldquo;I have found the one whom my soul loves.&rdquo;
          </blockquote>
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#8c7a6b]">
            Song of Solomon 3:4
          </p>

          <div className="pt-2 max-w-lg mx-auto">
            <p className="text-sm sm:text-base leading-relaxed text-[#5c5048] font-light">
              &ldquo;Love bears all things, believes all things, hopes all
              things, endures all things. Love never ends.&rdquo;
            </p>
            <p className="mt-2 text-[10px] uppercase tracking-[0.26em] text-[#8c7a6b]">
              1 Corinthians 13:7–8
            </p>
          </div>
        </div>

        {/* Waiting Room Artifacts — open editorial layout (no boxy cards) */}
        <div className="story-reveal grid grid-cols-1 md:grid-cols-3 gap-10 border-y border-[#d8cbb9]/70 py-10">
          <div className="text-center space-y-2.5 px-2">
            <Frame className="h-5 w-5 mx-auto text-[#8c6647] stroke-[1.4]" />
            <h3 className="font-serif text-lg text-[#2b2522]">Empty Frames</h3>
            <p className="text-xs leading-relaxed text-[#6c6059]">
              Space left intentionally on the wall for mornings we haven&apos;t
              woken up to yet.
            </p>
          </div>

          <div className="text-center space-y-2.5 px-2 md:border-x md:border-[#d8cbb9]/60">
            <BookOpen className="h-5 w-5 mx-auto text-[#8c6647] stroke-[1.4]" />
            <h3 className="font-serif text-lg text-[#2b2522]">
              An Open Album
            </h3>
            <p className="text-xs leading-relaxed text-[#6c6059]">
              Cream pages waiting for future Sundays, answered prayers, and new
              cities together.
            </p>
          </div>

          <div className="text-center space-y-2.5 px-2">
            <Sprout className="h-5 w-5 mx-auto text-[#6b8e6e] stroke-[1.4]" />
            <h3 className="font-serif text-lg text-[#2b2522]">Still Growing</h3>
            <p className="text-xs leading-relaxed text-[#6c6059]">
              New leaves unfurling every week in the same quiet corner by the
              window.
            </p>
          </div>
        </div>

        {/* Wax-Sealed Interactive Letter */}
        <div className="mx-auto max-w-xl w-full pt-2">
          <button
            type="button"
            onClick={() => setLetterOpen((prev) => !prev)}
            className="paper-texture relative w-full text-left rounded-sm border border-[#d5c5b1] bg-[#faf4ea] p-8 sm:p-10 shadow-[0_22px_50px_-20px_rgba(43,37,34,0.22)] transition-all duration-500 hover:border-[#c59b76] cursor-pointer"
          >
            {/* Wax seal emblem centered at top */}
            <div className="flex flex-col items-center text-center space-y-3">
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-full shadow-md transition-transform duration-500 ${
                  letterOpen ? "scale-90 bg-[#b56b65]" : "scale-100 bg-[#9b4d47]"
                }`}
              >
                <span className="font-serif italic text-xs text-[#faf4ea] tracking-wider">
                  J&amp;O
                </span>
              </div>

              <div>
                <p className="font-serif text-xl sm:text-2xl text-[#2b2522]">
                  {letterOpen ? "For you, mylove" : "An unopened letter"}
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.24em] text-[#8c7a6b]">
                  {letterOpen ? "Tap to fold away" : "Tap to break the seal"}
                </p>
              </div>
            </div>

            <AnimatePresence initial={false}>
              {letterOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pt-7 mt-7 border-t border-[#e2d4c2] space-y-4 text-center">
                    <p className="font-serif italic text-xl text-[#8c4f49]">
                      Happy 11th monthsary, mylove ❤️
                    </p>
                    <p className="text-sm sm:text-base leading-relaxed text-[#4f443d] font-light">
                      Thank you for finding me when life felt empty, for praying
                      with me, for loving me with patience, and for choosing me
                      since January 4. I thank God every day that He wrote you
                      into my life.
                    </p>
                    <p className="font-serif italic text-xl sm:text-2xl leading-relaxed text-[#2b2522] pt-2">
                      &ldquo;Before you, I had a life.
                      <br />
                      After you, I found a home.&rdquo;
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>

        {/* Clean Architectural Milestone Timeline */}
        <div className="mx-auto max-w-lg w-full pt-4 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#8c7a6b]">
                Since {MILESTONE_DATA.officialDate}
              </p>
              <p className="font-serif text-3xl sm:text-4xl text-[#2b2522]">
                {MILESTONE_DATA.daysTogether} Days Together
              </p>
            </div>
            <div className="sm:text-right">
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#8c7a6b]">
                Next Milestone · {MILESTONE_DATA.anniversaryDate}
              </p>
              <p className="font-serif text-xl text-[#8c6647]">
                {MILESTONE_DATA.nextMilestone} Days ❤️
              </p>
            </div>
          </div>

          <div className="h-[2px] w-full bg-[#dfd2c0] overflow-hidden">
            <div
              className="h-full bg-[#8c6647] transition-all duration-1000"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Final closing whisper */}
        <footer className="pt-6 text-center space-y-2">
          <p className="font-serif italic text-base sm:text-lg text-[#5c5048]">
            Before you, I had a life. After you, I found a home.
          </p>
        </footer>
      </div>
    </section>
  );
}
