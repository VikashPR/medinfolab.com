"use client";

import Link from "next/link";
import { Box, Container, Divider, Stack, Typography } from "@mui/material";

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
                { href: "/#join", label: "Join" },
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

        <Box sx={{ pt: 3 }}>
          <Typography variant="caption" sx={{ color: "text.secondary" }}>
            © 2026 MINDH Lab, IIT Hyderabad
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
