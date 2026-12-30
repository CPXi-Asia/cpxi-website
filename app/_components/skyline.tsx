import type { Skyline as Drawing } from "../_lib/skyline";

// Draws one skyline. Decorative: hidden from screen readers.
// Like the hero's squares, the lights that blink come in four timings, each
// one a drawing stacked over the still picture, so four layers animate.
export function Skyline({ drawing, className }: { drawing: Drawing; className: string }) {
  const box = `0 0 ${drawing.width} ${drawing.height}`;
  // One path per colour and timing: far smaller than one element per light.
  const lights = (blink: number) =>
    ([1, 2, 3, 4] as const).map((tone) => {
      const d = drawing.lights
        .filter((l) => l.blink === blink && l.tone === tone)
        .map((l) => `M${l.x} ${l.y}h${l.size}v${l.size}h-${l.size}z`)
        .join("");
      return d ? <path key={tone} className={`q${tone}`} d={d} /> : null;
    });
  return (
    <div className={className} aria-hidden="true" style={{ aspectRatio: `${drawing.width} / ${drawing.height}` }}>
      <svg viewBox={box} focusable="false">
        <path className="sil" d={drawing.shape} />
        <g className="fine">
          {drawing.rings.map((r, i) => (
            <circle key={i} cx={r.cx} cy={r.cy} r={r.r} strokeWidth={r.w} />
          ))}
          <path d={drawing.spokes} strokeWidth={drawing.spoke} />
        </g>
        <path className="rib" d={drawing.ribs} strokeWidth={drawing.rib} />
        {lights(0)}
      </svg>
      {[1, 2, 3, 4].map((blink) => (
        <svg key={blink} className={`b${blink}`} viewBox={box} focusable="false">
          {lights(blink)}
        </svg>
      ))}
    </div>
  );
}
