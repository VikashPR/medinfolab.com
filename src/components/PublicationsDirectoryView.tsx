"use client";

import { Fragment, useMemo, useState } from "react";
import Link from "next/link";
import {
  Box,
  Collapse,
  Container,
  FormControl,
  InputLabel,
  MenuItem,
  Pagination,
  Select,
  Stack,
  Tab,
  Tabs,
  TextField,
  Typography,
} from "@mui/material";
import type { NormalizedPublication } from "@/lib/publications";
import { PublicationLinkLabel } from "@/components/PublicationLinkLabel";
import { HighlightedAuthors, PaperThumbnail } from "@/components/PaperThumbnail";

const pageSize = 12;

type TabValue = "all" | "publications" | "patents";

export function PublicationsDirectoryView({
  items,
  initialTab = "all",
}: {
  items: NormalizedPublication[];
  initialTab?: TabValue;
}) {
  const [page, setPage] = useState(1);
  const [tab, setTab] = useState<TabValue>(initialTab);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [yearFilter, setYearFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [copyError, setCopyError] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const pubCount = useMemo(() => items.filter((i) => !i.isPatent).length, [items]);
  const patentCount = useMemo(() => items.filter((i) => i.isPatent).length, [items]);

  const years = useMemo(
    () => [...new Set(items.map((x) => x.year))].sort((a, b) => b - a),
    [items],
  );

  const types = useMemo(
    () => [...new Set(items
      .filter((item) => tab === "all" || item.isPatent === (tab === "patents"))
      .map((item) => item.type))].sort(),
    [items, tab],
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

  const pageCount = Math.ceil(filtered.length / pageSize);
  const activePage = Math.min(page, pageCount || 1);
  const start = (activePage - 1) * pageSize;

  const handleCopyCitation = async (item: NormalizedPublication) => {
    const text =
      item.bibtex ||
      `${item.authors}. ${item.title}. ${item.venue}${item.year ? ` (${item.year})` : ""}.`;
    try {
      setCopyError(null);
      await navigator.clipboard.writeText(text);
      setCopiedId(item.id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === item.id ? null : prev));
      }, 2000);
    } catch {
      setCopyError(item.id);
    }
  };

  return (
    <Box
      component="main"
      sx={{
        py: "var(--section-space)",
        backgroundColor: "var(--bg)",
      }}
    >
      <Container maxWidth={false} disableGutters className="site-container">
        <Box sx={{ mb: { xs: 3, md: 4 } }}>
          <Link href="/#publications" className="more back-link">
            <svg
              viewBox="0 0 16 10"
              aria-hidden="true"
              style={{ transform: "rotate(180deg)" }}
            >
              <path d="M1 5h13M10 1l4.5 4L10 9" />
            </svg>
            Back
          </Link>

          <Box sx={{ mt: 2 }}>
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
        </Box>

        <Box sx={{ borderBottom: "1px solid var(--line)", mb: 3.5 }}>
          <Tabs
            value={tab}
            onChange={(_, val: TabValue) => {
              setTab(val);
              setTypeFilter("all");
              setPage(1);
            }}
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
                minWidth: 0,
                mr: { xs: 2, sm: 3.5 },
                "&:last-child": { mr: 0 },
                "&.Mui-selected": {
                  color: "#BD1E3C",
                  fontWeight: 600,
                },
              },
            }}
          >
            <Tab label={<span>All<Box component="span" sx={{ display: { xs: "none", sm: "inline" } }}> ({items.length})</Box></span>} value="all" />
            <Tab label={<span>Publications<Box component="span" sx={{ display: { xs: "none", sm: "inline" } }}> ({pubCount})</Box></span>} value="publications" />
            <Tab label={<span>Patents<Box component="span" sx={{ display: { xs: "none", sm: "inline" } }}> ({patentCount})</Box></span>} value="patents" />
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
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            sx={{
              backgroundColor: "#FFFFFF",
              "& .MuiOutlinedInput-root": {
                borderRadius: "var(--radius-control)",
                fontFamily: "var(--sans)",
              },
            }}
          />

          <FormControl size="small" sx={{ backgroundColor: "#FFFFFF" }}>
            <InputLabel id="pub-type-label">Type</InputLabel>
            <Select
              disabled={tab === "patents"}
              labelId="pub-type-label"
              label="Type"
              value={typeFilter}
              onChange={(e) => { setTypeFilter(e.target.value); setPage(1); }}
              sx={{ borderRadius: "var(--radius-control)", fontFamily: "var(--sans)" }}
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
              onChange={(e) => { setYearFilter(e.target.value); setPage(1); }}
              sx={{ borderRadius: "var(--radius-control)", fontFamily: "var(--sans)" }}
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
              onChange={(e) => { setSortOrder(e.target.value as "newest" | "oldest"); setPage(1); }}
              sx={{ borderRadius: "var(--radius-control)", fontFamily: "var(--sans)" }}
            >
              <MenuItem value="newest">Newest first</MenuItem>
              <MenuItem value="oldest">Oldest first</MenuItem>
            </Select>
          </FormControl>
        </Box>

        <Typography
          id="publication-results"
          tabIndex={-1}
          aria-live="polite"
          sx={{
            scrollMarginTop: "var(--header-offset)",
            fontFamily: "var(--sans)",
            fontSize: "0.88rem",
            color: "var(--soft)",
            pb: 1.5,
            borderBottom: "1px solid var(--line)",
          }}
        >
          {filtered.length ? `Showing ${start + 1}–${Math.min(start + pageSize, filtered.length)} of ${filtered.length} entries` : "0 entries"}
        </Typography>

        {filtered.length === 0 ? (
          <Box sx={{ py: 6 }}>
            <Typography sx={{ color: "var(--soft)", fontFamily: "var(--sans)" }}>
              No matching publications or patents found.
            </Typography>
          </Box>
        ) : (
          <Box>
            {filtered.slice(start, start + pageSize).map((item) => {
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
                links.push({ key: "pdf", label: "PDF", href: item.pdfUrl });
              }
              if (item.doi) {
                links.push({
                  key: "doi",
                  label: "DOI",
                  href: `https://doi.org/${item.doi}`,
                });
              } else if (item.url) {
                links.push({ key: "paper", label: "Paper", href: item.url });
              }
              if (item.abstract) {
                links.push({
                  key: "abstract",
                  label: isExpanded ? "Hide abstract" : "Abstract",
                  onClick: () => setExpandedId(isExpanded ? null : item.id),
                });
              }
              links.push({
                key: "bibtex",
                label:
                  copiedId === item.id
                    ? "Copied"
                    : item.bibtex
                      ? "BibTeX"
                      : "Copy citation",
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
                              <PublicationLinkLabel label={act.label} />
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

                    {copyError === item.id && (
                      <TextField
                        label="Select and copy this citation"
                        fullWidth
                        multiline
                        value={item.bibtex || `${item.authors}. ${item.title}. ${item.venue} (${item.year}).`}
                        slotProps={{ input: { readOnly: true } }}
                        sx={{ mt: 2 }}
                        onFocus={(event) => event.target.select()}
                      />
                    )}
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
            {pageCount > 1 && (
              <Pagination
                aria-label="Publication pages"
                count={pageCount}
                page={activePage}
                siblingCount={0}
                color="primary"
                shape="rounded"
                sx={{ mt: 3, "& ul": { justifyContent: "center" } }}
                onChange={(_, nextPage) => {
                  setPage(nextPage);
                  document.getElementById("publication-results")?.focus();
                }}
              />
            )}
          </Box>
        )}
      </Container>
    </Box>
  );
}
