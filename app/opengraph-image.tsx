import { ImageResponse } from "next/og";
import { Logo } from "./_components/logo";
import { SITE_NAME, TAGLINE } from "./_lib/site";
import { FIELD } from "./_lib/squares";

export const alt = `${SITE_NAME} — ${TAGLINE}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Mirrors the hero of the home page: navy ground, the headline in light cyan
// on the left, the field of squares rising on the right, the logo in its
// light block. The headline is set large so it still reads at the size of a
// chat preview.
const TONES = { 1: "#00b2e6", 2: "#a6ecff", 3: "#ff8db5", 4: "#c6ff3d" } as const;

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 72px 150px",
          background: "#0a1b45",
          color: "#eaf4ff",
          position: "relative",
        }}
      >
        <svg
          width={FIELD.width}
          height={FIELD.height}
          viewBox={`0 0 ${FIELD.width} ${FIELD.height}`}
          style={{ position: "absolute", right: 0, bottom: 0 }}
        >
          {FIELD.squares.map((s, i) => (
            <rect key={i} x={s.x} y={s.y} width={s.size} height={s.size} fill={TONES[s.tone]} />
          ))}
        </svg>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              background: "#eef1ec",
              color: "#0b0b0d",
              padding: "16px 22px",
              borderRadius: 3,
            }}
          >
            <Logo width={227} height={60} />
          </div>
          <div style={{ display: "flex", fontSize: 24, color: "#a9bee0" }}>Singapore · Indonesia · Malaysia</div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 82,
            lineHeight: 1,
            letterSpacing: -3,
            color: "#a6ecff",
          }}
        >
          <span>Performance marketing</span>
          <span>and technology for</span>
          <span>brands across Asia.</span>
        </div>
      </div>
    ),
    size,
  );
}
