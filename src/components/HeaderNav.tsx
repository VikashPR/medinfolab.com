"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "#intro", label: "Home" },
  { href: "#research", label: "Research" },
  { href: "#publications", label: "Publications" },
  { href: "#people", label: "People" },
  { href: "#news", label: "News" },
  { href: "#join", label: "Join" },
  { href: "#contact", label: "Contact" },
] as const;

export function HeaderNav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const headerRef = useRef<HTMLElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>(
    pathname.startsWith("/research")
      ? "#research"
      : pathname.startsWith("/publications")
      ? "#publications"
      : "#intro",
  );

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    if (!isHome) {
      setActiveHref(
        pathname.startsWith("/research")
          ? "#research"
          : pathname.startsWith("/publications")
          ? "#publications"
          : "#intro",
      );
    }

    const entries = NAV_ITEMS.map((item) => ({
      href: item.href,
      target: document.getElementById(item.href.slice(1)),
    })).filter((entry): entry is { href: (typeof NAV_ITEMS)[number]["href"]; target: HTMLElement } =>
      Boolean(entry.target),
    );

    const ordered = [...entries].sort((a, b) =>
      a.target.compareDocumentPosition(b.target) & Node.DOCUMENT_POSITION_FOLLOWING
        ? -1
        : 1,
    );

    let pending = false;

    const updateActive = () => {
      pending = false;
      if (!ordered.length) return;
      const offset = header.getBoundingClientRect().height + 24;
      let active = ordered[0];
      for (const item of ordered) {
        if (item.target.getBoundingClientRect().top <= offset) {
          active = item;
        }
      }
      if (
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >=
          document.documentElement.scrollHeight - 4
      ) {
        active = ordered[ordered.length - 1];
      }
      setActiveHref(active.href);
    };

    const schedule = () => {
      if (!pending) {
        pending = true;
        window.requestAnimationFrame(updateActive);
      }
    };

    const handleResize = () => {
      document.documentElement.style.setProperty(
        "--header-offset",
        `${Math.ceil(header.getBoundingClientRect().height + 12)}px`,
      );
      schedule();
    };

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", handleResize);
    window.addEventListener("hashchange", schedule);
    window.addEventListener("load", handleResize);

    let resizeObserver: ResizeObserver | undefined;
    if ("ResizeObserver" in window) {
      resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(header);
    }

    handleResize();

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("hashchange", schedule);
      window.removeEventListener("load", handleResize);
      resizeObserver?.disconnect();
    };
  }, [isHome, pathname]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };

    const onDocumentClick = (event: MouseEvent) => {
      if (menuOpen && !(event.target as Element | null)?.closest(".top")) {
        setMenuOpen(false);
      }
    };

    const mediaQuery = window.matchMedia("(max-width:1100px)");
    const onMediaChange = () => setMenuOpen(false);

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("click", onDocumentClick);
    mediaQuery.addEventListener("change", onMediaChange);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("click", onDocumentClick);
      mediaQuery.removeEventListener("change", onMediaChange);
    };
  }, [menuOpen]);

  return (
    <header className="top" ref={headerRef}>
      <nav aria-label="Primary" className="wrap nav">
        <Link aria-label="MINDH Lab home" className="nav-logo" href={isHome ? "#intro" : "/"}>
          <img
            alt="MINDH, Medical Informatics and Digital Health Lab"
            className="mindh"
            src="/media/mindh-medical-informatics-and-digital-health-lab-93f93b4145.png"
          />
        </Link>
        <button
          ref={menuBtnRef}
          className="mobile-menu"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-links"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <svg
            viewBox="0 0 24 24"
            width="24"
            height="24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path
              d={
                menuOpen
                  ? "M6 6l12 12M18 6L6 18"
                  : "M4 6h16M4 12h16M4 18h16"
              }
            />
          </svg>
        </button>
        <div
          className={menuOpen ? "links is-open" : "links"}
          id="primary-links"
          onClick={(event) => {
            if ((event.target as Element).closest("a")) {
              setMenuOpen(false);
            }
          }}
        >
          {NAV_ITEMS.map((item) => {
            const targetHref = isHome ? item.href : `/${item.href}`;
            return (
              <Link
                key={item.href}
                href={targetHref}
                aria-current={activeHref === item.href ? "location" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
