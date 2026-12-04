"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SCENES } from "@/lib/storyData";
import { useLenisScroll } from "@/hooks/useLenisScroll";
import { useSoundscape } from "@/hooks/useSoundscape";
import { SoundControl } from "@/components/Music/SoundControl";
import { FilmGrain } from "@/components/Shared/FilmGrain";
import { LivingRoomStage } from "@/components/Story/LivingRoomStage";
import { CinematicIntro } from "@/components/Hero/CinematicIntro";
import { SceneBeforeYou } from "@/components/Hero/SceneBeforeYou";
import { SceneFirstLight } from "@/components/Story/SceneFirstLight";
import { SceneYouArrived } from "@/components/Story/SceneYouArrived";
import { SceneMemories } from "@/components/Memories/SceneMemories";
import { SceneLittleThings } from "@/components/Memories/SceneLittleThings";
import { SceneToday } from "@/components/Story/SceneToday";
import { SceneFuture } from "@/components/Future/SceneFuture";

// Lazy-load canvas particle engine to keep initial hydration light
const AtmosphereParticles = dynamic(
  () =>
    import("@/components/Shared/AtmosphereParticles").then(
      (mod) => mod.AtmosphereParticles
    ),
  { ssr: false }
);

const RomanticConfetti = dynamic(
  () =>
    import("@/components/Shared/RomanticConfetti").then(
      (mod) => mod.RomanticConfetti
    ),
  { ssr: false }
);

gsap.registerPlugin(ScrollTrigger);

/**
 * Main interactive short-film orchestrator.
 * Coordinates Lenis smooth scroll, GSAP ScrollTrigger timelines,
 * room color/light interpolation, and procedural soundscape.
 */
export function StoryExperience() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [confettiActive, setConfettiActive] = useState(false);
  const [entered, setEntered] = useState(false);
  const activeSceneLabel = SCENES[activeSceneIndex]?.label ?? SCENES[0].label;

  // Slow-burn warmth curve: stays cold & monochrome through Scene 1's 5 beats,
  // blooms gradually across Scenes 2–3, reaches full golden hour by Scene 5–6.
  const warmth = Math.min(1, Math.max(0, (progress - 0.22) * 1.55));

  useLenisScroll();
  const { isPlaying, startSound, toggleSound } = useSoundscape(warmth);

  const handleEnter = (withSound: boolean) => {
    window.scrollTo(0, 0);
    setEntered(true);
    if (withSound) {
      startSound();
    }
  };

  useEffect(() => {
    // Always start at the Hero section (top of the story) on refresh
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);

    const container = containerRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      // Master scroll progress tracker across the entire story
      ScrollTrigger.create({
        trigger: container,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.35,
        onUpdate: (self) => {
          setProgress(self.progress);
        },
      });

      // Track active scene for the minimal top-left chapter whisper
      const sections = gsap.utils.toArray<HTMLElement>("section[data-scene]");
      sections.forEach((section, idx) => {
        ScrollTrigger.create({
          trigger: section,
          start: "top 55%",
          end: "bottom 55%",
          onEnter: () => setActiveSceneIndex(idx),
          onEnterBack: () => setActiveSceneIndex(idx),
        });
      });

      // Trigger romantic confetti strictly when Scene 6 (Today) enters center view
      const todaySection = container.querySelector<HTMLElement>("#scene-today");
      if (todaySection) {
        ScrollTrigger.create({
          trigger: todaySection,
          start: "top 35%",
          end: "bottom bottom",
          onEnter: () => setConfettiActive(true),
          onLeaveBack: () => setConfettiActive(false),
        });
      }

      // Gentle, expensive-feeling fade & rise for narrative blocks
      const reveals = gsap.utils.toArray<HTMLElement>(".story-reveal");
      reveals.forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 1.25,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 82%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative min-h-screen overflow-x-hidden">
      {/* Interactive Loading & Entry Curtain */}
      {!entered && <CinematicIntro onEnter={handleEnter} />}

      {/* Persistent Living Room Stage */}
      <LivingRoomStage progress={progress} warmth={warmth} />

      {/* Rain & Floating Dust Particles */}
      <AtmosphereParticles warmth={warmth} />

      {/* Rose Petals & Hearts Confetti in Scene 6 (Today) & Scene 7 (The Future) */}
      <RomanticConfetti active={confettiActive} />

      {/* Analog Film Grain & Vignette */}
      <FilmGrain warmth={warmth} />

      {/* Minimal Chapter & Sound Toggle */}
      <SoundControl
        isPlaying={isPlaying}
        onToggle={toggleSound}
        warmth={warmth}
        activeSceneLabel={activeSceneLabel}
      />

      {/* Subtle vertical chapter thread (desktop) */}
      <nav
        aria-label="Story chapters"
        className="hidden md:flex fixed right-7 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-3 pointer-events-none"
      >
        {SCENES.map((scene, idx) => {
          const isActive = idx === activeSceneIndex;
          const isWarm = warmth > 0.45;
          return (
            <span
              key={scene.id}
              title={scene.label}
              className={`block rounded-full transition-all duration-500 ${
                isActive
                  ? isWarm
                    ? "h-2.5 w-2.5 bg-[#8c6647]"
                    : "h-2.5 w-2.5 bg-[#e5e7eb]"
                  : isWarm
                    ? "h-1.5 w-1.5 bg-[#8c6647]/30"
                    : "h-1.5 w-1.5 bg-white/20"
              }`}
            />
          );
        })}
      </nav>

      {/* Seven Continuous Story Scenes */}
      <main className="relative z-10">
        <SceneBeforeYou />
        <SceneFirstLight />
        <SceneYouArrived />
        <SceneMemories />
        <SceneLittleThings />
        <SceneToday />
        <SceneFuture />
      </main>
    </div>
  );
}
