"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { PHONE, isolate, trapTab } from "../_lib/overlay";
import { CONTACT_EMAIL } from "../_lib/site";
import { Logo } from "./logo";

const LINKS = [
  { label: "Services", hash: "#services" },
  { label: "Clients", hash: "#clients" },
  { label: "Partners", hash: "#partners" },
] as const;

// The top bar, and the menu that fills the screen on a phone.
// `base` is "" on the home page and "/" on any other page, so the links
// always lead to the home page sections.
// Without this script the menu still opens: the button is a link to #menu
// and globals.css shows the menu while that is the address.
export function SiteNav({ base = "" }: { base?: string }) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const closeRef = useRef<HTMLAnchorElement>(null);
  const returnFocus = useRef(true);

  useEffect(() => {
    const root = document.documentElement;
    const phone = window.matchMedia(PHONE);
    root.dataset.nav = "1";
    const onWidth = () => {
      if (!phone.matches) setOpen(false);
    };
    phone.addEventListener("change", onWidth);

    let frame = 0;
    if (window.location.hash === "#menu") {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
      if (phone.matches) frame = requestAnimationFrame(() => setOpen(true));
    }
    return () => {
      cancelAnimationFrame(frame);
      phone.removeEventListener("change", onWidth);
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
          <Link href="/" className="logo-blk" aria-label="CPXi Asia home">
            <Logo className="nav-logo" />
          </Link>
          <nav aria-label="Sections" className="links">
            {LINKS.map((l) => (
              <a key={l.hash} href={`${base}${l.hash}`}>
                {l.label}
              </a>
            ))}
          </nav>
          <span className="sp" />
          <a href={`${base}#contact`} className="nb">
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
          <span className="logo-blk">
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
