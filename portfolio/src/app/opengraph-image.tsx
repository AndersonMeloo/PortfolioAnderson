import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${profile.name} — ${profile.role}`;

/** Capa de compartilhamento, no mesmo tom claro da hero. */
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
          background: "#fafafa",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 6, color: "#9a9a9a", textTransform: "uppercase" }}>
          {profile.location.label}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 88, fontWeight: 800, letterSpacing: -2, color: "#0a0a0a" }}>{profile.name}</div>
          <div style={{ display: "flex", marginTop: 12, fontSize: 52, fontWeight: 700, letterSpacing: -1, color: "#0a0a0a" }}>
            {profile.role}
          </div>
          <div style={{ display: "flex", marginTop: 20, fontSize: 34, color: "#6b6b6b" }}>{profile.positioning}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ display: "flex", height: 6, width: 120, background: "#0a0a0a" }} />
          <div style={{ display: "flex", fontSize: 26, color: "#6b6b6b" }}>andersonrmelo.com.br</div>
        </div>
      </div>
    ),
    size,
  );
}
