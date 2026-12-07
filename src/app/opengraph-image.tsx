import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const alt = `${profile.displayName} — ${profile.descriptor}`;

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F5F3EE",
          padding: "72px 80px",
          borderTop: "12px solid #142B3A",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 20,
            letterSpacing: "0.18em",
            color: "#365B57",
            textTransform: "uppercase",
          }}
        >
          <span>{profile.displayName}</span>
          <span>B.Pharm · Portfolio</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              fontSize: 64,
              lineHeight: 1.12,
              color: "#142B3A",
              fontFamily: "Georgia, serif",
              maxWidth: 960,
            }}
          >
            {profile.headline}
          </div>
          <div
            style={{
              fontSize: 24,
              color: "#525B60",
              letterSpacing: "0.04em",
            }}
          >
            {profile.descriptor}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            borderTop: "1px solid #D8D2C7",
            paddingTop: 24,
            fontSize: 20,
            color: "#252A2D",
          }}
        >
          University Department of Pharmaceutical Sciences, MGM University
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
