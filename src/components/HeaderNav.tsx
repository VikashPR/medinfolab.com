"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AppBar,
  Box,
  Button,
  Container,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  Stack,
  SvgIcon,
  Toolbar,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";

const NAV_ITEMS = [
  { label: "Home", href: "/", section: "intro" },
  { label: "Research", href: "/research" },
  { label: "Facilities", href: "/facilities" },
  { label: "Publications", href: "/publications", section: "publications" },
  { label: "People", href: "/people" },
  { label: "News", href: "/", section: "news" },
  { label: "Contact", href: "/", section: "contact" },
] as const;

const HOME_SECTIONS = ["intro", "publications", "news", "contact"] as const;
type HomeSection = (typeof HOME_SECTIONS)[number];

const focusStyles = {
  "&.Mui-focusVisible, &:focus-visible": {
    borderRadius: "var(--radius-control)",
    outline: "2px solid",
    outlineColor: "primary.main",
    outlineOffset: 2,
  },
} as const;

export function HeaderNav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up("md"));
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const headerRef = useRef<HTMLElement>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [homeSection, setHomeSection] = useState<HomeSection>("intro");

  useEffect(() => {
    if (isDesktop) setDrawerOpen(false);
  }, [isDesktop]);

  useEffect(() => {
    if (!isHome) return;

    const header = headerRef.current;
    if (!header) return;

    const sections = HOME_SECTIONS.flatMap((id) => {
      const element = document.getElementById(id);
      return element ? [{ id, element }] : [];
    });
    const anchorOffset = Number.parseFloat(
      getComputedStyle(document.documentElement).getPropertyValue("--header-anchor-gap"),
    );
    let frame = 0;

    const update = () => {
      frame = 0;
      const activationLine = header.getBoundingClientRect().bottom + anchorOffset + 8;
      const visibleSection = sections.findLast(
        ({ element }) => element.getBoundingClientRect().top <= activationLine,
      );
      const atBottom =
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;

      setHomeSection(atBottom ? "contact" : (visibleSection?.id ?? "intro"));
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    schedule();
    const resizeObserver = new ResizeObserver(schedule);
    resizeObserver.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);

    return () => {
      resizeObserver.disconnect();
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
    };
  }, [isHome]);

  const links = NAV_ITEMS.map((item) => {
    const section = "section" in item ? item.section : undefined;
    const isContact = section === "contact";
    const href = section && (section !== "intro" || isHome)
      ? `/#${section}`
      : item.href;
    const current =
      isHome && section === homeSection
        ? ("location" as const)
        : !isHome && item.href !== "/" &&
            (pathname === item.href || pathname.startsWith(`${item.href}/`))
          ? ("page" as const)
          : undefined;

    return { label: item.label, href, current, isContact };
  });

  return (
    <>
      <AppBar
        ref={headerRef}
        position="sticky"
        color="default"
        elevation={0}
        sx={{
          bgcolor: "background.paper",
          borderBottom: 1,
          borderColor: "divider",
        }}
      >
        <Container
          maxWidth={false}
          disableGutters
          sx={{ maxWidth: 1240, px: "clamp(20px, 4vw, 48px)" }}
        >
          <Toolbar
            disableGutters
            sx={{
              justifyContent: "space-between",
              gap: { xs: 1, md: 2 },
              "&&": { minHeight: "calc(var(--header-height) - 1px)" },
            }}
          >
            <Stack
              direction="row"
              spacing={{ xs: 1.25, sm: 1.75 }}
              sx={{ alignItems: "center", flexShrink: 0 }}
            >
              <Box
                component={Link}
                href="/"
                aria-label="MInDH Lab home"
                sx={{ display: "inline-flex", alignItems: "center", minHeight: 44, ...focusStyles }}
              >
                <Box
                  component="img"
                  alt=""
                  src="/media/mindh-medical-informatics-and-digital-health-lab-93f93b4145.png"
                  width={486}
                  height={172}
                  sx={{
                    display: "block",
                    height: { xs: 30, md: 37 },
                    width: "auto",
                    "&&": { borderRadius: "var(--radius-logo)" },
                  }}
                />
              </Box>

              <Divider orientation="vertical" flexItem sx={{ height: 28, alignSelf: "center" }} />

              <Box
                component="a"
                href="https://iith.ac.in"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Indian Institute of Technology Hyderabad"
                sx={{ display: "inline-flex", alignItems: "center", minHeight: 44, ...focusStyles }}
              >
                <Box
                  component="img"
                  alt=""
                  src="/media/indian-institute-of-technology-hyderabad-56a8392e25.png"
                  width={1024}
                  height={334}
                  sx={{
                    display: "block",
                    height: { xs: 34, md: 42 },
                    width: "auto",
                    "&&": { borderRadius: "var(--radius-logo)" },
                  }}
                />
              </Box>
            </Stack>

            <Stack
              component="nav"
              aria-label="Primary navigation"
              direction="row"
              sx={{
                display: { xs: "none", md: "flex" },
                gap: { md: 0.25, lg: 0.5 },
                alignItems: "center",
              }}
            >
              {links.map(({ label, href, current, isContact }) => (
                <Button
                  key={label}
                  component={Link}
                  href={href}
                  aria-current={current}
                  variant={isContact ? "outlined" : "text"}
                  disableRipple
                  sx={{
                    minWidth: 0,
                    minHeight: 42,
                    px: isContact ? 1.75 : { md: 1.125, lg: 1.5 },
                    ml: isContact ? { md: 0.5, lg: 1.25 } : 0,
                    whiteSpace: "nowrap",
                    lineHeight: 1.25,
                    "&&": {
                      borderRadius: isContact ? "var(--radius-control)" : 0,
                      color: current || isContact ? "primary.dark" : "text.secondary",
                      bgcolor: current && isContact ? "primary.light" : "transparent",
                      "&:hover": {
                        color: "primary.dark",
                        bgcolor: isContact ? "primary.light" : "transparent",
                      },
                    },
                    ...(!isContact && current && {
                      "&::after": {
                        content: '""',
                        position: "absolute",
                        bottom: 0,
                        insetInline: 8,
                        height: 2,
                        bgcolor: "primary.main",
                      },
                    }),
                    ...focusStyles,
                  }}
                >
                  {label}
                </Button>
              ))}
            </Stack>

            <IconButton
              aria-label="Open navigation"
              aria-expanded={drawerOpen}
              aria-controls={drawerOpen ? "primary-navigation-drawer" : undefined}
              onClick={() => setDrawerOpen(true)}
              sx={{
                display: { xs: "inline-flex", md: "none" },
                width: 44,
                height: 44,
                color: "text.primary",
                bgcolor: "action.hover",
                borderRadius: "var(--radius-control)",
                ...focusStyles,
              }}
            >
              <SvgIcon>
                <path d="M4 6h16M4 12h16M4 18h16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </SvgIcon>
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer
        anchor="right"
        open={drawerOpen && !isDesktop}
        onClose={() => setDrawerOpen(false)}
        transitionDuration={reduceMotion ? 0 : undefined}
        slotProps={{
          paper: {
            id: "primary-navigation-drawer",
            "aria-labelledby": "primary-navigation-title",
            sx: { width: 320, maxWidth: "calc(100% - 24px)" },
          },
        }}
      >
        <Stack
          direction="row"
          sx={{ alignItems: "center", justifyContent: "space-between", px: 2.5, py: 1.5 }}
        >
          <Typography id="primary-navigation-title" variant="subtitle1" sx={{ fontWeight: 700 }}>
            MInDH Lab
          </Typography>
          <IconButton
            aria-label="Close navigation"
            onClick={() => setDrawerOpen(false)}
            sx={{ width: 44, height: 44, borderRadius: "var(--radius-control)", ...focusStyles }}
          >
            <SvgIcon>
              <path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </SvgIcon>
          </IconButton>
        </Stack>
        <Divider />

        <Box component="nav" aria-label="Primary navigation">
          <List sx={{ px: 1.5, py: 1.5 }}>
            {links.map(({ label, href, current }) => (
              <ListItem key={label} disablePadding>
                <ListItemButton
                  component={Link}
                  href={href}
                  aria-current={current}
                  selected={Boolean(current)}
                  onNavigate={() => setDrawerOpen(false)}
                  sx={{
                    minHeight: 48,
                    px: 1.5,
                    borderRadius: "var(--radius-control)",
                    fontWeight: 600,
                    "&.Mui-selected, &.Mui-selected:hover": {
                      color: "primary.dark",
                      bgcolor: "primary.light",
                    },
                    ...focusStyles,
                  }}
                >
                  {label}
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </>
  );
}
