import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ background: "#151311", display: "flex", height: "100%", width: "100%" }}>
        <svg height="180" viewBox="0 0 32 32" width="180">
          <path d="M21.6 10.9A7.4 7.4 0 1 0 21.6 21.1" fill="none" stroke="#faf8f5" strokeLinecap="round" strokeWidth="3.4" />
          <rect fill="#ec5a24" height="5.2" rx="1" width="3.2" x="22.4" y="13.4" />
        </svg>
      </div>
    ),
    size,
  );
}
