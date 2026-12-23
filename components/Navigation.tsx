"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigation, profile } from "@/data/profile";
import DarkModeToggle from "./DarkModeToggle";
import { ArrowRightIcon, CloseIcon, DocumentIcon, MenuIcon } from "./Icons";

export default function Navigation() {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState("hero");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (pathname !== "/") return;

    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("main > section[id]"),
    ).reverse();
    let previous = "";
    const update = () => {
      // A short last section can reach the end before its heading crosses the header.
      const bottom =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const active = sections.find(
        (section) => section.getBoundingClientRect().top <= window.innerHeight * 0.3,
      );
      const next = bottom ? "contact" : (active?.id ?? "hero");
      if (next !== previous) {
        previous = next;
        setActiveSection(next);
      }
    };
    update();
    const resize = new ResizeObserver(update);
    resize.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("resize", update);
      resize.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
        menuButtonRef.current?.focus();
      }
    };

    const outside = (event: Event) => {
      if (event.target instanceof Element && !event.target.closest(".site-header")) closeMenu();
    };
    const desktop = window.matchMedia("(min-width: 1025px)");
    desktop.addEventListener("change", closeMenu);
    window.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      desktop.removeEventListener("change", closeMenu);
      window.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [menuOpen]);

  const isHome = pathname === "/";

  const getHref = (href: string) => {
    if (!href.startsWith("#")) return href;
    return isHome ? href : `/${href}`;
  };

  const isCurrent = (href: string) => {
    if (href === "#works" && pathname.startsWith("/works")) return true;
    return isHome && activeSection === href.slice(1);
  };

  return (
    <header className="site-header">
      <nav className="site-nav shell" aria-label="Main navigation">
        <a className="wordmark" onClick={closeMenu} href={isHome ? "#hero" : "/"}>
          <span className="wordmark__monogram" aria-hidden="true">
            nm<span>.</span>
          </span>
          <span className="wordmark__text">
            <strong>{profile.name}</strong>
          </span>
          <span className="sr-only">{isHome ? ", back to top" : ", home"}</span>
        </a>

        <ul className="site-nav__links" role="list">
          {navigation.map((item) => {
            return (
              <li key={item.href}>
                <a
                  href={getHref(item.href)}
                  aria-current={isCurrent(item.href) ? "location" : undefined}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="site-nav__actions">
          <DarkModeToggle />
          <a className="nav-contact" href="/resume.pdf" target="_blank" rel="noreferrer">
            <DocumentIcon /> Résumé
          </a>
          <button
            ref={menuButtonRef}
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <nav id="mobile-navigation" className="mobile-navigation" aria-label="Mobile navigation">
          <ul role="list">
            {navigation.map((item, index) => (
              <li key={item.href}>
                <a
                  href={getHref(item.href)}
                  aria-current={isCurrent(item.href) ? "location" : undefined}
                  onClick={closeMenu}
                >
                  <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  {item.label} <ArrowRightIcon />
                </a>
              </li>
            ))}
          </ul>
          <p>{profile.status}</p>
        </nav>
      )}
      <noscript>
        <nav className="no-script-nav shell" aria-label="Section navigation">
          {navigation.map((item) => (
            <a key={item.href} href={getHref(item.href)}>
              {item.label}
            </a>
          ))}
        </nav>
      </noscript>
    </header>
  );
}
