import { ImageResponse } from "next/og";

import { site } from "@/lib/site";

export const alt = `${site.name}: a few new words a day, on your home screen`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The link preview: wordmark, headline and a word card, in brand colours. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#fafaf8",
          color: "#161616",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 620 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <svg width="84" height="84" viewBox="0 0 120 120">
              <rect x="16" y="20" width="62" height="82" rx="10" fill="#fff" stroke="#161616" strokeWidth="5" transform="rotate(-12 47 61)" />
              <rect x="43" y="25" width="62" height="82" rx="10" fill="#161616" />
              <rect x="38" y="20" width="62" height="82" rx="10" fill="#FFE14D" stroke="#161616" strokeWidth="5" />
              <polyline points="51,46 60,80 69,60 78,80 87,46" fill="none" stroke="#161616" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span style={{ fontSize: 60, fontWeight: 800, letterSpacing: -2 }}>wizlet</span>
          </div>
          <div style={{ marginTop: 44, fontSize: 64, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>
            Learn a language every time you unlock your phone.
          </div>
          <div style={{ marginTop: 28, fontSize: 28, color: "#5e5e5a" }}>
            New words and daily facts, right on your home screen.
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: 340,
            padding: 32,
            background: "#fff",
            border: "4px solid #161616",
            borderRadius: 28,
            boxShadow: "12px 12px 0 #161616",
          }}
        >
          <div style={{ display: "flex", fontSize: 20, border: "3px solid #161616", borderRadius: 10, padding: "2px 12px", alignSelf: "flex-start" }}>
            noun
          </div>
          <div style={{ display: "flex", marginTop: 24, fontSize: 64, fontWeight: 800, background: "#FFE14D", padding: "0 12px", alignSelf: "flex-start" }}>
            agua
          </div>
          <div style={{ marginTop: 10, fontSize: 24, color: "#5e5e5a" }}>Spanish</div>
          <div style={{ marginTop: 24, fontSize: 16, letterSpacing: 2, color: "#5e5e5a" }}>MEANING</div>
          <div style={{ fontSize: 32, fontWeight: 700 }}>water</div>
        </div>
      </div>
    ),
    size,
  );
}
