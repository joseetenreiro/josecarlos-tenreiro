import { ImageResponse } from "next/og";
import { hasLocale } from "@/i18n/config";
import { en } from "@/i18n/en";
import { es } from "@/i18n/es";

// Imagen que aparece al compartir la web (LinkedIn, WhatsApp, X…).
// Las páginas de proyecto la sustituyen por la portada de su vídeo.
export const alt = "José Carlos Tenreiro";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Onda modulada, la misma idea que el osciloscopio de la portada.
function wave(width: number, mid: number, amp: number, freq: number) {
  const points: string[] = [];
  for (let x = 0; x <= width; x += 6) {
    const env = 0.55 + 0.45 * Math.sin(x * 0.004);
    points.push(`${x},${(mid + Math.sin(x * 0.03 * freq) * amp * env).toFixed(1)}`);
  }
  return `M${points.join(" L")}`;
}

export default async function OpengraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const t = hasLocale(lang) && lang === "es" ? es : en;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#0b0d10",
          backgroundImage: "linear-gradient(#1a2028 1px, transparent 1px), linear-gradient(90deg, #1a2028 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          color: "#e7eaee",
          position: "relative",
        }}
      >
        <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: "absolute", top: 0, left: 0 }}>
          <path d={wave(1200, 470, 60, 0.9)} fill="none" stroke="#6ef2c0" strokeWidth="4" />
          <path d={wave(1200, 520, 34, 1.7)} fill="none" stroke="#6ef2c0" strokeOpacity="0.35" strokeWidth="3" />
        </svg>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28, color: "#8d97a5" }}>
          <div style={{ width: 16, height: 16, borderRadius: 8, background: "#6ef2c0" }} />
          {t.home.eyebrow.toUpperCase()}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -2, lineHeight: 1 }}>José Carlos Tenreiro</div>
          <div style={{ display: "flex", fontSize: 56, fontWeight: 700, color: "#6ef2c0", letterSpacing: -1 }}>
            {`${t.home.titleLine1} ${t.home.titleLine2}`}
          </div>
        </div>
        <div style={{ display: "flex", height: 120 }} />
      </div>
    ),
    size,
  );
}
