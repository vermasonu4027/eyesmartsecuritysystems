import { ImageResponse } from "next/og";
import { business } from "@/data/business";

export const alt = "Eye Smart Security Systems: commercial CCTV & security in Delhi NCR & Agra";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #020617 0%, #0f172a 60%, #064e3b 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 34, fontWeight: 800, letterSpacing: -1 }}>
          EYE <span style={{ color: "#34d399", marginLeft: 12 }}>SMART</span>
          <span style={{ fontSize: 20, color: "#94a3b8", marginLeft: 16, marginTop: 12, letterSpacing: 4 }}>
            SECURITY SYSTEMS
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>
            {"Smart Security for Delhi NCR Shops, Offices & Cafés"}
          </div>
          <div style={{ fontSize: 30, color: "#cbd5e1", marginTop: 24 }}>
            {"CCTV · Biometric attendance · Access control · AMC & repair"}
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, color: "#e2e8f0" }}>
          <span>{`Since ${business.founded} · 3,000+ installations`}</span>
          <span style={{ color: "#34d399", fontWeight: 700 }}>{business.phoneDisplay}</span>
        </div>
      </div>
    ),
    size
  );
}
