import { ImageResponse } from "next/og";
import { site } from "@/data/portfolio";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#070708",
          color: "#F4F4F5",
          fontSize: 76,
          fontWeight: 700,
          letterSpacing: "-0.04em",
        }}
      >
        {site.monogram}
      </div>
    ),
    size,
  );
}
