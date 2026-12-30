import type { Square } from "../_lib/squares";

// Draws one field of squares. Decorative: hidden from screen readers.
// The squares that blink come in four timings. Each timing is one drawing
// stacked over the still squares, so the browser animates four layers, not
// one per square.
export function Squares({
  field,
  className,
}: {
  field: { width: number; height: number; squares: Square[] };
  className: string;
}) {
  const layer = (blink: Square["blink"]) => (
    <svg
      key={blink}
      className={blink ? `b${blink}` : undefined}
      viewBox={`0 0 ${field.width} ${field.height}`}
      width={field.width}
      height={field.height}
      focusable="false"
    >
      {field.squares.map((s, i) =>
        s.blink === blink ? (
          <rect key={i} className={`q${s.tone}`} x={s.x} y={s.y} width={s.size} height={s.size} />
        ) : null,
      )}
    </svg>
  );
  return (
    <div className={className} aria-hidden="true" style={{ width: field.width, height: field.height }}>
      {([0, 1, 2, 3, 4] as const).map(layer)}
    </div>
  );
}
