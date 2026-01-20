import { ImageResponse } from "next/og"

export const runtime = "edge"

export const size = { width: 32, height: 32 }
export const contentType = "image/png"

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
          background: "#0a0a0a",
        }}
      >
        <svg
          width="26"
          height="26"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Base */}
          <rect x="7" y="14" width="18" height="12" rx="2" fill="#ffffff" />

          {/* Towers */}
          <rect x="7" y="9" width="5" height="5" rx="1" fill="#ffffff" />
          <rect x="20" y="9" width="5" height="5" rx="1" fill="#ffffff" />
          <rect x="13.5" y="7" width="5" height="7" rx="1" fill="#ffffff" />

          {/* Battlements */}
          <rect x="7" y="7" width="2" height="2" fill="#ffffff" />
          <rect x="10" y="7" width="2" height="2" fill="#ffffff" />
          <rect x="20" y="7" width="2" height="2" fill="#ffffff" />
          <rect x="23" y="7" width="2" height="2" fill="#ffffff" />

          {/* Cutouts */}
          <rect x="15" y="19" width="2" height="7" rx="1" fill="#0a0a0a" />
          <rect x="10" y="17" width="2" height="2" rx="0.5" fill="#0a0a0a" />
          <rect x="20" y="17" width="2" height="2" rx="0.5" fill="#0a0a0a" />
        </svg>
      </div>
    ),
    {
      width: size.width,
      height: size.height,
    }
  )
}


