import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${site.brandFull} — Estudio de uñas en Palermo, CABA`;

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background:
            "radial-gradient(1100px 520px at 85% -10%, rgba(255,79,154,0.38), transparent 60%), radial-gradient(900px 500px at 5% 110%, rgba(184,154,255,0.28), transparent 60%), linear-gradient(135deg, #1a0a15 0%, #140711 100%)",
          color: "#fdeaf4",
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 78,
              height: 78,
              borderRadius: 999,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "linear-gradient(135deg, #ff86bb, #e23a82)",
            }}
          >
            <svg width="44" height="44" viewBox="0 0 24 24" fill="#23091a">
              <path d="M12 2.4c3 0 4.9 4.4 4.9 9.6S15 21.2 12 21.6C9 21.2 7.1 17.2 7.1 12 7.1 6.8 9 2.4 12 2.4z" />
            </svg>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 40, fontWeight: 700 }}>{site.name}</span>
            <span style={{ fontSize: 17, color: "#ff86bb", letterSpacing: 6 }}>
              ESTUDIO DE UÑAS
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              background: "rgba(255,79,154,0.2)",
              border: "1px solid rgba(255,79,154,0.55)",
              color: "#ff86bb",
              padding: "8px 18px",
              borderRadius: 999,
              fontSize: 22,
              fontWeight: 600,
              alignSelf: "flex-start",
              fontFamily: "sans-serif",
            }}
          >
            <span style={{ width: 12, height: 12, borderRadius: 999, background: "#ff4f9a", display: "flex" }} />
            PALERMO, CABA · RESERVÁ POR WHATSAPP
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "0 18px",
              fontSize: 76,
              fontWeight: 700,
              lineHeight: 1.05,
              maxWidth: 1000,
            }}
          >
            <span>Uñas de revista,</span>
            <span style={{ color: "#ff4f9a" }}>cada día</span>
          </div>
          <div style={{ display: "flex", fontSize: 29, color: "#d8b1c9", maxWidth: 980, fontFamily: "sans-serif" }}>
            Semipermanente · Esculpidas · Kapping · Manicura rusa · Nail art · Gift cards
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: "sans-serif" }}>
          <span style={{ fontSize: 30, fontWeight: 700, color: "#ff86bb" }}>
            {site.phoneDisplay}
          </span>
          <span style={{ display: "flex", fontSize: 22, color: "#d8b1c9" }}>
            Materiales premium · Esterilización real
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
