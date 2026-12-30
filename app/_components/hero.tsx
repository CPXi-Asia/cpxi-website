import type { CSSProperties } from "react";
import { BAND, FIELD } from "../_lib/squares";
import { FOUNDING_YEAR, TAGLINE } from "../_lib/site";
import { Squares } from "./squares";

// Each word is its own box so the headline can arrive word by word. The
// reduced motion setting turns that off in globals.css.
const WORDS = `${TAGLINE}.`.split(" ");

export function Hero() {
  return (
    <section className="bd k-navy hero" data-motion="">
      <Squares field={FIELD} className="motif" />
      <Squares field={BAND} className="motif-edge" />
      <div className="in">
        <h1>
          {WORDS.map((word, i) => (
            <span key={i}>
              <span className="w" style={{ "--i": i } as CSSProperties}>
                {word}
              </span>
              {i < WORDS.length - 1 ? " " : null}
            </span>
          ))}
        </h1>

        <p className="sub">
          We are an independent Singapore-headquartered agency, with offices
          in Indonesia and Malaysia, operating across the region since{" "}
          {FOUNDING_YEAR}.
        </p>

        <div className="btns">
          <a href="#contact" id="hero-cta" className="btn pri">
            Get in touch
          </a>
        </div>
      </div>
    </section>
  );
}
