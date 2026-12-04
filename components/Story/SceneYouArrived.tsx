"use client";

/**
 * Scene 3: "You Arrived"
 * Handcrafted editorial typography with a soft warm wash behind the letters—no boxed cards.
 */
export function SceneYouArrived() {
  return (
    <section
      id="scene-you-arrived"
      data-scene="you-arrived"
      className="relative z-10 px-6 md:px-20"
    >
      {/* Beat 1: Color lingers */}
      <div className="min-h-[110vh] flex items-center justify-center md:justify-start">
        <div
          className="story-reveal max-w-lg border-l border-[#8c6647]/45 pl-6 sm:pl-8 py-4 space-y-5 text-left"
          style={{
            background:
              "radial-gradient(ellipse at left center, rgba(250, 246, 240, 0.72) 0%, rgba(250, 246, 240, 0) 78%)",
          }}
        >
          <p className="text-[11px] uppercase tracking-[0.34em] text-[#7c695a]">
            Scene III · You Arrived
          </p>

          <h2 className="font-serif text-3xl sm:text-5xl font-normal leading-[1.14] text-[#2b2522]">
            Color didn&apos;t rush in.
            <br />
            It <span className="italic text-[#7c583c]">lingered</span>.
          </h2>

          <p className="text-sm sm:text-base leading-relaxed text-[#3f3630] font-light">
            First on February 27, when we admitted our feelings with zero
            photos taken because we were both too busy pretending to be calm.
            Then on March 27, our very first video call—where one smile made
            every kilometer disappear.
          </p>
        </div>
      </div>

      {/* Beat 2: Choosing to love properly */}
      <div className="min-h-[110vh] flex items-center justify-center md:justify-end">
        <div
          className="story-reveal max-w-md border-l border-[#8c6647]/45 pl-6 sm:pl-8 py-4 space-y-5 text-left"
          style={{
            background:
              "radial-gradient(ellipse at left center, rgba(250, 246, 240, 0.72) 0%, rgba(250, 246, 240, 0) 78%)",
          }}
        >
          <p className="font-serif italic text-2xl sm:text-3xl leading-relaxed text-[#2b2522]">
            &ldquo;Worth every nervous heartbeat.&rdquo;
          </p>
          <p className="text-sm sm:text-base leading-relaxed text-[#3f3630] font-light">
            Asking your parents to court you on December 13, 2024 had my knees
            shaking harder than any exam I&apos;ve ever taken. Waiting until
            January 4, 2026—the day you finally said yes to me—was worth every
            single second.
          </p>
        </div>
      </div>
    </section>
  );
}
