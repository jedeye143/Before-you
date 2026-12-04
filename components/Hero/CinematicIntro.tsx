"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2 } from "lucide-react";

interface CinematicIntroProps {
  onEnter: (withSound: boolean) => void;
}

/**
 * Spoiler-free, mysterious, and interactive opening curtain.
 * Builds quiet curiosity without revealing any dates, names, or surprises.
 * Hovering the invitation widens a soft doorway of warm light.
 */
export function CinematicIntro({ onEnter }: CinematicIntroProps) {
  const [ready, setReady] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setReady(true), 1400);
    return () => clearTimeout(timer);
  }, []);

  const handleStart = (withSound: boolean) => {
    setExiting(true);
    setTimeout(() => {
      onEnter(withSound);
    }, 800);
  };

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#07080a] px-6 text-center overflow-hidden"
        >
          {/* Subtle doorway of light that widens when she hovers the button */}
          <motion.div
            aria-hidden="true"
            animate={{
              opacity: hovering ? 0.45 : ready ? 0.16 : 0.06,
              scaleY: hovering ? 1.08 : 1,
              scaleX: hovering ? 1.35 : 1,
            }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute h-[420px] w-[220px] rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(244, 214, 156, 0.45) 0%, rgba(217, 179, 140, 0.12) 55%, transparent 80%)",
            }}
          />

          <div className="relative z-10 max-w-md w-full space-y-10">
            {/* Mysterious, spoiler-free opening lines */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, ease: "easeOut" }}
              className="space-y-4"
            >
              <p className="text-[10px] uppercase tracking-[0.42em] text-[#7c828d]">
                Before You → After You
              </p>

              <h1 className="font-serif italic text-2xl sm:text-4xl font-normal text-[#ece6de] leading-snug">
                Someone left this room for you.
              </h1>

              <p className="text-xs sm:text-sm text-[#858b96] font-light tracking-wide">
                Turn your sound on. Don&apos;t rush.
              </p>
            </motion.div>

            {/* Minimal breathing line */}
            <div className="mx-auto w-24 h-px bg-white/10 overflow-hidden">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: ready ? "0%" : "-25%" }}
                transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-[#d9b38c]/70"
              />
            </div>

            {/* Interactive entry */}
            <div className="min-h-[88px] flex flex-col items-center justify-center gap-3.5">
              {ready && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col items-center gap-3.5"
                >
                  <button
                    type="button"
                    onMouseEnter={() => setHovering(true)}
                    onMouseLeave={() => setHovering(false)}
                    onClick={() => handleStart(true)}
                    className="group inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-7 py-3 text-xs uppercase tracking-[0.26em] text-[#f2ece4] transition-all duration-500 hover:border-[#d9b38c]/70 hover:bg-[#d9b38c]/15 cursor-pointer"
                  >
                    <Volume2 className="h-3.5 w-3.5 text-[#d9b38c] transition-transform duration-300 group-hover:scale-110" />
                    <span>Step Inside</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStart(false)}
                    className="text-[11px] tracking-widest text-[#646a74] hover:text-[#9ca3af] transition-colors cursor-pointer"
                  >
                    or enter quietly
                  </button>
                </motion.div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
