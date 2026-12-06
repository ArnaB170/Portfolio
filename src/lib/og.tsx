import { hero, site } from "@/data/portfolio";

/** Shared markup for the generated Open Graph / Twitter images (rendered by next/og). */
export function OgCard() {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px",
        background: "#070708",
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)",
        backgroundSize: "64px 64px",
        color: "#F4F4F5",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 72,
            height: 72,
            borderRadius: 16,
            border: "2px solid rgba(255,255,255,0.22)",
            background: "#111114",
            fontSize: 30,
            fontWeight: 700,
            letterSpacing: "-0.02em",
          }}
        >
          {site.monogram}
        </div>
        <div style={{ display: "flex", fontSize: 22, color: "#71717A", letterSpacing: "0.2em" }}>
          PORTFOLIO
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", fontSize: 128, fontWeight: 700, letterSpacing: "-0.05em", lineHeight: 1 }}>
          {site.name}
        </div>
        <div style={{ display: "flex", marginTop: 24, fontSize: 44, color: "#A1A1AA", letterSpacing: "-0.02em" }}>
          {hero.tagline}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          paddingTop: 28,
          borderTop: "1px solid rgba(255,255,255,0.08)",
          fontSize: 24,
          color: "#A1A1AA",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <div style={{ display: "flex", width: 12, height: 12, borderRadius: 12, background: "#22C55E", marginRight: 14 }} />
          {site.status}
        </div>
        <div style={{ display: "flex", color: "#71717A" }}>{site.location}</div>
      </div>
    </div>
  );
}
