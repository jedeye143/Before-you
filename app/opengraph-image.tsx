import { ImageResponse } from "next/og";

export const alt = "Before You → After You";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

/**
 * Spoiler-free cinematic Open Graph preview card for link sharing.
 */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(125deg, #0b0c0f 0%, #14171c 48%, #2a241f 78%, #3c3026 100%)",
          color: "#f2ece4",
          position: "relative",
          fontFamily: "Georgia, serif",
        }}
      >
        {/* Soft golden ray accent in top-right */}
        <div
          style={{
            position: "absolute",
            top: -120,
            right: -80,
            width: 560,
            height: 560,
            borderRadius: "9999px",
            background:
              "radial-gradient(circle, rgba(244, 214, 156, 0.24) 0%, rgba(244, 214, 156, 0) 70%)",
          }}
        />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: 22,
            padding: "0 80px",
          }}
        >
          <div
            style={{
              fontSize: 16,
              letterSpacing: "0.38em",
              textTransform: "uppercase",
              color: "#a89b8c",
              fontFamily: "sans-serif",
            }}
          >
            A Short Interactive Story
          </div>

          <div
            style={{
              fontSize: 74,
              fontWeight: 400,
              letterSpacing: "-0.02em",
              color: "#f5efe6",
              display: "flex",
              alignItems: "center",
              gap: 20,
            }}
          >
            <span>Before You</span>
            <span style={{ color: "#d9b38c", fontStyle: "italic" }}>→</span>
            <span>After You</span>
          </div>

          <div
            style={{
              width: 72,
              height: 1,
              backgroundColor: "rgba(217, 179, 140, 0.45)",
              marginTop: 6,
            }}
          />

          <div
            style={{
              fontSize: 24,
              fontStyle: "italic",
              color: "#cfc6ba",
            }}
          >
            Step inside a quiet room. Turn your sound on. Scroll slowly.
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
