"use client";

/**
 * Scene 2: "First Light"
 * Editorial cinema typography with a delicate golden hairline—no boxed cards.
 */
export function SceneFirstLight() {
  return (
    <section
      id="scene-first-light"
      data-scene="first-light"
      className="relative z-10 px-6 md:px-20"
    >
      {/* Beat 1: The first ray of sunlight */}
      <div className="min-h-[110vh] flex items-center justify-center md:justify-end">
        <div className="story-reveal max-w-md border-l border-[#d9b38c]/45 pl-6 sm:pl-8 py-2 space-y-5 text-left [text-shadow:0_2px_22px_rgba(8,9,12,0.85)]">
          <p className="text-[11px] uppercase tracking-[0.34em] text-[#cbbba6]">
            Scene II · First Light · Nov 19, 2023
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal leading-[1.16] text-[#f5efe6]">
            A single message broke through the quiet.
          </h2>

          <p className="text-sm sm:text-base leading-relaxed text-[#ddd5c9] font-light">
            You sent <span className="italic text-[#f4d69c]">&ldquo;Jeed&rdquo;</span>,
            and I replied <span className="italic text-[#f4d69c]">&ldquo;op&rdquo;</span>.
            Honestly, two of the smallest words in history—and somehow they
            quietly hijacked my entire sleep schedule.
          </p>
        </div>
      </div>

      {/* Beat 2: Something small takes root */}
      <div className="min-h-[110vh] flex items-center justify-center md:justify-start">
        <div className="story-reveal max-w-md border-l border-[#d9b38c]/45 pl-6 sm:pl-8 py-2 space-y-5 text-left [text-shadow:0_2px_22px_rgba(8,9,12,0.85)]">
          <p className="font-serif italic text-2xl sm:text-3xl leading-relaxed text-[#f3ece2]">
            You didn&apos;t try to rush my sadness.
          </p>
          <p className="text-sm sm:text-base leading-relaxed text-[#d8d0c4] font-light">
            You just stayed long enough for the rain to soften—and for one
            small green shoot to finally dare to grow on the sill.
          </p>
        </div>
      </div>
    </section>
  );
}
