"use client";

import { useEffect } from "react";

// Pauses the moving parts of the page (squares, logo strip, sliding rows)
// while they are off screen. Each part carries `data-motion`; globals.css
// pauses what sits inside one marked `data-away`. With no script they run.
export function MotionGate() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) entry.target.removeAttribute("data-away");
        else entry.target.setAttribute("data-away", "");
      }
    });
    const parts = document.querySelectorAll("[data-motion]");
    parts.forEach((part) => observer.observe(part));
    return () => {
      observer.disconnect();
      parts.forEach((part) => part.removeAttribute("data-away"));
    };
  }, []);
  return null;
}
