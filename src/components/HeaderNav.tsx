"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AppBar,
  Box,
  Button,
  Container,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Stack,
  Toolbar,
} from "@mui/material";

const NAV_ITEMS = [
  { href: "#intro", label: "Home" },
  { href: "#research", label: "Research" },
  { href: "#facilities", label: "Facilities" },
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
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>(
    pathname.startsWith("/research")
      ? "#research"
      : pathname.startsWith("/facilities")
      ? "#facilities"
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
          : pathname.startsWith("/facilities")
          ? "#facilities"
          : pathname.startsWith("/publications")
            ? "#publications"
            : "#intro",
      );
    }

    const entries = NAV_ITEMS.map((item) => ({
      href: item.href,
      target: document.getElementById(item.href.slice(1)),
    })).filter(
      (entry): entry is { href: (typeof NAV_ITEMS)[number]["href"]; target: HTMLElement } =>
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

  return (
    <>
      <AppBar
        ref={headerRef}
        position="sticky"
        color="transparent"
        elevation={0}
        className="top"
        sx={{
          backgroundColor: "rgba(253, 253, 252, 0.88)",
          backdropFilter: "blur(14px)",
          borderBottom: 1,
          borderColor: "divider",
        }}
      >
        <Container
          maxWidth={false}
          sx={{
            maxWidth: "1240px",
            px: { xs: "20px", sm: "32px", md: "48px" },
          }}
        >
          <Toolbar
            disableGutters
            sx={{
              justifyContent: "space-between",
              minHeight: { xs: 68, md: 78 },
              gap: 2,
            }}
          >
            <Link
              aria-label="MINDH Lab home"
              href={isHome ? "#intro" : "/"}
              style={{ display: "inline-flex", alignItems: "center" }}
            >
              <Box
                component="img"
                alt="MINDH, Medical Informatics and Digital Health Lab"
                src="/media/mindh-medical-informatics-and-digital-health-lab-93f93b4145.png"
                sx={{
                  height: { xs: 36, md: 44 },
                  width: "auto",
                  objectFit: "contain",
                  display: "block",
                  borderRadius: "6px !important",
                }}
              />
            </Link>

            <Stack
              component="nav"
              aria-label="Primary"
              direction="row"
              spacing={0.5}
              sx={{
                display: { xs: "none", md: "flex" },
                alignItems: "center",
              }}
            >
              {NAV_ITEMS.map((item) => {
                const targetHref = isHome ? item.href : `/${item.href}`;
                const isActive = activeHref === item.href;
                return (
                  <Button
                    key={item.href}
                    component={Link}
                    href={targetHref}
                    aria-current={isActive ? "location" : undefined}
                    sx={{
                      px: 1.5,
                      py: 0.75,
                      borderRadius: 0,
                      borderBottom: "2px solid",
                      borderColor: isActive ? "primary.main" : "transparent",
                      color: isActive ? "primary.main" : "text.secondary",
                      fontWeight: isActive ? 600 : 500,
                      fontSize: "0.94rem",
                      "&:hover": {
                        color: "primary.main",
                        backgroundColor: "transparent",
                      },
                    }}
                  >
                    {item.label}
                  </Button>
                );
              })}
            </Stack>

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
            const targetHref = isHome ? item.href : `/${item.href}`;
            const isActive = activeHref === item.href;
            return (
              <ListItemButton
                key={item.href}
                component={Link}
                href={targetHref}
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
