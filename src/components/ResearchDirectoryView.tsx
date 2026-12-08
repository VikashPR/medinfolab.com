"use client";

import Link from "next/link";
import {
  Box,
  Card,
  CardContent,
  Container,
  Stack,
  Typography,
} from "@mui/material";
import type { ResearchArea } from "@/lib/content";
import { ResearchSvg } from "@/components/ResearchSvg";
import {
  CORE_RESEARCH_PILLARS,
  CORE_RESEARCH_TITLES,
  slugifyResearchTitle,
} from "@/lib/research";

interface UnifiedResearchItem {
  slug: string;
  title: string;
  body: string;
  isCore: boolean;
  imageUrl?: string;
}

export function ResearchDirectoryView({
  initialResearch = [],
}: {
  initialResearch?: ResearchArea[];
}) {
  const visibleFirestore = initialResearch
    .filter((a) => a.published !== false)
    .filter((a) => !CORE_RESEARCH_TITLES.has((a.title || "").trim().toLowerCase()))
    .sort(
      (a, b) =>
        (a.order ?? a.orderIndex ?? 999) - (b.order ?? b.orderIndex ?? 999),
    );

  const allItems: UnifiedResearchItem[] = [
    ...CORE_RESEARCH_PILLARS.map((pillar) => ({
      slug: pillar.slug,
      title: pillar.title,
      body: pillar.description,
      isCore: true,
    })),
    ...visibleFirestore.map((area) => ({
      slug: area.slug || slugifyResearchTitle(area.title) || area.id,
      title: area.title,
      body: area.description || area.summary || "",
      isCore: false,
      imageUrl: area.imageUrl,
    })),
  ];

  return (
    <Box
      component="main"
      sx={{
        py: { xs: 5, md: 8 },
        backgroundColor: "var(--bg)",
      }}
    >
      <Container
        maxWidth={false}
        sx={{
          maxWidth: "1240px",
          px: { xs: "20px", sm: "32px", md: "48px" },
        }}
      >
        <Box sx={{ mb: { xs: 4, md: 6 } }}>
          <Link href="/#research" className="more" style={{ marginBottom: 20 }}>
            <svg
              viewBox="0 0 16 10"
              aria-hidden="true"
              style={{ transform: "rotate(180deg)" }}
            >
              <path d="M1 5h13M10 1l4.5 4L10 9" />
            </svg>
            Back
          </Link>

          <Typography
            component="h1"
            sx={{
              fontFamily: "var(--sans)",
              fontWeight: 500,
              fontSize: "clamp(2.2rem, 4.6vw, 3.5rem)",
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: "#BD1E3C",
              mt: 2.5,
            }}
          >
            Research Areas
          </Typography>
        </Box>

        <Stack spacing={3}>
          {allItems.map((item) => (
            <Card
              key={item.slug}
              id={item.slug}
              elevation={0}
              sx={{
                scrollMarginTop: "104px",
                borderRadius: "20px",
                border: "1px solid var(--line)",
                backgroundColor: "#FFFFFF",
                overflow: "hidden",
              }}
            >
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", md: "420px 1fr" },
                  alignItems: "center",
                }}
              >
                <Box
                  sx={{
                    backgroundColor: item.isCore ? "#F7F9FA" : "#FFFFFF",
                    borderRight: { md: "1px solid var(--line)" },
                    borderBottom: { xs: "1px solid var(--line)", md: "none" },
                    p: { xs: 2, md: 3 },
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {item.isCore ? (
                    <Box sx={{ width: "100%" }}>
                      <ResearchSvg slug={item.slug} />
                    </Box>
                  ) : item.imageUrl ? (
                    <Box
                      component="img"
                      src={item.imageUrl}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      sx={{
                        width: "100%",
                        maxHeight: 260,
                        objectFit: "contain",
                        display: "block",
                      }}
                    />
                  ) : null}
                </Box>

                <CardContent
                  sx={{
                    p: { xs: 3, md: 4.5 },
                  }}
                >
                  <Typography
                    component="h2"
                    sx={{
                      fontFamily: "var(--sans)",
                      fontWeight: 600,
                      fontSize: { xs: "1.3rem", md: "1.55rem" },
                      letterSpacing: "-0.02em",
                      lineHeight: 1.25,
                      color: "var(--ink)",
                    }}
                  >
                    {item.title}
                  </Typography>

                  <Typography
                    sx={{
                      fontFamily: "var(--sans)",
                      mt: 1.5,
                      fontSize: "1rem",
                      lineHeight: 1.65,
                      color: "var(--soft)",
                      maxWidth: "56ch",
                    }}
                  >
                    {item.body}
                  </Typography>
                </CardContent>
              </Box>
            </Card>
          ))}
        </Stack>
      </Container>
    </Box>
  );
}
