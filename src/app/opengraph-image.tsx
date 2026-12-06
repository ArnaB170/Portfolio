import { ImageResponse } from "next/og";
import { OgCard } from "@/lib/og";

export const alt = "Arnab Sen — Full-Stack Developer & AI Systems Builder";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(<OgCard />, size);
}
