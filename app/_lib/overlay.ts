// Helpers for the two things that open over the page on a phone: the menu and
// the contact form.

const counts = new WeakMap<Element, number>();

// Makes everything outside `el` unreachable (no focus, no clicks, hidden from
// screen readers) and returns the function that undoes it. Counted per
// element, so two overlays can hand over to each other in any order.
export function isolate(el: HTMLElement): () => void {
  const touched: Element[] = [];
  let node: HTMLElement | null = el;
  while (node && node !== document.body) {
    const parent: HTMLElement | null = node.parentElement;
    if (!parent) break;
    for (const sibling of Array.from(parent.children)) {
      if (sibling === node || sibling.tagName === "SCRIPT" || sibling.tagName === "NOSCRIPT") continue;
      counts.set(sibling, (counts.get(sibling) ?? 0) + 1);
      sibling.setAttribute("inert", "");
      touched.push(sibling);
    }
    node = parent;
  }
  return () => {
    for (const sibling of touched) {
      const left = (counts.get(sibling) ?? 1) - 1;
      counts.set(sibling, left);
      if (left <= 0) sibling.removeAttribute("inert");
    }
  };
}

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

// Keeps Tab inside `el`.
export function trapTab(event: KeyboardEvent, el: HTMLElement) {
  if (event.key !== "Tab") return;
  const items = Array.from(el.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((i) => i.getClientRects().length > 0);
  if (items.length === 0) return;
  const first = items[0];
  const last = items[items.length - 1];
  const active = document.activeElement;
  if (event.shiftKey && (active === first || !el.contains(active))) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && (active === last || !el.contains(active))) {
    event.preventDefault();
    first.focus();
  }
}

export const PHONE = "(max-width: 767px)";

// Marks the page while the last input was a touch or a click, and clears the
// mark at the next key press. Opening or closing the menu or the form moves
// focus by script; after a touch, Safari on iPhone drew the keyboard focus
// ring around the button that received it. globals.css uses the mark to keep
// that ring for keyboard use only. Returns the function that undoes it.
export function watchPointer(): () => void {
  const root = document.documentElement;
  const onPointer = () => {
    root.dataset.pointer = "1";
  };
  const onKey = () => {
    delete root.dataset.pointer;
  };
  document.addEventListener("pointerdown", onPointer, true);
  document.addEventListener("keydown", onKey, true);
  return () => {
    document.removeEventListener("pointerdown", onPointer, true);
    document.removeEventListener("keydown", onKey, true);
    delete root.dataset.pointer;
  };
}
