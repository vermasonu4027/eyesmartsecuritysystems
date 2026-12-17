import { ImageResponse } from "next/og";
import { business } from "@/data/business";
import { cities, getCity } from "@/data/cities";
import { packages } from "@/data/packages";
import { formatINR, priceFor } from "@/lib/pricing";

export const alt = "CCTV & security installation by Eye Smart Security Systems";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return cities.map((city) => ({ city: city.slug }));
}

export default async function Image({ params }: { params: Promise<{ city: string }> }) {
  const { city: slug } = await params;
  const city = getCity(slug);
  const from = city ? priceFor(packages[0], city) : null;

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
        <div style={{ display: "flex", fontSize: 30, fontWeight: 800 }}>
          EYE <span style={{ color: "#34d399", marginLeft: 10 }}>SMART</span>
          <span style={{ fontSize: 18, color: "#94a3b8", marginLeft: 14, marginTop: 10, letterSpacing: 4 }}>
            SECURITY SYSTEMS
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 34, color: "#34d399", fontWeight: 700 }}>
            {`Site survey: ${city?.surveyResponse.toLowerCase() ?? "free"}`}
          </div>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2, marginTop: 12 }}>
            {`CCTV & Security in ${city?.name ?? "Delhi NCR"}`}
          </div>
          {from && (
            <div style={{ fontSize: 36, color: "#e2e8f0", marginTop: 24 }}>
              {`4-camera kit from ${formatINR(from[0])} + GST`}
            </div>
          )}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, color: "#e2e8f0" }}>
          <span>Shops · Offices · Cafés</span>
          <span style={{ color: "#34d399", fontWeight: 700 }}>{business.phoneDisplay}</span>
        </div>
      </div>
    ),
    size
  );
}
