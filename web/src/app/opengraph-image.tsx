import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#0f1923",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "flex-end",
          padding: "64px",
        }}
      >
        <p
          style={{
            color: "#d4750a",
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            marginBottom: 16,
          }}
        >
          PROFESSIONAL ROOFING
        </p>
        <h1
          style={{
            color: "#ffffff",
            fontSize: 64,
            fontWeight: 800,
            lineHeight: 1.05,
            marginBottom: 24,
            maxWidth: 800,
          }}
        >
          Apex Roofing Co.
        </h1>
        <p style={{ color: "rgba(255,255,255,0.75)", fontSize: 24, maxWidth: 700 }}>
          Expert roofing services you can trust. Manchester and surrounding areas.
        </p>
      </div>
    ),
    { ...size }
  );
}
