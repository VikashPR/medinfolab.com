"use client";

import { Fragment, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Box,
  Collapse,
  Container,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Tab,
  Tabs,
  TextField,
  Typography,
} from "@mui/material";
import type { Publication as ContentPublication } from "@/lib/content";
import fallbackData from "@/data/publications.json";
import {
  mergeWithPatents,
  normalizeContentPublication,
  normalizeFallbackJsonPublication,
  type NormalizedPublication,
} from "@/lib/publications";
import { HighlightedAuthors, PaperThumbnail } from "@/components/PaperThumbnail";

type TabValue = "all" | "publications" | "patents";

export function PublicationsDirectoryView({
  initialPublications = [],
  initialTab = "all",
}: {
  initialPublications?: ContentPublication[];
  initialTab?: TabValue;
}) {
  const [items, setItems] = useState<NormalizedPublication[]>(() =>
    mergeWithPatents(
      initialPublications.length > 0
        ? initialPublications.map(normalizeContentPublication)
        : (fallbackData as Array<{
            id: string;
            year: number;
            type: string;
            citation: string;
            doi?: string;
          }>).map(normalizeFallbackJsonPublication),
    ),
  );
  const [tab, setTab] = useState<TabValue>(initialTab);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [yearFilter, setYearFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/publications", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active) return;
        if (
          data?.success &&
          Array.isArray(data.publications) &&
          data.publications.length > 0
        ) {
          setItems(
            mergeWithPatents(data.publications.map(normalizeContentPublication)),
          );
        }
      })
      .catch((err) => {
        console.warn("Could not refresh publications from /api/publications:", err);
      });

    return () => {
      active = false;
    };
  }, []);

  const pubCount = useMemo(() => items.filter((i) => !i.isPatent).length, [items]);
  const patentCount = useMemo(() => items.filter((i) => i.isPatent).length, [items]);

  const years = useMemo(
    () => [...new Set(items.map((x) => x.year))].sort((a, b) => b - a),
    [items],
  );

  const types = useMemo(
    () => [...new Set(items.map((x) => x.type))].sort(),
    [items],
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items
      .filter((item) => {
        if (tab === "publications" && item.isPatent) return false;
        if (tab === "patents" && !item.isPatent) return false;
        if (typeFilter !== "all" && item.type !== typeFilter) return false;
        if (yearFilter !== "all" && String(item.year) !== yearFilter) return false;
        if (!q) return true;
        return `${item.title} ${item.authors} ${item.venue} ${item.year} ${item.type}`
          .toLowerCase()
          .includes(q);
      })
      .sort((a, b) =>
        sortOrder === "newest" ? b.year - a.year : a.year - b.year,
      );
  }, [items, tab, typeFilter, yearFilter, search, sortOrder]);

  const handleCopyCitation = async (item: NormalizedPublication) => {
    const text =
      item.bibtex ||
      `${item.authors}. ${item.title}. ${item.venue}${item.year ? ` (${item.year})` : ""}.`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(item.id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === item.id ? null : prev));
      }, 2000);
    } catch {
      // Clipboard unavailable
    }
  };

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
        <Box sx={{ mb: 4 }}>
          <Link href="/#publications" className="more" style={{ marginBottom: 20 }}>
            <svg
              viewBox="0 0 16 10"
              aria-hidden="true"
              style={{ transform: "rotate(180deg)" }}
            >
              <path d="M1 5h13M10 1l4.5 4L10 9" />
            </svg>
            Back
          </Link>

          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={2}
            sx={{
              mt: 2.5,
              justifyContent: "space-between",
              alignItems: { xs: "flex-start", md: "flex-end" },
            }}
          >
            <Box>
              <Typography
                component="h1"
                sx={{
                  fontFamily: "var(--sans)",
                  fontWeight: 500,
                  fontSize: "clamp(2.2rem, 4.6vw, 3.5rem)",
                  lineHeight: 1.05,
                  letterSpacing: "-0.03em",
                  color: "#BD1E3C",
                }}
              >
                Publications &amp; Patents
              </Typography>
              <Typography
                sx={{
                  fontFamily: "var(--sans)",
                  mt: 1.5,
                  fontSize: "0.98rem",
                  color: "var(--soft)",
                }}
              >
                {pubCount} Publications · {patentCount}{" "}
                {patentCount === 1 ? "Patent" : "Patents"}
              </Typography>
            </Box>

            <a
              href="https://scholar.google.com/citations?user=Bja-JAwAAAAJ"
              target="_blank"
              rel="noopener noreferrer"
              className="more"
            >
              Google Scholar
              <svg viewBox="0 0 16 10" aria-hidden="true">
                <path d="M1 5h13M10 1l4.5 4L10 9" />
              </svg>
            </a>
          </Stack>
        </Box>

        <Box sx={{ borderBottom: "1px solid var(--line)", mb: 3.5 }}>
          <Tabs
            value={tab}
            onChange={(_, val: TabValue) => setTab(val)}
            aria-label="Filter by Publications or Patents"
            sx={{
              minHeight: 44,
              "& .MuiTabs-indicator": {
                backgroundColor: "#BD1E3C",
                height: 2,
              },
              "& .MuiTab-root": {
                fontFamily: "var(--sans)",
                textTransform: "none",
                fontWeight: 500,
                fontSize: "0.98rem",
                color: "var(--soft)",
                minHeight: 44,
                px: 0,
                mr: 3.5,
                "&.Mui-selected": {
                  color: "#BD1E3C",
                  fontWeight: 600,
                },
              },
            }}
          >
            <Tab label={`All (${items.length})`} value="all" />
            <Tab label={`Publications (${pubCount})`} value="publications" />
            <Tab label={`Patents (${patentCount})`} value="patents" />
          </Tabs>
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "minmax(0, 2fr) minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1fr)",
            },
            gap: 2,
            mb: 4,
          }}
        >
          <TextField
            size="small"
            label="Search title, author, or venue"
            variant="outlined"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            sx={{
              backgroundColor: "#FFFFFF",
              "& .MuiOutlinedInput-root": {
                borderRadius: "8px",
                fontFamily: "var(--sans)",
              },
            }}
          />

          <FormControl size="small" sx={{ backgroundColor: "#FFFFFF" }}>
            <InputLabel id="pub-type-label">Type</InputLabel>
            <Select
              labelId="pub-type-label"
              label="Type"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              sx={{ borderRadius: "8px", fontFamily: "var(--sans)" }}
            >
              <MenuItem value="all">All types</MenuItem>
              {types.map((t) => (
                <MenuItem key={t} value={t}>
                  {t}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl size="small" sx={{ backgroundColor: "#FFFFFF" }}>
            <InputLabel id="pub-year-label">Year</InputLabel>
            <Select
              labelId="pub-year-label"
              label="Year"
              value={yearFilter}
              onChange={(e) => setYearFilter(e.target.value)}
              sx={{ borderRadius: "8px", fontFamily: "var(--sans)" }}
            >
              <MenuItem value="all">All years</MenuItem>
              {years.map((y) => (
                <MenuItem key={y} value={String(y)}>
                  {y}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl size="small" sx={{ backgroundColor: "#FFFFFF" }}>
            <InputLabel id="pub-sort-label">Sort</InputLabel>
            <Select
              labelId="pub-sort-label"
              label="Sort"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as "newest" | "oldest")}
              sx={{ borderRadius: "8px", fontFamily: "var(--sans)" }}
            >
              <MenuItem value="newest">Newest first</MenuItem>
              <MenuItem value="oldest">Oldest first</MenuItem>
            </Select>
          </FormControl>
        </Box>

        <Typography
          sx={{
            fontFamily: "var(--sans)",
            fontSize: "0.88rem",
            color: "var(--soft)",
            pb: 1.5,
            borderBottom: "1px solid var(--line)",
          }}
        >
          Showing {filtered.length} of {items.length} entries
        </Typography>

        {filtered.length === 0 ? (
          <Box sx={{ py: 6 }}>
            <Typography sx={{ color: "var(--soft)", fontFamily: "var(--sans)" }}>
              No matching publications or patents found.
            </Typography>
          </Box>
        ) : (
          <Box>
            {filtered.map((item) => {
              const href = item.doi ? `https://doi.org/${item.doi}` : item.url;
              const isExpanded = expandedId === item.id;
              const venueLine = [
                item.venue,
                item.type === "Preprint" ? "Preprint" : "",
                String(item.year),
              ]
                .filter(Boolean)
                .join(" ");

              const links: Array<{
                key: string;
                label: string;
                href?: string;
                onClick?: () => void;
              }> = [];

              if (item.pdfUrl) {
                links.push({ key: "pdf", label: "pdf", href: item.pdfUrl });
              }
              if (item.doi) {
                links.push({
                  key: "doi",
                  label: "doi",
                  href: `https://doi.org/${item.doi}`,
                });
              } else if (item.url) {
                links.push({ key: "paper", label: "paper", href: item.url });
              }
              if (item.abstract) {
                links.push({
                  key: "abstract",
                  label: isExpanded ? "hide abstract" : "abstract",
                  onClick: () => setExpandedId(isExpanded ? null : item.id),
                });
              }
              links.push({
                key: "bibtex",
                label:
                  copiedId === item.id
                    ? "copied"
                    : item.bibtex
                    ? "bibtex"
                    : "cite",
                onClick: () => handleCopyCitation(item),
              });

              return (
                <article className="pub-zitnik-row" key={item.id}>
                  <PaperThumbnail
                    title={item.title}
                    venue={item.venue}
                    year={item.year}
                    thumbnailUrl={item.thumbnailUrl}
                    isPatent={item.isPatent}
                  />

                  <div className="pub-zitnik-body">
                    <h2 className="pub-zitnik-title">
                      {href ? (
                        <a href={href} target="_blank" rel="noopener noreferrer">
                          {item.title}
                        </a>
                      ) : (
                        item.title
                      )}
                    </h2>

                    <p className="pub-zitnik-authors">
                      <HighlightedAuthors authors={item.authors} />
                    </p>

                    {venueLine && (
                      <p className="pub-zitnik-venue">{venueLine}</p>
                    )}

                    <div className="pub-zitnik-links">
                      {links.map((act, idx) => (
                        <Fragment key={act.key}>
                          {idx > 0 && <span className="pub-pipe">|</span>}
                          {act.href ? (
                            <a
                              href={act.href}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {act.label}
                            </a>
                          ) : (
                            <button
                              type="button"
                              className="pub-zitnik-btn"
                              onClick={act.onClick}
                            >
                              {act.label}
                            </button>
                          )}
                        </Fragment>
                      ))}
                    </div>

                    {item.abstract && (
                      <Collapse in={isExpanded}>
                        <Typography
                          sx={{
                            fontFamily: "var(--sans)",
                            mt: 1.5,
                            pl: 2,
                            borderLeft: "2px solid var(--line)",
                            fontSize: "0.92rem",
                            lineHeight: 1.65,
                            color: "var(--soft)",
                          }}
                        >
                          {item.abstract}
                        </Typography>
                      </Collapse>
                    )}
                  </div>
                </article>
              );
            })}
          </Box>
        )}
      </Container>
    </Box>
  );
}
