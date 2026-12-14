"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Box,
  Card,
  CardContent,
  Container,
  IconButton,
  InputAdornment,
  MenuItem,
  Stack,
  Tab,
  Tabs,
  TextField,
  Typography,
} from "@mui/material";
import type { Facility } from "@/lib/content";

const ALL_CATEGORY = "All equipment";

function getFacilitySlug(item: Facility): string {
  if (item.slug) return item.slug;
  return (item.name || item.id)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function getTabId(category: string): string {
  return `facilities-tab-${category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}

export function FacilitiesDirectoryView({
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

  const allItems = useMemo(() => {
    return [...items]
      .filter((item) => item.published !== false)
      .sort(
        (a, b) =>
          (a.order ?? a.orderIndex ?? 999) - (b.order ?? b.orderIndex ?? 999),
      );
  }, [items]);

  const categories = useMemo(() => {
    const seen = new Set<string>();
    for (const item of allItems) {
      const cat = (item.category || "").trim();
      if (cat) seen.add(cat);
    }
    return [ALL_CATEGORY, ...Array.from(seen)];
  }, [allItems]);

  const [selectedCategory, setSelectedCategory] = useState<string>(ALL_CATEGORY);
  const [search, setSearch] = useState("");

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allItems.filter((item) => {
      if (
        selectedCategory !== ALL_CATEGORY &&
        (item.category || "").trim() !== selectedCategory
      ) {
        return false;
      }
      if (!q) return true;
      return `${item.name} ${item.category} ${item.summary} ${item.availability || ""}`
        .toLowerCase()
        .includes(q);
    });
  }, [allItems, selectedCategory, search]);

  return (
    <Box
      component="main"
      sx={{
        py: "var(--section-space)",
        backgroundColor: "background.default",
        flex: 1,
      }}
    >
      <Container maxWidth={false} disableGutters className="site-container">
        <Box sx={{ mb: { xs: 3, md: 4 } }}>
          <Link href="/" className="more back-link">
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
              textAlign: "left",
              mt: 2,
            }}
          >
            Facilities
          </Typography>
        </Box>

        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={{ xs: 2, md: 3 }}
          sx={{
            alignItems: { xs: "stretch", md: "flex-end" },
            justifyContent: "space-between",
            borderBottom: 1,
            borderColor: "divider",
            pb: { xs: 2, md: 0 },
            mb: 2.5,
          }}
        >
          <TextField
            select
            size="small"
            label="Equipment category"
            value={selectedCategory}
            onChange={(event) => setSelectedCategory(event.target.value)}
            sx={{ display: { xs: "flex", md: "none" }, "& .MuiOutlinedInput-root": { borderRadius: "var(--radius-control)" } }}
          >
            {categories.map((category) => <MenuItem key={category} value={category}>{category}</MenuItem>)}
          </TextField>
          <Tabs
            value={selectedCategory}
            onChange={(_, val: string) => setSelectedCategory(val)}
            variant="scrollable"
            scrollButtons="auto"
            aria-label="Filter facilities by category"
            textColor="primary"
            indicatorColor="primary"
            sx={{
              display: { xs: "none", md: "flex" },
              minWidth: 0,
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
                id={getTabId(category)}
                aria-controls="facilities-tabpanel"
                label={category}
                value={category}
                disableRipple
              />
            ))}
          </Tabs>

          <TextField
            size="small"
            variant="outlined"
            placeholder="Search equipment"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            slotProps={{
              htmlInput: {
                "aria-label": "Search facilities",
              },
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                      style={{ color: "#4A5B6B" }}
                    >
                      <circle cx="11" cy="11" r="7" />
                      <path d="M20 20l-3.5-3.5" />
                    </svg>
                  </InputAdornment>
                ),
                endAdornment: search ? (
                  <InputAdornment position="end">
                    <IconButton
                      size="small"
                      aria-label="Clear search"
                      onClick={() => setSearch("")}
                      edge="end"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        width="16"
                        height="16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        aria-hidden="true"
                      >
                        <path d="M6 6l12 12M18 6L6 18" />
                      </svg>
                    </IconButton>
                  </InputAdornment>
                ) : null,
              },
            }}
            sx={{
              minWidth: { md: 280 },
              mb: { md: 1 },
              "& .MuiOutlinedInput-root": {
                borderRadius: "var(--radius-control)",
                backgroundColor: "background.paper",
              },
            }}
          />
        </Stack>

        <Typography
          aria-live="polite"
          variant="body2"
          sx={{
            color: "text.secondary",
            mb: 3,
          }}
        >
          Showing {filteredItems.length} of {allItems.length} equipment records
        </Typography>

        <Box
          role="tabpanel"
          id="facilities-tabpanel"
          aria-labelledby={getTabId(selectedCategory)}
        >
          {filteredItems.length === 0 ? (
            <Typography sx={{ py: 4, color: "text.secondary" }}>
              No equipment matches your current filter.
            </Typography>
          ) : (
            <Stack spacing={2.5}>
              {filteredItems.map((item) => {
                const slug = getFacilitySlug(item);
                return (
                  <Card
                    key={item.id}
                    id={slug}
                    elevation={0}
                    sx={{
                      scrollMarginTop: "var(--header-offset, 104px)",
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
                        gridTemplateColumns: { xs: "1fr", md: "300px 1fr" },
                        alignItems: "stretch",
                      }}
                    >
                      <Box
                        sx={{
                          backgroundColor: "#FFFFFF",
                          borderRight: { md: "1px solid var(--line)" },
                          borderBottom: { xs: "1px solid var(--line)", md: "none" },
                          p: { xs: 2.5, md: 3 },
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          minHeight: { xs: 180, md: 210 },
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
                              (e.currentTarget as HTMLImageElement).style.display =
                                "none";
                            }}
                            sx={{
                              width: "100%",
                              maxHeight: 200,
                              objectFit: "contain",
                              display: "block",
                              borderRadius: "0 !important",
                            }}
                          />
                        ) : null}
                      </Box>

                      <CardContent
                        sx={{
                          p: { xs: 3, md: 4 },
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "center",
                        }}
                      >
                        {item.category && (
                          <Typography
                            variant="overline"
                            sx={{
                              color: "primary.main",
                              fontWeight: 700,
                              letterSpacing: "0.08em",
                              lineHeight: 1.4,
                              mb: 1,
                            }}
                          >
                            {item.category}
                          </Typography>
                        )}

                        <Typography
                          component="h2"
                          sx={{
                            fontWeight: 600,
                            fontSize: { xs: "1.2rem", md: "1.4rem" },
                            letterSpacing: "-0.02em",
                            lineHeight: 1.3,
                            color: "text.primary",
                          }}
                        >
                          {item.name}
                        </Typography>

                        <Typography
                          sx={{
                            mt: 1.25,
                            fontSize: "0.98rem",
                            lineHeight: 1.65,
                            color: "text.secondary",
                            maxWidth: "66ch",
                          }}
                        >
                          {item.summary}
                        </Typography>
                      </CardContent>
                    </Box>
                  </Card>
                );
              })}
            </Stack>
          )}
        </Box>
      </Container>
    </Box>
  );
}
