import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const dynamic = "force-static";

const width = 1200;
const height = 630;
const tape = "#ffcd1c";
const stud = "#cb2519";

/** 48 inches across, so the red stud marks fall at 16, 32 and the right-hand edge. */
const inch = width / 48;
const marks = Array.from({ length: 47 }, (_, i) => i + 1);

/** Social share image, exported as a real /og.png file for static hosting: a cut of tape with the promise on it. */
export async function GET() {
  const font = (file: string) => readFile(path.join(process.cwd(), "assets/fonts", file));
  const [text, tall] = await Promise.all([font("special-gothic-600.ttf"), font("special-gothic-condensed-one.ttf")]);

  return new ImageResponse(
    <div
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        padding: "46px 60px",
        background: tape,
        color: "#000",
        fontFamily: "Tall",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", fontSize: 58, lineHeight: 1 }}>{site.name}</div>
        <div style={{ display: "flex", fontFamily: "Text", fontSize: 30 }}>{site.domain}</div>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          marginTop: 24,
          fontSize: 152,
          lineHeight: 0.86,
          letterSpacing: -2,
        }}
      >
        <div style={{ display: "flex" }}>Websites that</div>
        <div style={{ display: "flex" }}>elevate your</div>
        <div style={{ display: "flex" }}>business.</div>
      </div>

      {marks.map((n) => (
        <div
          key={n}
          style={{
            position: "absolute",
            bottom: 0,
            left: n * inch - 1.5,
            width: 3,
            height: n % 4 === 0 ? 76 : 34,
            background: "#000",
          }}
        />
      ))}
      {marks
        .filter((n) => n % 4 === 0)
        .map((n) => (
          <div
            key={n}
            style={{
              position: "absolute",
              bottom: 38,
              left: n * inch - 82,
              display: "flex",
              justifyContent: "flex-end",
              width: 80,
              fontSize: 42,
              lineHeight: 1,
            }}
          >
            <div
              style={
                n % 16 === 0
                  ? { display: "flex", padding: "0 8px", background: stud, color: "#fff" }
                  : { display: "flex", paddingRight: 8 }
              }
            >
              {String(n)}
            </div>
          </div>
        ))}
    </div>,
    {
      width,
      height,
      fonts: [
        { name: "Tall", data: tall, weight: 400 },
        { name: "Text", data: text, weight: 600 },
      ],
    },
  );
}
