import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name} | Web Design & Development Studio`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#faf7f2",
          color: "#111827",
          border: "1px solid #e5e7eb",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 32, fontWeight: 600 }}>
          <div style={{ width: 52, height: 52, borderRadius: 14, background: "#4f46e5", color: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, fontWeight: 800 }}>
            AH
          </div>
          {site.name}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>Websites that win</div>
          <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: -4, lineHeight: 1.1, color: "#4f46e5" }}>you business.</div>
          <div style={{ marginTop: 28, fontSize: 30, color: "#4b5563" }}>Business websites · Landing pages · Redesigns · Custom development</div>
        </div>
      </div>
    ),
    size,
  );
}
