"use client";

import { useEffect } from "react";

// Pauses the moving parts of the page (squares, logo strip, sliding rows)
// while they are off screen. Each part carries `data-motion`; globals.css
// pauses what sits inside one marked `data-away`. With no script they run.
// It also marks the page (`data-ground` on the root) while the footer is in
// view: globals.css then gives the page the footer ground's navy, which
// Safari on iPhone shows past the end of the page, under its own bar.
export function MotionGate() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const root = document.documentElement;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) entry.target.removeAttribute("data-away");
        else entry.target.setAttribute("data-away", "");
        if (entry.target.tagName === "FOOTER") root.toggleAttribute("data-ground", entry.isIntersecting);
      }
    });
    const parts = document.querySelectorAll("[data-motion]");
    parts.forEach((part) => observer.observe(part));
    return () => {
      observer.disconnect();
      parts.forEach((part) => part.removeAttribute("data-away"));
      root.removeAttribute("data-ground");
    };
  }, []);
  return null;
}
