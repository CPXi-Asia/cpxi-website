import type { Square } from "../_lib/squares";

// Draws one field of squares. Decorative: hidden from screen readers.
export function Squares({
  field,
  className,
}: {
  field: { width: number; height: number; squares: Square[] };
  className: string;
}) {
  return (
    <svg
      className={className}
      viewBox={`0 0 ${field.width} ${field.height}`}
      width={field.width}
      height={field.height}
      aria-hidden="true"
      focusable="false"
    >
      {field.squares.map((s, i) => (
        <rect
          key={i}
          className={`q${s.tone}${s.blink ? ` b${s.blink}` : ""}`}
          x={s.x}
          y={s.y}
          width={s.size}
          height={s.size}
        />
      ))}
    </svg>
  );
}
