import type { CSSProperties } from "react";
import { pngRatio } from "../_lib/png-size";

// A logo file from /public, served as a white silhouette and turned dark on
// light grounds in globals.css. `--r` (width over height) lets the page size
// it before the file arrives.
export function LogoImg({
  src,
  alt,
  className,
  eager = false,
}: {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      className={className}
      decoding="async"
      loading={eager ? "eager" : "lazy"}
      style={{ "--r": pngRatio(src) } as CSSProperties}
    />
  );
}
