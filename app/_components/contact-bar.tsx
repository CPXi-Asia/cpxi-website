"use client";

import { useEffect, useState } from "react";

// Phones only: one wide button pinned to the bottom of the screen. It comes
// in once the button in the hero has scrolled away and leaves when the
// contact block arrives, so it never sits over the form or the footer.
export function ContactBar() {
  const [on, setOn] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero-cta");
    const contact = document.getElementById("contact");
    if (!hero || !contact) return;

    let frame = 0;
    const check = () => {
      frame = 0;
      setOn(hero.getBoundingClientRect().bottom < 0 && contact.getBoundingClientRect().top > window.innerHeight);
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };

    queue();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);

  return (
    <div className={`bar${on ? " on" : ""}`}>
      <a href="#contact" className="btn pri">
        Get in touch
      </a>
    </div>
  );
}
