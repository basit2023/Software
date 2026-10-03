import { ImageResponse } from "next/og";
import { companyConfig } from "@/config/company";

export const alt = "Software development services for web, mobile, and custom products";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const companyName =
    companyConfig.name === "Your Company"
      ? "Software Development Company"
      : companyConfig.name;

  return new ImageResponse(
    (
      <div
        style={{
          alignItems: "center",
          background: "#08111f",
          color: "#ffffff",
          display: "flex",
          height: "100%",
          justifyContent: "center",
          padding: "72px",
          width: "100%",
        }}
      >
        <div
          style={{
            border: "1px solid #334155",
            borderRadius: "28px",
            display: "flex",
            flexDirection: "column",
            height: "100%",
            justifyContent: "space-between",
            padding: "58px",
            width: "100%",
          }}
        >
          <div style={{ color: "#60a5fa", display: "flex", fontSize: 24, letterSpacing: 3 }}>
            SOFTWARE DEVELOPMENT
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 64, fontWeight: 700, lineHeight: 1.08 }}>
              {companyName}
            </div>
            <div style={{ color: "#cbd5e1", display: "flex", fontSize: 30, marginTop: 24 }}>
              Web, mobile, and custom software built around clear product goals.
            </div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
