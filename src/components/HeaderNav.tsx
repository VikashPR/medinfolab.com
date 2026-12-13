"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AppBar,
  Box,
  Container,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Stack,
  Tab,
  Tabs,
  Toolbar,
  useScrollTrigger,
} from "@mui/material";

const NAV_ITEMS = [
  { href: "#intro", label: "Home", isRoute: false },
  { href: "#research", label: "Research", isRoute: false },
  { href: "/facilities", label: "Facilities", isRoute: true },
  { href: "#publications", label: "Publications", isRoute: false },
  { href: "/people", label: "People", isRoute: true },
  { href: "#news", label: "News", isRoute: false },
  { href: "#contact", label: "Contact", isRoute: false },
] as const;

type NavHref = (typeof NAV_ITEMS)[number]["href"];

function resolveRouteActive(pathname: string): NavHref {
  if (pathname.startsWith("/facilities")) return "/facilities";
  if (pathname.startsWith("/people")) return "/people";
  if (pathname.startsWith("/research")) return "#research";
  if (pathname.startsWith("/publications")) return "#publications";
  return "#intro";
}

export function HeaderNav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const headerRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<NavHref>(() =>
    resolveRouteActive(pathname),
  );

  const scrolled = useScrollTrigger({
    disableHysteresis: true,
    threshold: 20,
  });

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    if (!isHome) {
      setActiveHref(resolveRouteActive(pathname));
    }

    const entries = NAV_ITEMS.filter((item) => !item.isRoute)
      .map((item) => ({
        href: item.href,
        target: document.getElementById(item.href.slice(1)),
      }))
      .filter(
        (
          entry,
        ): entry is {
          href: Extract<(typeof NAV_ITEMS)[number], { isRoute: false }>["href"];
          target: HTMLElement;
        } => Boolean(entry.target),
      );

    const ordered = [...entries].sort((a, b) =>
      a.target.compareDocumentPosition(b.target) &
      Node.DOCUMENT_POSITION_FOLLOWING
        ? -1
        : 1,
    );

    let pending = false;

    const updateActive = () => {
      pending = false;
      if (!isHome || !ordered.length) return;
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

  const ease = "280ms cubic-bezier(0.2, 0.7, 0.1, 1)";

  const getTargetHref = (item: (typeof NAV_ITEMS)[number]) => {
    if (item.isRoute) return item.href;
    if (isHome) return item.href;
    return item.href === "#intro" ? "/" : `/${item.href}`;
  };

  return (
    <>
      <AppBar
        ref={headerRef}
        position="sticky"
        color="default"
        elevation={scrolled ? 2 : 0}
        sx={{
          top: 0,
          backgroundColor: scrolled
            ? "rgba(253, 253, 252, 0.9)"
            : "rgba(253, 253, 252, 0.98)",
          backdropFilter: scrolled ? "blur(16px) saturate(1.4)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(16px) saturate(1.4)" : "none",
          borderBottom: 1,
          borderColor: scrolled ? "rgba(217, 224, 229, 0.95)" : "divider",
          boxShadow: scrolled
            ? "0 6px 24px rgba(20, 34, 47, 0.08)"
            : "none",
          transition: `background-color ${ease}, box-shadow ${ease}, border-color ${ease}, backdrop-filter ${ease}`,
          "@media (prefers-reduced-motion: reduce)": {
            transition: "none",
          },
        }}
      >
        <Container
          maxWidth={false}
          sx={{
            maxWidth: "1240px",
            mx: "auto !important",
            px: { xs: "20px", sm: "32px", md: "48px" },
          }}
        >
          <Toolbar
            disableGutters
            sx={{
              justifyContent: "space-between",
              minHeight: scrolled
                ? { xs: 64, md: 70 }
                : { xs: 76, md: 92 },
              gap: 2,
              transition: `min-height ${ease}`,
              "@media (prefers-reduced-motion: reduce)": {
                transition: "none",
              },
            }}
          >
            <Stack
              direction="row"
              spacing={{ xs: 1.5, sm: 2 }}
              sx={{ alignItems: "center", flexShrink: 0 }}
            >
              <Link
                aria-label="MInDH Lab home"
                href={isHome ? "#intro" : "/"}
                style={{ display: "inline-flex", alignItems: "center" }}
              >
                <Box
                  component="img"
                  alt="MInDH, Medical Informatics and Digital Health Lab"
                  src="/media/mindh-medical-informatics-and-digital-health-lab-93f93b4145.png"
                  sx={{
                    height: scrolled
                      ? { xs: 30, md: 38 }
                      : { xs: 36, md: 44 },
                    width: "auto",
                    objectFit: "contain",
                    display: "block",
                    borderRadius: "5px !important",
                    transition: `height ${ease}`,
                    "@media (prefers-reduced-motion: reduce)": {
                      transition: "none",
                    },
                  }}
                />
              </Link>

              <Divider
                orientation="vertical"
                flexItem
                sx={{
                  height: scrolled ? { xs: 24, md: 30 } : { xs: 28, md: 36 },
                  alignSelf: "center",
                  borderColor: "divider",
                  transition: `height ${ease}`,
                }}
              />

              <a
                href="https://iith.ac.in"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Indian Institute of Technology Hyderabad"
                style={{ display: "inline-flex", alignItems: "center" }}
              >
                <Box
                  component="img"
                  alt="Indian Institute of Technology Hyderabad"
                  src="/media/indian-institute-of-technology-hyderabad-56a8392e25.png"
                  sx={{
                    height: scrolled
                      ? { xs: 34, md: 42 }
                      : { xs: 42, md: 52 },
                    width: "auto",
                    objectFit: "contain",
                    display: "block",
                    borderRadius: "10px !important",
                    transition: `height ${ease}`,
                    "@media (prefers-reduced-motion: reduce)": {
                      transition: "none",
                    },
                  }}
                />
              </a>
            </Stack>

            <Tabs
              component="nav"
              aria-label="Primary"
              value={activeHref}
              textColor="primary"
              indicatorColor="primary"
              sx={{
                display: { xs: "none", md: "flex" },
                minHeight: 44,
                "& .MuiTabs-flexContainer": {
                  gap: 0.5,
                },
                "& .MuiTabs-indicator": {
                  height: 2,
                  transition: `all ${ease}`,
                },
                "& .MuiTab-root": {
                  minWidth: "auto",
                  minHeight: 44,
                  px: 1.5,
                  py: 1,
                  border: 0,
                  borderRadius: 0,
                  backgroundColor: "transparent",
                  fontSize: "0.94rem",
                  fontWeight: 500,
                  textTransform: "none",
                  color: "text.secondary",
                  "&:hover": {
                    color: "primary.main",
                  },
                  "&.Mui-selected": {
                    color: "primary.main",
                    fontWeight: 600,
                  },
                },
              }}
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeHref === item.href;
                return (
                  <Tab
                    key={item.href}
                    component={Link}
                    href={getTargetHref(item)}
                    label={item.label}
                    value={item.href}
                    disableRipple
                    aria-current={isActive ? "page" : undefined}
                  />
                );
              })}
            </Tabs>

            <IconButton
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
              sx={{
                display: { xs: "inline-flex", md: "none" },
                color: "text.primary",
              }}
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
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer
        anchor="right"
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        sx={{ display: { xs: "block", md: "none" } }}
        slotProps={{
          paper: {
            sx: {
              width: 260,
              backgroundColor: "background.default",
              pt: 2,
            },
          },
        }}
      >
        <List>
          {NAV_ITEMS.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <ListItemButton
                key={item.href}
                component={Link}
                href={getTargetHref(item)}
                selected={isActive}
                onClick={() => setMenuOpen(false)}
                sx={{
                  py: 1.5,
                  px: 3,
                  "&.Mui-selected": {
                    color: "primary.main",
                    backgroundColor: "primary.light",
                  },
                }}
              >
                <ListItemText
                  primary={item.label}
                  slotProps={{
                    primary: {
                      sx: { fontWeight: isActive ? 600 : 500 },
                    },
                  }}
                />
              </ListItemButton>
            );
          })}
        </List>
      </Drawer>
    </>
  );
}
