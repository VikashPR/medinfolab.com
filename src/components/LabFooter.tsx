"use client";

import Link from "next/link";
import { directoryLinks } from "@/lib/navigation";
import { Box, Container, IconButton, Stack, Typography } from "@mui/material";

const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/medical-informatics-and-digital-health-lab/posts/?feedView=all",
    icon: (
      <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/mindh_labiith/",
    icon: (
      <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
];

const headingSx = {
  color: "primary.main",
  fontSize: "0.75rem",
  fontWeight: 700,
  letterSpacing: "0.09em",
  textTransform: "uppercase",
  mb: 1,
};

export function LabFooter() {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "background.paper",
        typography: "body2",
        "& nav a": {
          display: "flex",
          alignItems: "center",
          width: "fit-content",
          minHeight: { xs: 40, md: 32 },
          fontWeight: 500,
        },
        "& a:not(.MuiIconButton-root):hover": {
          color: "primary.dark",
          textDecoration: "underline",
          textUnderlineOffset: "4px",
        },
      }}
    >
      <Container
        maxWidth={false}
        disableGutters
        className="site-container"
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr 1fr",
            sm: "1fr 1fr auto",
            md: "2fr 1fr 1fr auto",
          },
          gap: { xs: 2, sm: 3, md: 4 },
          py: { xs: 3.5, md: 5 },
        }}
      >
        <Box sx={{ gridColumn: { xs: "1 / -1", md: "auto" } }}>
          <Stack
            direction="row"
            spacing={{ xs: 1.25, sm: 1.75 }}
            sx={{ alignItems: "center", flexShrink: 0 }}
          >
            <Box
              component={Link}
              href="/"
              aria-label="MInDH Lab home"
              sx={{ display: "inline-flex", alignItems: "center", minHeight: 44 }}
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

            <Box
              component="a"
              href="https://iith.ac.in"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Indian Institute of Technology Hyderabad"
              sx={{ display: "inline-flex", alignItems: "center", minHeight: 44 }}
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
          <Box
            component="address"
            sx={{ mt: 2, fontStyle: "normal", lineHeight: 1.75, color: "text.secondary" }}
          >
            <a href="https://iith.ac.in/bme" target="_blank" rel="noopener noreferrer">
              Department of Biomedical Engineering
            </a>
            <br />
            <a href="https://iith.ac.in" target="_blank" rel="noopener noreferrer">
              Indian Institute of Technology Hyderabad
            </a>
            <br />
            Kandi, Sangareddy, Telangana, India
          </Box>
        </Box>

        <Box component="nav" aria-label="Explore">
          <Typography component="h2" sx={headingSx}>Explore</Typography>
          {directoryLinks.map(({ href, label }) => (
            <Link key={href} href={href}>{label}</Link>
          ))}
        </Box>

        <Box component="nav" aria-label="The lab">
          <Typography component="h2" sx={headingSx}>The lab</Typography>
          <Link href="/#news">News &amp; events</Link>
          <a href="https://iith.ac.in/bme/gnagarajan" target="_blank" rel="noopener noreferrer">
            Faculty profile <span aria-hidden="true">&nbsp;↗</span>
          </a>
          <Link href="/#join">Contact</Link>
        </Box>

        <Stack
          direction={{ xs: "row", sm: "column" }}
          sx={{
            gridColumn: { xs: "1 / -1", sm: "auto" },
            alignItems: { xs: "center", sm: "flex-start" },
            justifyContent: { xs: "space-between", sm: "flex-start" },
            gap: 2,
          }}
        >
          <Typography component="h2" sx={{ ...headingSx, mb: 0 }}>Follow MInDH</Typography>
          <Stack direction="row" sx={{ gap: 1.5 }}>
            {socialLinks.map(({ label, href, icon }) => (
              <IconButton
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`MInDH Lab on ${label}`}
                title={label}
                sx={{
                  width: 46,
                  height: 46,
                  borderRadius: "var(--radius-control)",
                  bgcolor: "primary.main",
                  "&&": { color: "common.white" },
                  "&:hover": { bgcolor: "primary.dark" },
                }}
              >
                {icon}
              </IconButton>
            ))}
          </Stack>
        </Stack>
      </Container>

      <Box sx={{ color: "text.secondary" }}>
        <Container
          maxWidth={false}
          disableGutters
          className="site-container"
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
            py: 0.75,
            typography: "caption",
          }}
        >
          <span>© {new Date().getFullYear()} MInDH Lab, IIT Hyderabad</span>
          <Box
            component="a"
            href="#top"
            sx={{ display: "flex", alignItems: "center", gap: 1, minHeight: 44, fontWeight: 600, whiteSpace: "nowrap" }}
          >
            Back to top
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M8 14V2M3 7l5-5 5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
