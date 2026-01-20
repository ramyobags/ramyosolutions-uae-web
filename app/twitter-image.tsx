import { ImageResponse } from "next/og"

import { siteConfig } from "@/lib/site"

export const runtime = "edge"

export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function TwitterImage() {
  // Reuse the same composition as OpenGraph for consistent previews.
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0a0a0a",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: "-30%",
            background:
              "radial-gradient(circle at top, rgba(56,189,248,0.20), transparent 55%)",
          }}
        />

        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0.35,
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.10) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.10) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage:
              "radial-gradient(circle at top, rgba(0,0,0,1), rgba(0,0,0,0) 70%)",
          }}
        />

        <div
          style={{
            width: 1040,
            display: "flex",
            gap: 28,
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", gap: 18, alignItems: "center" }}>
            <div
              style={{
                width: 86,
                height: 86,
                borderRadius: 18,
                border: "1px solid rgba(255,255,255,0.18)",
                background: "rgba(255,255,255,0.05)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg
                width="64"
                height="64"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#ffffff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16" />
              </svg>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div
                style={{
                  fontSize: 44,
                  lineHeight: 1.1,
                  color: "rgba(255,255,255,0.98)",
                  fontWeight: 700,
                  letterSpacing: -0.8,
                }}
              >
                {siteConfig.legalName}
              </div>

              <div
                style={{
                  fontSize: 22,
                  color: "rgba(255,255,255,0.74)",
                  lineHeight: 1.35,
                  maxWidth: 720,
                }}
              >
                Dubai-based blockchain consulting & smart contract development —
                Solana ecosystem.
              </div>

              <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <div
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: 999,
                    background: "#38bdf8",
                    boxShadow: "0 0 0 6px rgba(56,189,248,0.12)",
                  }}
                />
                <div
                  style={{
                    fontSize: 16,
                    color: "rgba(255,255,255,0.70)",
                  }}
                >
                  Operating in the UAE
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    { width: size.width, height: size.height }
  )
}
