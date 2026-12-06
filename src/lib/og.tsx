import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

/** The preview card WhatsApp, Facebook and others show when a page link is shared. */
export const OG_SIZE = { width: 1200, height: 630 };
export const OG_ALT = "ASFRA SERVICES LLC · We connect. You grow.";

const fontDir = join(process.cwd(), "node_modules/@fontsource");

export async function ogImage({ kicker = "ASFRA SERVICES LLC", title, sub }: { kicker?: string; title: string; sub: string }) {
  const [display, displayMedium, body, logo] = await Promise.all([
    readFile(join(fontDir, "space-grotesk/files/space-grotesk-latin-700-normal.woff")),
    readFile(join(fontDir, "space-grotesk/files/space-grotesk-latin-500-normal.woff")),
    readFile(join(fontDir, "inter/files/inter-latin-500-normal.woff")),
    // Original ASFRA logo, only scaled down (see public/brand/).
    readFile(join(process.cwd(), "public/brand/asfra-logo-512.png")),
  ]);
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;
  // Long titles step down so they stay within three lines.
  const titleSize = title.length > 44 ? 52 : title.length > 30 ? 60 : 72;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          padding: "0 80px",
          gap: 64,
          backgroundColor: "#0e1a3d",
          backgroundImage:
            "radial-gradient(circle at 85% 0%, #0a2f87 0%, rgba(14,26,61,0) 60%), radial-gradient(circle at 0% 100%, rgba(0,93,255,0.35) 0%, rgba(14,26,61,0) 55%)",
          color: "#fff",
          fontFamily: "Inter",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={300} height={300} alt="" />
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div
            style={{
              fontFamily: "Space Grotesk Medium",
              fontSize: 22,
              letterSpacing: 4,
              color: "#4d8dff",
              textTransform: "uppercase",
            }}
          >
            {kicker}
          </div>
          <div
            style={{
              fontFamily: "Space Grotesk",
              fontSize: titleSize,
              lineHeight: 1.02,
              letterSpacing: -2,
              marginTop: 20,
            }}
          >
            {title}
          </div>
          <div style={{ fontSize: 26, color: "rgba(255,255,255,0.75)", marginTop: 28 }}>{sub}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 44 }}>
            <div style={{ width: 48, height: 3, backgroundColor: "#005dff" }} />
            <div style={{ fontFamily: "Space Grotesk Medium", fontSize: 26, color: "#4d8dff" }}>We connect. You grow.</div>
            <div style={{ fontSize: 24, color: "rgba(255,255,255,0.6)", marginLeft: 18 }}>asfraservices.com</div>
          </div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Space Grotesk", data: display, style: "normal", weight: 700 },
        { name: "Space Grotesk Medium", data: displayMedium, style: "normal", weight: 500 },
        { name: "Inter", data: body, style: "normal", weight: 500 },
      ],
    },
  );
}
