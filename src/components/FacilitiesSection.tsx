"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Box,
  Button,
  Container,
  Stack,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";
import { SectionHeading } from "@/components/SectionHeading";
import type { Facility } from "@/lib/content";

const INITIAL_LIMIT = 8;
const ALL_CATEGORY = "All equipment";

function getFacilitySlug(item: Facility): string {
  if (item.slug) return item.slug;
  return (item.name || item.id)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function FacilitiesSection({
  initialFacilities = [],
}: {
  initialFacilities?: Facility[];
}) {
  const [items, setItems] = useState<Facility[]>(initialFacilities);

  useEffect(() => {
    if (initialFacilities.length > 0) return;
    let active = true;
    fetch("/api/facilities", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active) return;
        if (data?.success && Array.isArray(data.facilities)) {
          setItems(data.facilities);
        }
      })
      .catch((err) => {
        console.warn("Could not refresh facilities from /api/facilities:", err);
      });

    return () => {
      active = false;
    };
  }, [initialFacilities.length]);

  const sourceItems = useMemo(() => {
    return [...items]
      .filter((item) => item.published !== false)
      .sort(
        (a, b) =>
          (a.order ?? a.orderIndex ?? 999) - (b.order ?? b.orderIndex ?? 999),
      );
  }, [items]);

  const categories = useMemo(() => {
    const seen = new Set<string>();
    for (const item of sourceItems) {
      const cat = (item.category || "").trim();
      if (cat) seen.add(cat);
    }
    return [ALL_CATEGORY, ...Array.from(seen)];
  }, [sourceItems]);

  const [selectedCategory, setSelectedCategory] = useState<string>(ALL_CATEGORY);
  const [limit, setLimit] = useState<number>(INITIAL_LIMIT);

  const filteredItems = useMemo(() => {
    if (selectedCategory === ALL_CATEGORY) return sourceItems;
    return sourceItems.filter(
      (item) => (item.category || "").trim() === selectedCategory,
    );
  }, [sourceItems, selectedCategory]);

  const visibleItems = useMemo(() => {
    return filteredItems.slice(0, limit);
  }, [filteredItems, limit]);

  const handleCategoryChange = (_: unknown, nextCategory: string) => {
    setSelectedCategory(nextCategory);
    setLimit(nextCategory === ALL_CATEGORY ? INITIAL_LIMIT : sourceItems.length);
  };

  return (
    <Box component="section" className="sec" id="facilities">
      <Container
        maxWidth={false}
        sx={{
          maxWidth: "1240px",
          px: { xs: "20px", sm: "32px", md: "48px" },
        }}
      >
        <Stack
          direction="row"
          sx={{
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: 2,
            flexWrap: "wrap",
          }}
        >
          <SectionHeading className="big2 faculty-editorial-heading research-title">
            Facilities
          </SectionHeading>
          <Link className="more" href="/facilities">
            Explore all facilities
            <svg viewBox="0 0 16 10" aria-hidden="true">
              <path d="M1 5h13M10 1l4.5 4L10 9" />
            </svg>
          </Link>
        </Stack>

        <Box sx={{ borderBottom: 1, borderColor: "divider", mt: 3 }}>
          <Tabs
            value={selectedCategory}
            onChange={handleCategoryChange}
            variant="scrollable"
            scrollButtons="auto"
            aria-label="Equipment categories"
            textColor="primary"
            indicatorColor="primary"
            sx={{
              minHeight: 44,
              "& .MuiTabs-indicator": {
                height: 2,
              },
              "& .MuiTab-root": {
                minHeight: 44,
                minWidth: "auto",
                px: 0,
                mr: 3,
                py: 1,
                border: 0,
                borderRadius: 0,
                backgroundColor: "transparent",
                fontSize: "0.95rem",
                fontWeight: 500,
                textTransform: "none",
                color: "text.secondary",
                "&.Mui-selected": {
                  color: "primary.main",
                  fontWeight: 600,
                },
              },
            }}
          >
            {categories.map((category) => (
              <Tab
                key={category}
                label={category}
                value={category}
                disableRipple
              />
            ))}
          </Tabs>
        </Box>

        <Typography
          aria-live="polite"
          sx={{
            fontSize: "0.875rem",
            color: "text.secondary",
            mt: 1.75,
          }}
        >
          Showing {visibleItems.length} of {filteredItems.length} equipment records
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, minmax(0, 1fr))",
              md: "repeat(4, minmax(0, 1fr))",
            },
            columnGap: "28px",
          }}
        >
          {visibleItems.map((item) => {
            const slug = getFacilitySlug(item);
            return (
              <Box
                key={item.id}
                component={Link}
                href={`/facilities#${slug}`}
                sx={{
                  display: "block",
                  py: 3,
                  borderBottom: 1,
                  borderColor: "divider",
                  minWidth: 0,
                  textDecoration: "none",
                  color: "inherit",
                  "&:hover h3": {
                    color: "primary.main",
                    textDecoration: "underline",
                    textUnderlineOffset: "3px",
                  },
                }}
              >
                {item.imageUrl ? (
                  <Box
                    component="img"
                    src={item.imageUrl}
                    alt={item.name}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).style.display = "none";
                    }}
                    sx={{
                      width: "100%",
                      height: { xs: 180, sm: 150 },
                      objectFit: "contain",
                      display: "block",
                      backgroundColor: "#FFFFFF",
                      mb: 2,
                      borderRadius: "8px !important",
                    }}
                  />
                ) : null}
                <Typography
                  component="h3"
                  sx={{
                    fontSize: "1.06rem",
                    lineHeight: 1.35,
                    fontWeight: 600,
                    mb: 0.625,
                    color: "text.primary",
                    transition: "color 0.15s ease",
                  }}
                >
                  {item.name}
                </Typography>
                <Typography
                  sx={{
                    fontSize: "0.875rem",
                    color: "text.secondary",
                  }}
                >
                  {item.category}
                </Typography>
              </Box>
            );
          })}
        </Box>

        {visibleItems.length < filteredItems.length && (
          <Box sx={{ display: "flex", justifyContent: "center", mt: 3.5 }}>
            <Button
              variant="outlined"
              onClick={() => setLimit((prev) => prev + INITIAL_LIMIT)}
              sx={{
                borderRadius: "8px",
                borderColor: "divider",
                color: "text.primary",
                px: 2.5,
                py: 1,
                fontWeight: 500,
                "&:hover": {
                  borderColor: "primary.main",
                  color: "primary.main",
                  backgroundColor: "transparent",
                },
              }}
            >
              Show more equipment
            </Button>
          </Box>
        )}
      </Container>
    </Box>
  );
}
