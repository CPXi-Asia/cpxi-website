import type { Kind, Skyline as Drawing } from "../_lib/skyline";

// Draws one skyline. Decorative: hidden from screen readers. Colours come from
// the --sky-* variables in the stylesheet. The moving part of the Merlion's
// water is a drawing of its own under the city, so nothing else is redrawn.
export function Skyline({ drawing, className }: { drawing: Drawing; className: string }) {
  const box = `0 0 ${drawing.width} ${drawing.height}`;
  const layer = (name: string, keep: (k: Kind) => boolean) => (
    <svg className={name} viewBox={box} focusable="false">
      {drawing.marks
        .filter((m) => keep(m.k))
        .map((m, i) => (
          <path key={i} className={`s-${m.k}`} d={m.d} strokeWidth={m.w} />
        ))}
    </svg>
  );
  return (
    <div className={className} aria-hidden="true" style={{ aspectRatio: `${drawing.width} / ${drawing.height}` }}>
      {layer("s-jet", (k) => k === "flow")}
      {layer("s-city", (k) => k !== "flow")}
    </div>
  );
}
