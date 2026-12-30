"use client";

import { useEffect, useRef, useState } from "react";
import { PHONE, isolate, trapTab } from "../_lib/overlay";

// Holds the contact form. On a wide screen it is a plain block in the page.
// On a phone it stays out of the page and opens over it, from the bottom,
// whenever a "Get in touch" link is used. Until this script runs the form
// shows in the page on every screen, so the page never depends on it.
export function ContactSheet({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const sheetRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    const phone = window.matchMedia(PHONE);
    root.dataset.sheet = "1";

    const onClick = (event: MouseEvent) => {
      if (!phone.matches || event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const target = event.target instanceof Element ? event.target : null;
      const link = target?.closest<HTMLAnchorElement>('a[href$="#contact"]');
      if (!link || link.pathname !== window.location.pathname) return;
      event.preventDefault();
      triggerRef.current = link;
      setOpen(true);
    };
    const onWidth = () => {
      if (!phone.matches) setOpen(false);
    };

    // A direct link to the contact section opens the form, on arrival and
    // when the address changes to it later.
    const onHash = () => {
      if (phone.matches && window.location.hash === "#contact") setOpen(true);
    };

    document.addEventListener("click", onClick);
    phone.addEventListener("change", onWidth);
    window.addEventListener("hashchange", onHash);
    const frame = requestAnimationFrame(onHash);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", onHash);
      document.removeEventListener("click", onClick);
      phone.removeEventListener("change", onWidth);
      delete root.dataset.sheet;
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const sheet = sheetRef.current;
    if (!sheet) return;

    const restore = isolate(sheet);
    const root = document.documentElement;
    const overflow = root.style.overflow;
    root.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
      } else {
        trapTab(event, sheet);
      }
    };
    document.addEventListener("keydown", onKey);

    // Keep the sheet inside the part of the screen the keyboard leaves free.
    const view = window.visualViewport;
    const fit = () => {
      if (!view) return;
      sheet.style.setProperty("--vvh", `${view.height}px`);
      sheet.style.setProperty("--vvt", `${view.offsetTop}px`);
    };
    fit();
    view?.addEventListener("resize", fit);
    view?.addEventListener("scroll", fit);

    return () => {
      restore();
      root.style.overflow = overflow;
      document.removeEventListener("keydown", onKey);
      view?.removeEventListener("resize", fit);
      view?.removeEventListener("scroll", fit);
      sheet.style.removeProperty("--vvh");
      sheet.style.removeProperty("--vvt");

      // Focus goes back to what opened the sheet, or to the nearest thing
      // still on screen. It must be on screen: focus on something further
      // down would scroll the page there (opened from the menu at the top,
      // the page used to land on the contact block when the form closed).
      const candidates = [
        triggerRef.current,
        document.querySelector<HTMLElement>(".sheet-open"),
        document.getElementById("menu-button"),
      ];
      triggerRef.current = null;
      const onScreen = (el: HTMLElement | null) => {
        if (!el || !el.isConnected) return false;
        const box = el.getBoundingClientRect();
        return box.width > 0 && box.bottom > 0 && box.top < window.innerHeight;
      };
      candidates.find(onScreen)?.focus();
    };
  }, [open]);

  return (
    <div
      ref={sheetRef}
      className={`sheet${open ? " open" : ""}`}
      role={open ? "dialog" : undefined}
      aria-modal={open ? true : undefined}
      aria-labelledby={open ? "sheet-title" : undefined}
      onClick={(event) => {
        if (open && event.target === event.currentTarget) setOpen(false);
      }}
    >
      <div className="sheet-panel">
        <div className="sheet-head">
          <h2 id="sheet-title">Get in touch.</h2>
          <button ref={closeRef} type="button" className="xbtn" aria-label="Close" onClick={() => setOpen(false)} />
        </div>
        <div className="sheet-body">{children}</div>
      </div>
    </div>
  );
}
