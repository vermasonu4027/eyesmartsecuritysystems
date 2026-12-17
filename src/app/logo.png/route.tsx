import { ImageResponse } from "next/og";

/** Square brand logo for JSON-LD (`logo` / `image`). Served at /logo.png. */
export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#020617",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 70, fontWeight: 800, letterSpacing: -2 }}>
          EYE<span style={{ color: "#34d399", marginLeft: 20 }}>SMART</span>
        </div>
        <div style={{ fontSize: 24, color: "#94a3b8", letterSpacing: 8, marginTop: 8 }}>SECURITY SYSTEMS</div>
      </div>
    ),
    { width: 512, height: 512 }
  );
}
