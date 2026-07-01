import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

// Social-share card — a static recreation of the hero at OG size.
export const alt =
  "Praise Fadero — Full-Stack Developer & Quantity Surveyor";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function loadGoogleFont(family: string, weight: number) {
  const url = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(
    family
  )}:wght@${weight}`;
  const css = await (
    await fetch(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      },
    })
  ).text();
  const src = css.match(/src: url\((https:[^)]+)\)/);
  if (!src) throw new Error(`font ${family} not found`);
  return (await fetch(src[1])).arrayBuffer();
}

export default async function Image() {
  const headshot = readFileSync(
    join(process.cwd(), "public", "headshot.jpg")
  );
  const headshotSrc = `data:image/jpeg;base64,${headshot.toString("base64")}`;

  let fonts:
    | { name: string; data: ArrayBuffer; weight: 400 | 500 | 700; style: "normal" }[]
    | undefined;
  try {
    const [display, body, mono] = await Promise.all([
      loadGoogleFont("Rajdhani", 700),
      loadGoogleFont("Inter", 400),
      loadGoogleFont("JetBrains Mono", 500),
    ]);
    fonts = [
      { name: "Rajdhani", data: display, weight: 700, style: "normal" },
      { name: "Inter", data: body, weight: 400, style: "normal" },
      { name: "JetBrains Mono", data: mono, weight: 500, style: "normal" },
    ];
  } catch {
    fonts = undefined;
  }

  const ffDisplay = fonts ? "Rajdhani" : undefined;
  const ffBody = fonts ? "Inter" : undefined;
  const ffMono = fonts ? "JetBrains Mono" : undefined;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: "#060a10",
          position: "relative",
          fontFamily: ffBody,
        }}
      >
        {/* radial glow */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            backgroundImage:
              "radial-gradient(circle at 50% 0%, rgba(79,216,232,0.15), transparent 55%)",
          }}
        />
        {/* grid */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            backgroundImage:
              "linear-gradient(rgba(28,46,58,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(28,46,58,0.35) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        {/* content */}
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            height: "100%",
            padding: "0 72px",
          }}
        >
          {/* left */}
          <div style={{ display: "flex", flexDirection: "column", maxWidth: 660 }}>
            <div
              style={{
                display: "flex",
                fontFamily: ffMono,
                fontSize: 20,
                letterSpacing: 3,
                color: "#5f7d8c",
              }}
            >
              <span style={{ color: "#4fd8e8" }}>OPERATOR // PF-2026</span>
              <span style={{ marginLeft: 16 }}>· STATUS: AVAILABLE</span>
            </div>

            <div
              style={{
                display: "flex",
                fontFamily: ffDisplay,
                fontWeight: 700,
                fontSize: 108,
                color: "#dcecf2",
                marginTop: 18,
              }}
            >
              {profile.name}
            </div>

            <div
              style={{
                display: "flex",
                fontFamily: ffDisplay,
                fontWeight: 700,
                fontSize: 46,
                color: "#4fd8e8",
                marginTop: 8,
              }}
            >
              {`// ${profile.roles[0]}`}
            </div>

            <div
              style={{
                display: "flex",
                fontSize: 24,
                color: "#5f7d8c",
                marginTop: 26,
              }}
            >
              A Quantity Surveyor turned full-stack developer — building
              PropTech, GovTech & financial-modeling systems.
            </div>
          </div>

          {/* ID badge */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              border: "1px solid #1c2e3a",
              backgroundColor: "#0b131b",
              padding: 14,
              width: 288,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontFamily: ffMono,
                fontSize: 12,
                letterSpacing: 2,
                color: "#5f7d8c",
                marginBottom: 12,
              }}
            >
              <span style={{ color: "#4fd8e8" }}>CLEARANCE</span>
              <span>PF-2026</span>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={headshotSrc}
              width={258}
              height={322}
              style={{ objectFit: "cover", border: "1px solid #1c2e3a" }}
              alt=""
            />
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                marginTop: 12,
              }}
            >
              <div
                style={{
                  display: "flex",
                  fontFamily: ffDisplay,
                  fontWeight: 700,
                  fontSize: 24,
                  color: "#dcecf2",
                }}
              >
                {profile.name}
              </div>
              <div
                style={{
                  display: "flex",
                  fontFamily: ffMono,
                  fontSize: 11,
                  letterSpacing: 2,
                  color: "#5f7d8c",
                  marginTop: 4,
                }}
              >
                FULL-STACK DEVELOPER
              </div>
            </div>
          </div>
        </div>

        {/* bottom accent */}
        <div
          style={{
            position: "absolute",
            left: 0,
            bottom: 0,
            display: "flex",
            width: "100%",
            height: 4,
            backgroundColor: "#4fd8e8",
          }}
        />
      </div>
    ),
    { ...size, fonts }
  );
}
