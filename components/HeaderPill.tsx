"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/language-context";
import { COPY, LINKS, SECTION_IDS } from "@/lib/data";
import { useActiveSection } from "@/lib/hooks";
import { scrollBehavior, smoothScrollTo } from "@/lib/scroll";

export default function HeaderPill() {
  const { language } = useLanguage();
  const links = LINKS[language];
  const active = useActiveSection(SECTION_IDS);
  // On sub-pages (e.g. /privacy) the section anchors live on the home page.
  const onHome = usePathname() === "/";
  const navRef = useRef<HTMLElement>(null);

  // On narrow screens the pill scrolls sideways: keep the active item in view.
  useEffect(() => {
    const nav = navRef.current;
    const item = nav?.querySelector<HTMLElement>("[aria-current]");
    if (!nav || !item || nav.scrollWidth <= nav.clientWidth) return;
    nav.scrollTo({
      left: item.offsetLeft - (nav.clientWidth - item.offsetWidth) / 2,
      behavior: scrollBehavior(),
    });
  }, [active, language, onHome]);

  const onClick = (e: React.MouseEvent, hash: string) => {
    if (!onHome) return; // let the browser navigate to "/#section"
    e.preventDefault();
    const id = hash.slice(1).toLowerCase();
    smoothScrollTo(id);
    history.pushState(null, "", hash);
  };

  return (
    <div className="header-pill-wrap">
      {/* layoutScroll: the indicator has to account for the sideways scroll. */}
      <motion.nav
        ref={navRef}
        layoutScroll
        className="header-pill"
        aria-label={COPY[language].navLabel}
      >
        {links.map((l) => {
          const id = l.hash.slice(1).toLowerCase();
          const isActive = onHome && active === id;
          return (
            <a
              key={l.hash}
              href={onHome ? l.hash : `/${l.hash}`}
              onClick={(e) => onClick(e, l.hash)}
              className={"header-pill__item" + (isActive ? " active" : "")}
              aria-current={isActive ? "location" : undefined}
            >
              {isActive && (
                <motion.span
                  layoutId="header-pill-indicator"
                  className="header-pill__indicator"
                  style={{ position: "absolute", inset: 0, zIndex: -1 }}
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  aria-hidden
                />
              )}
              <span>{l.desc.toLowerCase()}</span>
            </a>
          );
        })}
      </motion.nav>
    </div>
  );
}
