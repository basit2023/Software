import { ImageResponse } from "next/og";
import { companyConfig } from "@/config/company";

export const alt = `${companyConfig.name} - ${companyConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const companyName = companyConfig.name;
  const domain = companyConfig.siteUrl?.replace(/^https?:\/\//, "") ?? "";

  return new ImageResponse(
    (
      <div
        style={{
          alignItems: "center",
          background: "#faf8f5",
          color: "#151311",
          display: "flex",
          height: "100%",
          justifyContent: "center",
          padding: "72px",
          width: "100%",
        }}
      >
        <div
          style={{
            border: "1px solid #e5e0d7",
            borderRadius: "28px",
            display: "flex",
            flexDirection: "column",
            height: "100%",
            justifyContent: "space-between",
            padding: "58px",
            width: "100%",
          }}
        >
          <div style={{ color: "#c9441a", display: "flex", fontSize: 24, letterSpacing: 3 }}>
            SOFTWARE HOUSE
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ alignItems: "center", display: "flex", fontSize: 72, fontWeight: 700, gap: 24, letterSpacing: -3 }}>
              <svg height="84" viewBox="0 0 32 32" width="84">
                <rect fill="#151311" height="32" rx="8" width="32" />
                <path d="M21.6 10.9A7.4 7.4 0 1 0 21.6 21.1" fill="none" stroke="#faf8f5" strokeLinecap="round" strokeWidth="3.4" />
                <rect fill="#ec5a24" height="5.2" rx="1" width="3.2" x="22.4" y="13.4" />
              </svg>
              <span>{companyName.toLowerCase()}</span>
              <span style={{ color: "#ec5a24", marginLeft: -24 }}>.</span>
            </div>
            <div style={{ color: "#5a554e", display: "flex", fontSize: 30, marginTop: 24 }}>
              {companyConfig.tagline}
            </div>
          </div>
          <div style={{ color: "#767067", display: "flex", fontSize: 26, justifyContent: "space-between" }}>
            <span>Web · Mobile · SaaS · AI · ERP · CRM</span>
            <span style={{ color: "#151311" }}>{domain}</span>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
