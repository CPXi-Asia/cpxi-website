import type { Mark, Skyline as Drawing } from "../_lib/skyline";
import { rng } from "../_lib/skyline";

// Draws marks as outlines. A form is filled with its ground and stroked
// behind that fill, so what stands in front hides what is behind, and forms
// that touch share one outline. Line weights are in screen pixels
// (globals.css), so the drawing keeps its strength at every size.
export function Outlines({ marks }: { marks: Mark[] }) {
  return marks.map((m, i) => {
    const form = m.k === "ink" || m.k === "front";
    const heavy = m.k === "line" && (m.w ?? 0) > 3;
    const name = form ? "o-form" : m.k === "hole" ? "o-hole" : m.k === "flow" ? "o-flow" : heavy || m.k === "water" ? "o-line" : m.k === "lit" ? "o-lit" : "o-thin";
    return <path key={i} className={name} d={m.d} />;
  });
}

// The footer: Singapore at night, standing on the water that reflects it.
// Decorative: hidden from screen readers. The reflection is the same drawing
// used a second time, upside down and flattened, under level ripples.
export function Skyline({ drawing, className }: { drawing: Drawing; className: string }) {
  const { width, height, floor, marks } = drawing;
  const depth = height - floor;
  const id = `city-${width}`;
  const squash = width > 600 ? 0.38 : 0.56;
  const R = rng(6);
  let ripples = "";
  let glints = "";
  for (let y = floor + 7; y < height - 4; y += width > 600 ? 7 : 6) {
    for (let x = -R() * 60; x < width; ) {
      const l = 18 + R() * (width > 600 ? 90 : 46);
      const line = `M${Math.round(x)} ${Math.round(y)}h${Math.round(l)}`;
      if (R() < 0.72) ripples += line;
      else if (R() < 0.42) glints += line;
      x += l + 6 + R() * 22;
    }
  }
  let stars = "";
  for (let i = 0; i < (width > 600 ? 34 : 14); i++) stars += `M${Math.round(R() * width)} ${Math.round(R() * floor * 0.5)}h.01`;
  return (
    <svg className={className} viewBox={`0 0 ${width} ${height}`} aria-hidden="true" focusable="false">
      <path className="o-star" d={stars} />
      <g id={id}>
        <Outlines marks={marks} />
      </g>
      <rect className="o-water" x="-2" y={floor} width={width + 4} height={depth + 2} />
      <use href={`#${id}`} className="o-mirror" transform={`matrix(1 0 0 ${-squash} 0 ${floor * (1 + squash)})`} />
      <path className="o-ripple" d={ripples} />
      <path className="o-glint" d={glints} />
      <path className="o-line" d={`M-4 ${floor}H${width + 4}`} />
    </svg>
  );
}
