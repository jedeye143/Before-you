"use client";

import { useEffect, useMemo, useState } from "react";

interface LivingRoomStageProps {
  /** Global normalized scroll progress across the story (0 to 1) */
  progress: number;
  /** Derived warmth factor (0 = monochrome cold, 1 = golden sunlit home) */
  warmth: number;
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function lerpHex(hexA: string, hexB: string, t: number): string {
  const k = clamp01(t);
  const a = parseInt(hexA.slice(1), 16);
  const b = parseInt(hexB.slice(1), 16);
  const r = Math.round(((a >> 16) & 255) + (((b >> 16) & 255) - ((a >> 16) & 255)) * k);
  const g = Math.round(((a >> 8) & 255) + (((b >> 8) & 255) - ((a >> 8) & 255)) * k);
  const bl = Math.round((a & 255) + ((b & 255) - (a & 255)) * k);
  return `rgb(${r}, ${g}, ${bl})`;
}

/**
 * Persistent architectural room stage.
 * Every surface (wall, floor, window, curtains, desk, monitor) interpolates
 * continuously via smoothstep so darkness melts into golden-hour warmth
 * with zero abrupt color snaps.
 */
export function LivingRoomStage({ progress, warmth }: LivingRoomStageProps) {
  const [isPortrait, setIsPortrait] = useState(false);

  useEffect(() => {
    const check = () => setIsPortrait(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // Smooth eased curves for color, saturation, and brightness
  const colorCurve = smoothstep(0.08, 0.72, warmth);
  const grayscale = 1 - smoothstep(0.1, 0.58, warmth);
  const brightness = 0.72 + smoothstep(0.05, 0.7, warmth) * 0.28;

  // Staged environmental reveals
  const sunbeamOpacity = smoothstep(0.16, 0.36, progress) * 0.78;
  const sproutScale = smoothstep(0.2, 0.34, progress);
  const fullPlantsOpacity = smoothstep(0.32, 0.46, progress);
  const deskItemsOpacity = smoothstep(0.35, 0.49, progress);
  const lampGlowOpacity = smoothstep(0.38, 0.52, progress);
  const curtainSwayOpacity = smoothstep(0.3, 0.44, progress);
  const monitorBeforeOpacity = 1 - smoothstep(0.18, 0.32, progress);
  const windowRainOpacity = 1 - smoothstep(0.2, 0.42, progress);
  // Gently recede the room furniture during Scenes 6–7 so Scripture & letters read cleanly
  const stageQuietness = 1 - smoothstep(0.68, 0.85, progress) * 0.62;

  // Continuous, harmonious color interpolation (no harsh ternary snaps)
  const colors = useMemo(() => {
    const wall = lerpHex("#0e1013", "#f4ede3", colorCurve);
    const floor = lerpHex("#0a0b0d", "#e6d8c5", colorCurve);
    const floorLine = lerpHex("#191c21", "#cbbba6", colorCurve);
    const rug = lerpHex("#15181d", "#d8c8b4", colorCurve);
    const skyTop = lerpHex("#14181e", "#dce6eb", colorCurve);
    const skyBottom = lerpHex("#21262e", "#f5e4c8", colorCurve);
    const windowFrame = lerpHex("#252930", "#c7b6a1", colorCurve);
    const sill = lerpHex("#1e2228", "#b59a7d", colorCurve);
    const curtain = lerpHex("#171a1f", "#efe6d8", colorCurve);
    const deskTop = lerpHex("#1e2229", "#a67c58", colorCurve);
    const deskLeg = lerpHex("#16191e", "#73533a", colorCurve);
    const chair = lerpHex("#191c22", "#594a42", colorCurve);
    const monitorScreen = lerpHex("#14171c", "#f3e6d3", colorCurve);
    const stand = lerpHex("#242830", "#9e948a", colorCurve);
    const lampMetal = lerpHex("#282c34", "#b58d58", colorCurve);
    const lampShade = lerpHex("#2a2e36", "#cfa46a", colorCurve);

    return {
      wall,
      floor,
      floorLine,
      rug,
      skyTop,
      skyBottom,
      windowFrame,
      sill,
      curtain,
      deskTop,
      deskLeg,
      chair,
      monitorScreen,
      stand,
      lampMetal,
      lampShade,
    };
  }, [colorCurve]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 overflow-hidden"
      style={{
        backgroundColor: colors.wall,
        filter: `grayscale(${grayscale}) brightness(${brightness})`,
      }}
    >
      {/* Soft golden-hour ambient bloom */}
      <div
        className="absolute inset-0"
        style={{
          opacity: smoothstep(0.18, 0.72, warmth) * 0.85,
          background:
            "radial-gradient(ellipse 85% 75% at 26% 32%, rgba(244, 214, 156, 0.34), rgba(250, 246, 240, 0) 74%)",
        }}
      />

      <svg
        viewBox={isPortrait ? "105 40 1030 840" : "0 0 1440 900"}
        preserveAspectRatio={isPortrait ? "xMidYMid meet" : "xMidYMid slice"}
        className="h-full w-full transition-opacity duration-300"
        style={{ opacity: stageQuietness }}
      >
        <defs>
          <filter id="sunBlur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="28" />
          </filter>

          <linearGradient id="sunbeamGrad" x1="0%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#f7dca4" stopOpacity="0.48" />
            <stop offset="55%" stopColor="#f4d69c" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#f4d69c" stopOpacity="0" />
          </linearGradient>

          <radialGradient id="lampHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f7d794" stopOpacity="0.55" />
            <stop offset="60%" stopColor="#f4d69c" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#f4d69c" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="windowSky" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={colors.skyTop} />
            <stop offset="100%" stopColor={colors.skyBottom} />
          </linearGradient>
        </defs>

        {/* Floor (oversized width & height so portrait phones never show a seam) */}
        <rect x="-1200" y="675" width="3840" height="1600" fill={colors.floor} />
        <line x1="-1200" y1="675" x2="2640" y2="675" stroke={colors.floorLine} strokeWidth="2" />

        {/* Soft Woven Rug */}
        <ellipse
          cx="860"
          cy="742"
          rx="320"
          ry="44"
          fill={colors.rug}
          opacity={0.4 + colorCurve * 0.45}
        />

        {/* Window Frame (Left-center) */}
        <g transform="translate(150, 110)">
          <rect
            x="0"
            y="0"
            width="320"
            height="410"
            rx="4"
            fill="url(#windowSky)"
            stroke={colors.windowFrame}
            strokeWidth="10"
          />

          {/* Rain streaks on window glass in Scene 1 */}
          <g
            style={{ opacity: windowRainOpacity }}
            stroke="#7c8796"
            strokeWidth="1.2"
            strokeLinecap="round"
          >
            <line x1="48" y1="36" x2="38" y2="74" opacity="0.5" />
            <line x1="112" y1="70" x2="104" y2="102" opacity="0.4" />
            <line x1="215" y1="42" x2="205" y2="86" opacity="0.5" />
            <line x1="268" y1="128" x2="260" y2="164" opacity="0.35" />
            <line x1="76" y1="240" x2="66" y2="285" opacity="0.45" />
            <line x1="230" y1="255" x2="220" y2="292" opacity="0.4" />
          </g>

          {/* Window mullions */}
          <line x1="160" y1="0" x2="160" y2="410" stroke={colors.windowFrame} strokeWidth="6" />
          <line x1="0" y1="205" x2="320" y2="205" stroke={colors.windowFrame} strokeWidth="6" />
          <rect x="-16" y="406" width="352" height="16" rx="3" fill={colors.sill} />

          {/* Scene 2: First small green sprout on windowsill */}
          <g
            transform="translate(245, 406)"
            style={{
              opacity: sproutScale,
              transform: `translate(245px, 406px) scale(${0.4 + sproutScale * 0.6})`,
              transformOrigin: "bottom center",
            }}
          >
            <path d="M-16,0 L16,0 L12,-24 L-12,-24 Z" fill="#c07d63" />
            <rect x="-18" y="-28" width="36" height="6" rx="2" fill="#cf8a70" />
            <path
              d="M0,-28 Q-2,-46 2,-58"
              stroke="#6b8e6e"
              strokeWidth="2.8"
              fill="none"
              strokeLinecap="round"
            />
            <path d="M1,-46 Q-16,-56 -18,-44 Q-10,-36 1,-46 Z" fill="#7fa37c" />
            <path d="M2,-54 Q18,-66 20,-52 Q12,-44 2,-54 Z" fill="#9bb89b" />
          </g>

          {/* Scene 3: Linen curtains gently swaying */}
          <g style={{ opacity: 0.35 + curtainSwayOpacity * 0.65 }}>
            <path
              className={curtainSwayOpacity > 0.2 ? "animate-curtain" : ""}
              d="M-18,-10 L58,-10 Q42,190 66,425 L-18,425 Z"
              fill={colors.curtain}
              opacity="0.92"
            />
            <path
              className={curtainSwayOpacity > 0.2 ? "animate-curtain" : ""}
              d="M262,-10 L338,-10 L338,425 L254,425 Q278,190 262,-10 Z"
              fill={colors.curtain}
              opacity="0.92"
            />
          </g>
        </g>

        {/* Feathered, soft Ray of Sunlight (Scene 2+) */}
        <polygon
          points="155,115 465,115 1140,765 520,765"
          fill="url(#sunbeamGrad)"
          filter="url(#sunBlur)"
          style={{ opacity: sunbeamOpacity }}
        />

        {/* Scene 3+: Tall indoor plant on the floor beside the desk */}
        <g
          transform="translate(530, 675)"
          style={{
            opacity: fullPlantsOpacity,
            transform: `translate(530px, 675px) scale(${0.75 + fullPlantsOpacity * 0.25})`,
            transformOrigin: "bottom center",
          }}
        >
          <path d="M-34,0 L34,0 L28,-64 L-28,-64 Z" fill="#dfd5c7" />
          <ellipse cx="0" cy="-64" rx="28" ry="5" fill="#7a5f4b" />
          <path d="M0,-64 Q-14,-135 -36,-175" stroke="#537356" strokeWidth="3.5" fill="none" />
          <path d="M0,-64 Q8,-155 4,-205" stroke="#537356" strokeWidth="3.5" fill="none" />
          <path d="M0,-64 Q22,-130 44,-162" stroke="#537356" strokeWidth="3.5" fill="none" />
          <ellipse cx="-38" cy="-178" rx="22" ry="11" transform="rotate(-28 -38 -178)" fill="#6b8e6e" />
          <ellipse cx="-16" cy="-145" rx="18" ry="9" transform="rotate(-40 -16 -145)" fill="#84a684" />
          <ellipse cx="4" cy="-210" rx="20" ry="12" transform="rotate(-6 4 -210)" fill="#789c78" />
          <ellipse cx="44" cy="-165" rx="22" ry="11" transform="rotate(25 44 -165)" fill="#6b8e6e" />
          <ellipse cx="24" cy="-130" rx="17" ry="9" transform="rotate(35 24 -130)" fill="#9bb89b" />
        </g>

        {/* Desk & Chair (Right-center) */}
        <g transform="translate(650, 465)">
          <g transform="translate(170, 55)">
            <rect x="-42" y="-18" width="84" height="92" rx="10" fill={colors.chair} />
            <path
              d="M-38,-6 Q0,8 38,-6 L36,34 Q0,42 -36,34 Z"
              fill="#e5b8b0"
              style={{ opacity: deskItemsOpacity * 0.85 }}
            />
            <rect x="-48" y="68" width="96" height="14" rx="6" fill={colors.chair} />
            <line x1="0" y1="82" x2="0" y2="148" stroke={colors.chair} strokeWidth="8" />
            <line
              x1="-36"
              y1="148"
              x2="36"
              y2="148"
              stroke={colors.chair}
              strokeWidth="6"
              strokeLinecap="round"
            />
          </g>

          <rect x="0" y="85" width="430" height="16" rx="3" fill={colors.deskTop} />
          <rect x="24" y="101" width="12" height="109" fill={colors.deskLeg} />
          <rect x="394" y="101" width="12" height="109" fill={colors.deskLeg} />

          {/* Brass Desk Lamp */}
          <g transform="translate(26, -12)" style={{ opacity: 0.45 + deskItemsOpacity * 0.55 }}>
            <circle cx="24" cy="18" r="76" fill="url(#lampHalo)" style={{ opacity: lampGlowOpacity }} />
            <rect x="6" y="92" width="28" height="5" rx="2" fill={colors.lampMetal} />
            <path
              d="M20,92 L12,38 L32,18"
              stroke={colors.lampMetal}
              strokeWidth="3.5"
              fill="none"
              strokeLinecap="round"
            />
            <path d="M22,12 L46,24 L36,34 L16,22 Z" fill={colors.lampShade} />
          </g>

          {/* Computer Monitor */}
          <g transform="translate(145, -38)">
            <rect x="62" y="102" width="16" height="21" fill={colors.stand} />
            <rect x="40" y="120" width="60" height="4" rx="2" fill={colors.stand} />
            <rect
              x="0"
              y="0"
              width="140"
              height="102"
              rx="6"
              fill="#121417"
              stroke="#2a2e35"
              strokeWidth="2"
            />
            <rect x="6" y="6" width="128" height="90" rx="3" fill={colors.monitorScreen} />
            <text
              x="70"
              y="55"
              textAnchor="middle"
              fill="#c9cdd4"
              fontSize="12"
              fontFamily="var(--font-geist-sans), sans-serif"
              letterSpacing="0.06em"
              style={{ opacity: monitorBeforeOpacity }}
            >
              Before you...
            </text>
          </g>

          {/* Scene 3+: Stacked Books */}
          <g transform="translate(56, 51)" style={{ opacity: deskItemsOpacity }}>
            <rect x="0" y="18" width="76" height="16" rx="2" fill="#7d8f7e" />
            <rect x="6" y="4" width="66" height="14" rx="2" fill="#d9b38c" />
            <rect x="12" y="-8" width="54" height="12" rx="2" fill="#e5b8b0" />
          </g>

          {/* Scene 3+: Warm Coffee Mug */}
          <g transform="translate(332, 56)" style={{ opacity: deskItemsOpacity }}>
            <path
              d="M0,0 L28,0 L25,29 L3,29 Z"
              fill="#fffdf9"
              stroke="#d6cbbd"
              strokeWidth="1.5"
            />
            <path
              d="M27,6 Q37,6 37,14 Q37,22 26,22"
              fill="none"
              stroke="#d6cbbd"
              strokeWidth="2.5"
            />
            <path
              className="animate-steam-1"
              d="M9,-5 Q6,-14 11,-22"
              fill="none"
              stroke="#e6ddd1"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path
              className="animate-steam-2"
              d="M19,-4 Q22,-13 17,-20"
              fill="none"
              stroke="#e6ddd1"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}
