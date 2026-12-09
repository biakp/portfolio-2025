import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const shareImageSize = { width: 1200, height: 630 };
export const shareImageContentType = "image/png";
export const shareImageAlt = "Bea Knabben — Front-End & Shopify Developer";

export async function renderShareImage() {
  const fontsDir = join(process.cwd(), "src/fonts");
  const [display, mono, hud] = await Promise.all([
    readFile(join(fontsDir, "ChakraPetch-SemiBold.ttf")),
    readFile(join(fontsDir, "SpaceMono-Regular.ttf")),
    readFile(join(fontsDir, "Silkscreen-Regular.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          backgroundColor: "#0A0A0F",
          color: "#F1EDF7",
        }}
      >
        <div
          style={{
            height: 10,
            width: "100%",
            display: "flex",
            backgroundImage: "linear-gradient(90deg, #C48ED8, #E879B9, #8796C4)",
          }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            flexGrow: 1,
            padding: "48px 64px 52px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            <div
              style={{
                width: 88,
                height: 88,
                border: "2px solid #C48ED8",
                color: "#E879B9",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "Silkscreen",
                fontSize: 22,
              }}
            >
              BK
            </div>
            <div style={{ display: "flex", flexDirection: "column", marginLeft: 28 }}>
              <div style={{ display: "flex", fontFamily: "Silkscreen", fontSize: 18, color: "#E879B9" }}>
                DATA CARD // PORTFOLIO
              </div>
              <div
                style={{
                  display: "flex",
                  fontFamily: "Space Mono",
                  fontSize: 18,
                  color: "#8796C4",
                  marginTop: 12,
                  letterSpacing: 2,
                }}
              >
                FRONT-END & SHOPIFY
              </div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                fontFamily: "Chakra Petch",
                fontSize: 108,
                fontWeight: 600,
                lineHeight: 0.92,
                letterSpacing: -2,
                color: "#F1EDF7",
              }}
            >
              Bea Knabben
            </div>
            <div
              style={{
                display: "flex",
                fontFamily: "Chakra Petch",
                fontSize: 40,
                fontWeight: 600,
                color: "#E879B9",
                marginTop: 20,
              }}
            >
              Online Store 2.0 Specialist
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontFamily: "Space Mono",
              fontSize: 20,
              color: "#8796C4",
              letterSpacing: 2,
            }}
          >
            <div style={{ display: "flex" }}>REMOTE / LIQUID / UTC-3</div>
            <div style={{ display: "flex", color: "#C48ED8" }}>OS 2.0</div>
          </div>
        </div>
      </div>
    ),
    {
      ...shareImageSize,
      fonts: [
        { name: "Chakra Petch", data: display, weight: 600, style: "normal" },
        { name: "Space Mono", data: mono, weight: 400, style: "normal" },
        { name: "Silkscreen", data: hud, weight: 400, style: "normal" },
      ],
    },
  );
}
