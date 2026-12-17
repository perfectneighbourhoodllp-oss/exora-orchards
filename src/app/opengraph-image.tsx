import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Exora Orchards: managed pomegranate farmland at Penukonda, near Bengaluru";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  const photo = await readFile(join(process.cwd(), "public/images/aerial-1.jpg"));
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", fontFamily: "serif" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt="" width={1200} height={630} style={{ position: "absolute", inset: 0, objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(100deg, rgba(16,34,24,.96) 0%, rgba(21,42,31,.85) 50%, rgba(21,42,31,.25) 100%)" }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, position: "relative", width: "100%" }}>
          <div style={{ display: "flex", fontSize: 30, letterSpacing: 6, color: "#C9D6B8" }}>EXORA ORCHARDS</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 72, color: "#fff", lineHeight: 1.05 }}>Own it. Grow it.</div>
            <div style={{ fontSize: 72, color: "#C9D6B8", fontStyle: "italic", lineHeight: 1.1 }}>Live it.</div>
            <div style={{ fontSize: 28, color: "rgba(255,255,255,.85)", marginTop: 28 }}>100 acres · Penukonda, NH-44 · Land in your name · 70:30 farm-profit share</div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
