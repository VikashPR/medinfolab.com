"use client";

import Link from "next/link";
import { Box, Container, Divider, IconButton, Stack, Typography } from "@mui/material";

export function LabFooter() {
  return (
    <Box
      component="footer"
      id="contact"
      sx={{
        borderTop: 1,
        borderColor: "divider",
        backgroundColor: "background.default",
        pt: { xs: 6, md: 8 },
        pb: { xs: 4, md: 5 },
      }}
    >
      <Container
        maxWidth={false}
        sx={{
          maxWidth: "1240px",
          px: { xs: "20px", sm: "32px", md: "48px" },
        }}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1.6fr 1fr 1fr" },
            gap: { xs: 4, md: 6 },
            pb: { xs: 4, md: 6 },
          }}
        >
          <Box>
            <Stack
              direction="row"
              spacing={2.5}
              sx={{ alignItems: "center", flexWrap: "wrap", mb: 2.5 }}
            >
              <Box
                component="img"
                src="/media/indian-institute-of-technology-hyderabad-56a8392e25.png"
                alt="Indian Institute of Technology Hyderabad"
                sx={{ height: 44, width: "auto", objectFit: "contain", borderRadius: "6px !important" }}
              />
              <Box
                component="img"
                src="/media/mindh-medical-informatics-and-digital-health-lab-93f93b4145.png"
                alt="MINDH Lab"
                sx={{ height: 42, width: "auto", objectFit: "contain", borderRadius: "6px !important" }}
              />
            </Stack>
            <Typography
              variant="body2"
              sx={{ color: "text.secondary", lineHeight: 1.7 }}
            >
              Department of Biomedical Engineering
              <br />
              Indian Institute of Technology Hyderabad
              <br />
              Kandi, Sangareddy, Telangana, India
            </Typography>
          </Box>

          <Box component="nav" aria-label="Lab">
            <Typography
              variant="overline"
              sx={{
                color: "text.primary",
                fontWeight: 700,
                letterSpacing: "0.08em",
                display: "block",
                mb: 1.5,
              }}
            >
              Lab
            </Typography>
            <Stack spacing={1}>
              {[
                { href: "/#research", label: "Research" },
                { href: "/#facilities", label: "Facilities" },
                { href: "/#publications", label: "Publications" },
                { href: "/#news", label: "News" },
                { href: "/#people", label: "People" },
                { href: "/#contact", label: "Contact" },
              ].map((item) => (
                <Typography
                  key={item.href}
                  component={Link}
                  href={item.href}
                  variant="body2"
                  sx={{
                    color: "text.secondary",
                    textDecoration: "none",
                    width: "fit-content",
                    "&:hover": { color: "primary.main" },
                  }}
                >
                  {item.label}
                </Typography>
              ))}
            </Stack>
          </Box>

          <Box component="nav" aria-label="Institute">
            <Typography
              variant="overline"
              sx={{
                color: "text.primary",
                fontWeight: 700,
                letterSpacing: "0.08em",
                display: "block",
                mb: 1.5,
              }}
            >
              Institute
            </Typography>
            <Stack spacing={1}>
              {[
                { href: "https://iith.ac.in", label: "IIT Hyderabad" },
                { href: "https://iith.ac.in/bme", label: "Biomedical Engineering" },
                { href: "https://iith.ac.in/bme/gnagarajan", label: "Faculty profile" },
              ].map((item) => (
                <Typography
                  key={item.href}
                  component="a"
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="body2"
                  sx={{
                    color: "text.secondary",
                    textDecoration: "none",
                    width: "fit-content",
                    "&:hover": { color: "primary.main" },
                  }}
                >
                  {item.label}
                </Typography>
              ))}
            </Stack>
          </Box>
        </Box>

        <Divider />

        <Stack
          direction="row"
          sx={{
            pt: 3,
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
            flexWrap: "wrap",
          }}
        >
          <Typography variant="caption" sx={{ color: "text.secondary" }}>
            © 2026 MINDH Lab, IIT Hyderabad
          </Typography>

          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <IconButton
              component="a"
              href="https://www.linkedin.com/company/medical-informatics-and-digital-health-lab/posts/?feedView=all"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="MInDH Lab on LinkedIn"
              size="small"
              sx={{
                color: "text.secondary",
                "&:hover": { color: "primary.main", backgroundColor: "transparent" },
              }}
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </IconButton>
            <IconButton
              component="a"
              href="https://www.instagram.com/mindh_labiith/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="MInDH Lab on Instagram"
              size="small"
              sx={{
                color: "text.secondary",
                "&:hover": { color: "primary.main", backgroundColor: "transparent" },
              }}
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
              </svg>
            </IconButton>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
