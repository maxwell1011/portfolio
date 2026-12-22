import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile, stats } from "@/content/site";

export const dynamic = "force-static";
export const alt = `${profile.name}, ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Preview image shown when the link is shared on LinkedIn, WhatsApp, X, etc.
export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), "public", "maxwell.jpg"));
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0c0d0b",
          color: "#ecebe4",
          padding: 72,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <img src={src} width={120} height={120} style={{ borderRadius: 28 }} alt="" />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 34, color: "#b3b4ab" }}>{profile.name}</div>
            <div style={{ fontSize: 22, color: "#7e8077", marginTop: 6 }}>{profile.location}</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: -3, lineHeight: 1 }}>{profile.title}</div>
          <div style={{ fontSize: 40, color: "#c6f24e", marginTop: 18 }}>Mobile, web and payment systems</div>
        </div>
        <div style={{ display: "flex", gap: 56 }}>
          {stats.slice(0, 3).map((s) => (
            <div key={s.label} style={{ display: "flex", flexDirection: "column", maxWidth: 300 }}>
              <div style={{ fontSize: 48, fontWeight: 700 }}>{s.value}</div>
              <div style={{ fontSize: 20, color: "#b3b4ab" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
