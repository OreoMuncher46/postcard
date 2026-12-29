import { useEffect, useRef, useState } from "react";

import { ScrollProgress, useLockBody } from "./primitives";

const links = [
  { label: "Philosophy", href: "#philosophy" },
  { label: "Fragrances", href: "#fragrances" },
  { label: "Craft", href: "#craft" },
  { label: "Film", href: "#film" },
];

function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const toggleRef = useRef(null);
  const menuRef = useRef(null);

  useLockBody(open);

  useEffect(() => {
    const targetMap = new Map();
    links.forEach((link) => {
      const target = document.getElementById(link.href.slice(1));
      if (target) targetMap.set(target, link.href);
    });
    document.querySelectorAll(".chapter").forEach((chapter) => {
      if (!targetMap.has(chapter)) targetMap.set(chapter, "#fragrances");
    });
    if (!targetMap.size) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(targetMap.get(entry.target));
        }
      },
      { rootMargin: "-38% 0px -54% 0px", threshold: 0 }
    );
    targetMap.forEach((_, target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const menu = menuRef.current;
    const toggle = toggleRef.current;
    const items = () => [toggle, ...(menu ? [...menu.querySelectorAll("a[href]")] : [])].filter(Boolean);
    menu?.querySelector("a[href]")?.focus({ preventScroll: true });

    const onKey = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle?.focus({ preventScroll: true });
        return;
      }
      if (event.key !== "Tab") return;
      const focusables = items();
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus({ preventScroll: true });
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus({ preventScroll: true });
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className="site-header">
        <div className="wrap site-header__inner">
          <a className="site-header__brand" href="#top" aria-label="NOCTIS, back to top">NOCTIS</a>
          <nav className="site-header__links" aria-label="Primary">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={active === link.href ? "is-active" : undefined}
                aria-current={active === link.href ? "location" : undefined}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <span className="site-header__place">Paris, France</span>
          <button
            ref={toggleRef}
            type="button"
            className="site-header__toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
        </div>
        <ScrollProgress />
      </header>

      {open && (
        <div className="site-menu" id="site-menu" ref={menuRef}>
          <div className="wrap site-menu__inner">
            <nav className="site-menu__links" aria-label="Mobile">
              {links.map((link, index) => (
                <a key={link.label} href={link.href} onClick={() => setOpen(false)}>
                  <span className="site-menu__index">{String(index + 1).padStart(2, "0")}</span>
                  <span>{link.label}</span>
                </a>
              ))}
            </nav>
            <div className="site-menu__meta">
              <span>Paris, France</span>
              <span>Six fragrances</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export { Nav };
