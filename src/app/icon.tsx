import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#142B3A",
          color: "#F5F3EE",
          fontSize: 14,
          fontWeight: 600,
          letterSpacing: "0.06em",
          borderRadius: 6,
          fontFamily: "Georgia, serif",
        }}
      >
        PW
      </div>
    ),
    {
      ...size,
    }
  );
}
