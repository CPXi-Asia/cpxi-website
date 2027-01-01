"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { PHONE, isolate, trapTab, watchPointer } from "../_lib/overlay";
import { CONTACT_EMAIL } from "../_lib/site";
import { Logo } from "./logo";

const LINKS = [
  { label: "Services", hash: "#services" },
  { label: "Clients", hash: "#clients" },
  { label: "Partners", hash: "#partners" },
] as const;

// The top bar (one navy band, the hero's own colour) and the menu that fills
// the screen on a phone. The menu repeats the bar at the same size, so
// nothing jumps when it opens or closes.
// `base` is "" on the home page and "/" on any other page, so the links
// always lead to the home page sections.
// Without this script the menu still opens: the button is a link to #menu
// and globals.css shows the menu while that is the address.
export function SiteNav({ base = "" }: { base?: string }) {
  const [open, setOpen] = useState(false);
  // The button in the bar is a quiet outline while the hero's own lime button
  // is on screen, and turns lime once that one has scrolled away. A page with
  // no hero button (base is set) shows it lime from the start.
  const [lime, setLime] = useState(base !== "");
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const closeRef = useRef<HTMLAnchorElement>(null);
  const returnFocus = useRef(true);

  useEffect(() => {
    const root = document.documentElement;
    const phone = window.matchMedia(PHONE);
    root.dataset.nav = "1";
    const unwatch = watchPointer();
    const onWidth = () => {
      if (!phone.matches) setOpen(false);
    };
    phone.addEventListener("change", onWidth);

    const hero = document.getElementById("hero-cta");
    const watch =
      hero && "IntersectionObserver" in window
        ? new IntersectionObserver(([entry]) => setLime(!entry.isIntersecting), { rootMargin: "-72px 0px 0px 0px" })
        : null;
    if (hero) watch?.observe(hero);

    let frame = 0;
    if (window.location.hash === "#menu") {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
      if (phone.matches) frame = requestAnimationFrame(() => setOpen(true));
    }
    return () => {
      cancelAnimationFrame(frame);
      watch?.disconnect();
      phone.removeEventListener("change", onWidth);
      unwatch();
      delete root.dataset.nav;
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const menu = menuRef.current;
    if (!menu) return;

    const button = buttonRef.current;
    const restore = isolate(menu);
    const root = document.documentElement;
    const overflow = root.style.overflow;
    root.style.overflow = "hidden";
    returnFocus.current = true;
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
      } else {
        trapTab(event, menu);
      }
    };
    document.addEventListener("keydown", onKey);

    return () => {
      restore();
      root.style.overflow = overflow;
      document.removeEventListener("keydown", onKey);
      if (returnFocus.current) button?.focus();
    };
  }, [open]);

  // A link acting as a button also answers to the space bar.
  const onSpace = (action: () => void) => (event: React.KeyboardEvent) => {
    if (event.key === " ") {
      event.preventDefault();
      action();
    }
  };
  const follow = () => {
    returnFocus.current = false;
    setOpen(false);
  };

  return (
    <>
      <header className="nav">
        <div className="in">
          {/* No early fetch of the home page: on another page it would also pull
              the home page's 34 logos (375 kB) for a visit that may never go
              there. */}
          <Link href="/" prefetch={false} className="nav-home" aria-label="CPXi Asia home">
            <Logo className="nav-logo" />
          </Link>
          <span className="sp" />
          <nav aria-label="Sections" className="links">
            {LINKS.map((l) => (
              <a key={l.hash} href={`${base}${l.hash}`}>
                {l.label}
              </a>
            ))}
          </nav>
          <a href={`${base}#contact`} className={`nb${lime ? " lime" : ""}`}>
            Get in touch
          </a>
          <a
            ref={buttonRef}
            id="menu-button"
            href="#menu"
            className="mb"
            role="button"
            aria-label="Menu"
            aria-haspopup="dialog"
            aria-expanded={open}
            onClick={(event) => {
              event.preventDefault();
              setOpen(true);
            }}
            onKeyDown={onSpace(() => setOpen(true))}
          >
            <i aria-hidden="true" />
          </a>
        </div>
      </header>

      <div
        ref={menuRef}
        id="menu"
        className={`menu k-navy${open ? " open" : ""}`}
        role={open ? "dialog" : undefined}
        aria-modal={open ? true : undefined}
        aria-label="Menu"
      >
        <div className="mhead">
          <span className="nav-home">
            <Logo className="nav-logo" />
          </span>
          <a
            ref={closeRef}
            href="#"
            className="xbtn"
            role="button"
            aria-label="Close"
            onClick={(event) => {
              event.preventDefault();
              setOpen(false);
            }}
            onKeyDown={onSpace(() => setOpen(false))}
          />
        </div>
        <nav aria-label="Sections" className="big">
          {LINKS.map((l) => (
            <a key={l.hash} href={`${base}${l.hash}`} onClick={follow}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="mfoot">
          <a href={`${base}#contact`} className="btn pri" onClick={follow}>
            Get in touch
          </a>
          <a href={`mailto:${CONTACT_EMAIL}`} className="mmail">
            {CONTACT_EMAIL}
          </a>
        </div>
      </div>
    </>
  );
}
