import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Openhour: your front desk, always open";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const OpenGraphImage = async () => {
  const photo = await readFile(join(process.cwd(), "src/assets/images/hero/studio.jpg"));
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#000" }}>
        <img src={photoSrc} alt="" width={1200} height={675} style={{ position: "absolute", top: 0, left: 0, objectFit: "cover" }} />
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            background: "linear-gradient(90deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.45) 55%, rgba(0,0,0,0.1) 100%)",
          }}
        />
        <div style={{ position: "relative", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, width: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, color: "#fff", fontSize: 40, letterSpacing: -1.5 }}>
            <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round">
              <path d="M19.8 7.5A9 9 0 1 1 12 3" />
              <path d="M12 7.5V12l3.2 2" />
              <circle cx="19.8" cy="7.5" r="1.6" fill="#F5B23D" stroke="none" />
            </svg>
            openhour
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 20, color: "#fff" }}>
            <div style={{ fontSize: 84, lineHeight: 1, letterSpacing: -4, maxWidth: 720 }}>Your front desk, always open</div>
            <div style={{ fontSize: 30, color: "rgba(255,255,255,0.75)" }}>Booking, payments and reminders for small businesses</div>
          </div>
        </div>
      </div>
    ),
    size,
  );
};

export default OpenGraphImage;
