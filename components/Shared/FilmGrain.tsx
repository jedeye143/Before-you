"use client";

interface FilmGrainProps {
  warmth: number;
}

/**
 * Analog film grain and subtle cinematic vignette.
 * Vignette softens as the room fills with warm sunlight.
 */
export function FilmGrain({ warmth }: FilmGrainProps) {
  const vignetteOpacity = Math.max(0.14, 0.52 - warmth * 0.36);

  return (
    <div className="fixed inset-0 pointer-events-none z-30">
      <div className="film-grain absolute inset-0 opacity-75 mix-blend-overlay" />
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, transparent 45%, rgba(6, 7, 9, 0.85) 100%)",
          opacity: vignetteOpacity,
        }}
      />
    </div>
  );
}
