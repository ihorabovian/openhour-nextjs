import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

const AppleIcon = () =>
  new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#000" }}>
        <svg width="116" height="116" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round">
          <path d="M19.8 7.5A9 9 0 1 1 12 3" />
          <path d="M12 7.5V12l3.2 2" />
          <circle cx="19.8" cy="7.5" r="1.6" fill="#F5B23D" stroke="none" />
        </svg>
      </div>
    ),
    size,
  );

export default AppleIcon;
