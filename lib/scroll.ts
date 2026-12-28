// "smooth" passed to scrollTo() ignores the reduced-motion rule in globals.css,
// so every scripted scroll has to ask for it explicitly.
export function scrollBehavior(): ScrollBehavior {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "auto"
    : "smooth";
}

// Smooth-scroll to a section id, accounting for the fixed header.
export function smoothScrollTo(id: string, offset = 92) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = window.scrollY + el.getBoundingClientRect().top - offset;
  window.scrollTo({ top, behavior: scrollBehavior() });
}
