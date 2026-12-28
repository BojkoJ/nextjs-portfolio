import { ImageResponse } from "next/og";

export const alt = "Jan Bojko, cloud-native full-stack developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Link preview for LinkedIn, Slack and others. Generated once at build time.
export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 90,
        background: "#0b0d0f",
        color: "#fafafa",
        fontSize: 96,
        lineHeight: 1.05,
        letterSpacing: -4,
      }}
    >
      <div>Jan Bojko</div>
      <div style={{ color: "#5cb3fa" }}>cloud-native</div>
      <div>full-stack developer</div>
      <div
        style={{
          marginTop: 48,
          fontSize: 32,
          letterSpacing: 0,
          color: "#a3a8ad",
        }}
      >
        Go · Kubernetes · Next.js · TypeScript
      </div>
    </div>,
    size
  );
}
