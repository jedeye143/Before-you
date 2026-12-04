"use client";

import { useEffect, useRef } from "react";

interface AtmosphereParticlesProps {
  /** 0 = cold rain & dim dust, 1 = warm golden dust motes */
  warmth: number;
}

interface DustMote {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  phase: number;
}

interface RainDrop {
  x: number;
  y: number;
  len: number;
  speed: number;
  alpha: number;
}

/**
 * 60fps canvas atmosphere:
 * - Soft diagonal rain in Scene 1 that gradually fades as sunlight enters
 * - Tiny floating dust particles that catch warm light as the story progresses
 */
export function AtmosphereParticles({ warmth }: AtmosphereParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const warmthRef = useRef(warmth);

  useEffect(() => {
    warmthRef.current = warmth;
  }, [warmth]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    const dustCount = 46;
    const dust: DustMote[] = Array.from({ length: dustCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.7 + Math.random() * 1.5,
      vx: (Math.random() - 0.5) * 0.18,
      vy: -0.06 - Math.random() * 0.16,
      alpha: 0.18 + Math.random() * 0.42,
      phase: Math.random() * Math.PI * 2,
    }));

    const rainCount = 65;
    const rain: RainDrop[] = Array.from({ length: rainCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      len: 14 + Math.random() * 20,
      speed: 5.5 + Math.random() * 3.5,
      alpha: 0.08 + Math.random() * 0.14,
    }));

    let t = 0;
    const render = () => {
      t += 0.015;
      ctx.clearRect(0, 0, width, height);

      const w = warmthRef.current;

      // Rain fades out smoothly between warmth 0 -> 0.45
      const rainVisibility = Math.max(0, 1 - w / 0.45);
      if (rainVisibility > 0.01) {
        ctx.strokeStyle = `rgba(190, 200, 214, ${0.28 * rainVisibility})`;
        ctx.lineWidth = 0.85;
        ctx.beginPath();
        for (const drop of rain) {
          drop.y += drop.speed;
          drop.x -= drop.speed * 0.14;
          if (drop.y > height + 30) {
            drop.y = -30;
            drop.x = Math.random() * (width + 120);
          }
          ctx.moveTo(drop.x, drop.y);
          ctx.lineTo(drop.x - drop.len * 0.14, drop.y + drop.len);
        }
        ctx.stroke();
      }

      // Floating dust motes shift from cool silver to warm golden sunlight
      const rCol = Math.round(190 + w * 58);
      const gCol = Math.round(196 + w * 26);
      const bCol = Math.round(205 - w * 55);

      for (const mote of dust) {
        mote.x += mote.vx + Math.sin(t + mote.phase) * 0.08;
        mote.y += mote.vy;

        if (mote.y < -10) mote.y = height + 10;
        if (mote.x < -10) mote.x = width + 10;
        if (mote.x > width + 10) mote.x = -10;

        const twinkle = 0.65 + 0.35 * Math.sin(t * 1.4 + mote.phase);
        ctx.fillStyle = `rgba(${rCol}, ${gCol}, ${bCol}, ${mote.alpha * twinkle})`;
        ctx.beginPath();
        ctx.arc(mote.x, mote.y, mote.r, 0, Math.PI * 2);
        ctx.fill();
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-20"
    />
  );
}
