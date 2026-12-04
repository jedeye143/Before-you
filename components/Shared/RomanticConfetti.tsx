"use client";

import { useEffect, useRef } from "react";

interface RomanticConfettiProps {
  active: boolean;
}

type ConfettiKind = "heart" | "flower" | "petal";

interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vRot: number;
  color: string;
  kind: ConfettiKind;
  alpha: number;
  swayPhase: number;
}

const COLORS = [
  "#d96b70", // rose red
  "#e89aa2", // soft pink
  "#c96b88", // berry rose
  "#f4d69c", // warm gold
  "#f3dfd4", // ivory blush
  "#b56b65", // terracotta rose
];

/**
 * 60fps canvas celebration for Scene 6 & 7:
 * Crisp hearts, 5-petal flowers with golden centers, and drifting rose petals.
 */
export function RomanticConfetti({ active }: RomanticConfettiProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const activeRef = useRef(active);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);

    const kinds: ConfettiKind[] = ["heart", "flower", "petal"];
    const items: ConfettiPiece[] = Array.from({ length: 48 }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height - height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: 0.75 + Math.random() * 0.95,
      size: 7 + Math.random() * 6,
      rotation: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.022,
      color: COLORS[idx % COLORS.length],
      kind: kinds[idx % kinds.length],
      alpha: 0.55 + Math.random() * 0.35,
      swayPhase: Math.random() * Math.PI * 2,
    }));

    let masterOpacity = 0;
    let t = 0;
    let raf = 0;

    const drawHeart = (s: number) => {
      ctx.beginPath();
      ctx.moveTo(0, s * 0.85);
      ctx.bezierCurveTo(-s * 1.15, s * 0.15, -s * 1.1, -s * 0.75, 0, -s * 0.25);
      ctx.bezierCurveTo(s * 1.1, -s * 0.75, s * 1.15, s * 0.15, 0, s * 0.85);
      ctx.closePath();
      ctx.fill();
    };

    const drawFlower = (s: number, color: string) => {
      const petalDist = s * 0.52;
      const petalR = s * 0.42;
      ctx.fillStyle = color;
      for (let i = 0; i < 5; i++) {
        const angle = (i * Math.PI * 2) / 5;
        ctx.beginPath();
        ctx.arc(
          Math.cos(angle) * petalDist,
          Math.sin(angle) * petalDist,
          petalR,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }
      // Warm golden center
      ctx.fillStyle = "#f4d69c";
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.28, 0, Math.PI * 2);
      ctx.fill();
    };

    const drawPetal = (s: number) => {
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.75);
      ctx.quadraticCurveTo(s * 0.65, 0, 0, s * 0.75);
      ctx.quadraticCurveTo(-s * 0.65, 0, 0, -s * 0.75);
      ctx.closePath();
      ctx.fill();
    };

    const render = () => {
      t += 0.02;
      const target = activeRef.current ? 1 : 0;
      masterOpacity += (target - masterOpacity) * 0.05;

      ctx.clearRect(0, 0, width, height);

      if (masterOpacity > 0.01) {
        for (const p of items) {
          p.y += p.vy;
          p.x += p.vx + Math.sin(t + p.swayPhase) * 0.45;
          p.rotation += p.vRot;

          if (p.y > height + 30) {
            p.y = -25;
            p.x = Math.random() * width;
          }
          if (p.x < -30) p.x = width + 30;
          if (p.x > width + 30) p.x = -30;

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.globalAlpha = p.alpha * masterOpacity;
          ctx.fillStyle = p.color;

          if (p.kind === "heart") {
            drawHeart(p.size);
          } else if (p.kind === "flower") {
            drawFlower(p.size * 0.9, p.color);
          } else {
            drawPetal(p.size);
          }
          ctx.restore();
        }
      }

      raf = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[25]"
    />
  );
}
