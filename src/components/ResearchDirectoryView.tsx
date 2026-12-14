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
import type { Publication } from "@/lib/content";
import { ResearchSvg } from "@/components/ResearchSvg";
import { researchTopics } from "@/lib/research";

type FeaturedPaper = Pick<Publication, "id" | "title" | "authors" | "url" | "year">;

function RelatedWork({ paper }: { paper?: FeaturedPaper }) {
  if (!paper) return null;
  return (
    <Box sx={{ mt: 2.5 }}>
      <Typography variant="caption" sx={{ color: "text.secondary", fontWeight: 600 }}>
        Selected publication · {paper.year}
      </Typography>
      <Typography
        component="a"
        href={paper.url}
        target="_blank"
        rel="noopener noreferrer"
        variant="body2"
        sx={{
          display: "block",
          mt: 0.5,
          fontWeight: 600,
          "&&": { color: "primary.dark" },
          "&:hover": { textDecoration: "underline" },
        }}
      >
        {paper.title}{"\u00a0"}<span aria-hidden="true">↗</span>
      </Typography>
      <Typography variant="body2" sx={{ color: "text.secondary", mt: 0.5 }}>
        {Array.isArray(paper.authors) ? paper.authors.join(", ") : paper.authors}
      </Typography>
    </Box>
  );
}

export function ResearchDirectoryView({ featured }: { featured: FeaturedPaper[] }) {
  return (
    <Box
      component="main"
      sx={{
        py: "var(--section-space)",
        backgroundColor: "background.default",
      }}
    >
      <Container maxWidth={false} disableGutters className="site-container">
        <Box sx={{ mb: { xs: 3, md: 4 } }}>
          <Link href="/#research" className="more back-link">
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
              color: "primary.main",
              mt: 2,
            }}
          >
            Research Areas
          </Typography>
        </Box>

        <Stack spacing={3}>
          {researchTopics.map((item) => (
            <Card
              key={item.slug}
              id={item.slug}
              elevation={0}
              sx={{
                position: "relative",
                scrollMarginTop: "104px",
                borderRadius: "var(--radius-surface)",
                border: 1,
                borderColor: "divider",
                backgroundColor: "background.paper",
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
                {item.legacySlug && item.legacySlug !== item.slug && (
                  <Box
                    id={item.legacySlug}
                    sx={{ position: "absolute", top: 0, scrollMarginTop: "104px" }}
                  />
                )}
                <Box
                  sx={{
                    backgroundColor: "background.paper",
                    borderRight: { md: "1px solid var(--line)" },
                    borderBottom: { xs: "1px solid var(--line)", md: "none" },
                    p: { xs: 2, md: 3 },
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Box sx={{ width: "100%" }}>
                    <ResearchSvg slug={item.slug} />
                  </Box>
                </Box>

                <CardContent
                  sx={{
                    p: { xs: 3, md: 4.5 },
                  }}
                >
                  <Typography
                    component="h2"
                    sx={{
                      fontWeight: 600,
                      fontSize: { xs: "1.3rem", md: "1.55rem" },
                      letterSpacing: "-0.02em",
                      lineHeight: 1.25,
                      color: "text.primary",
                    }}
                  >
                    {item.title}
                  </Typography>

                  <Typography
                    sx={{
                      mt: 1.5,
                      fontSize: "1rem",
                      lineHeight: 1.65,
                      color: "text.secondary",
                      maxWidth: "56ch",
                    }}
                  >
                    {item.description}
                  </Typography>
                  <RelatedWork paper={featured.find((paper) => paper.id === item.publicationId)} />
                </CardContent>
              </Box>
            </Card>
          ))}
        </Stack>
      </Container>
    </Box>
  );
}
