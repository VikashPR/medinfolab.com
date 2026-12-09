"use client";

import { Fragment, type ReactNode, useEffect, useMemo, useState } from "react";
import NextLink from "next/link";
import {
  Box,
  Container,
  Link as MuiLink,
  Stack,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";
import { SectionHeading } from "@/components/SectionHeading";
import type { Publication as ContentPublication } from "@/lib/content";
import fallbackData from "@/data/publications.json";
import {
  mergeWithPatents,
  normalizeContentPublication,
  normalizeFallbackJsonPublication,
  type NormalizedPublication,
} from "@/lib/publications";
import { HighlightedAuthors, PaperThumbnail } from "@/components/PaperThumbnail";

const PREVIEW_LIMIT = 6;

type TabKey = "publications" | "patents";

function a11yProps(tab: TabKey) {
  return {
    id: `publications-tab-${tab}`,
    "aria-controls": `publications-tabpanel-${tab}`,
  };
}

function TabPanel({
  children,
  value,
  tab,
}: {
  children: ReactNode;
  value: TabKey;
  tab: TabKey;
}) {
  const isActive = value === tab;
  return (
    <Box
      role="tabpanel"
      hidden={!isActive}
      id={`publications-tabpanel-${tab}`}
      aria-labelledby={`publications-tab-${tab}`}
    >
      {isActive ? children : null}
    </Box>
  );
}

function PublicationList({
  items,
  emptyMessage,
}: {
  items: NormalizedPublication[];
  emptyMessage: string;
}) {
  if (items.length === 0) {
    return (
      <Typography sx={{ py: 3.5, color: "text.secondary", fontSize: "0.96rem" }}>
        {emptyMessage}
      </Typography>
    );
  }

  return (
    <Stack divider={undefined}>
      {items.map((item) => {
        const href = item.doi ? `https://doi.org/${item.doi}` : item.url;
        const venueLine = [
          item.venue,
          item.type === "Preprint" ? "Preprint" : "",
          item.year ? String(item.year) : "",
        ]
          .filter(Boolean)
          .join(" ");

        const actionLinks: { label: string; url: string }[] = [];
        if (item.pdfUrl) {
          actionLinks.push({ label: "pdf", url: item.pdfUrl });
        }
        if (item.doi) {
          actionLinks.push({
            label: "doi",
            url: `https://doi.org/${item.doi}`,
          });
        } else if (item.url) {
          actionLinks.push({ label: "paper", url: item.url });
        }

        return (
          <Box
            component="article"
            key={item.id}
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "72px minmax(0, 1fr)",
                sm: "88px minmax(0, 1fr)",
              },
              gap: { xs: "14px", sm: "22px" },
              alignItems: "start",
              py: 2.5,
              borderBottom: 1,
              borderColor: "divider",
            }}
          >
            <PaperThumbnail
              title={item.title}
              venue={item.venue}
              year={item.year}
              thumbnailUrl={item.thumbnailUrl}
              isPatent={item.isPatent}
            />

            <Box sx={{ minWidth: 0 }}>
              <Typography
                component="h3"
                sx={{
                  m: 0,
                  fontFamily: "var(--serif)",
                  fontSize: "1.14rem",
                  fontWeight: 600,
                  lineHeight: 1.35,
                  color: "primary.dark",
                }}
              >
                {href ? (
                  <MuiLink
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    underline="hover"
                    color="inherit"
                  >
                    {item.title}
                  </MuiLink>
                ) : (
                  item.title
                )}
              </Typography>

              <Typography
                sx={{
                  mt: 0.5,
                  fontFamily: "var(--serif)",
                  fontSize: "0.96rem",
                  lineHeight: 1.5,
                  color: "#263746",
                }}
              >
                <HighlightedAuthors authors={item.authors} />
              </Typography>

              {venueLine && (
                <Typography
                  sx={{
                    mt: 0.5,
                    fontFamily: "var(--serif)",
                    fontStyle: "italic",
                    fontSize: "0.92rem",
                    color: "#65717d",
                  }}
                >
                  {venueLine}
                </Typography>
              )}

              {actionLinks.length > 0 && (
                <Stack
                  direction="row"
                  spacing={0.875}
                  sx={{
                    mt: 0.75,
                    alignItems: "center",
                    flexWrap: "wrap",
                    fontFamily: "var(--serif)",
                    fontSize: "0.92rem",
                    color: "primary.dark",
                  }}
                >
                  {actionLinks.map((link, idx) => (
                    <Fragment key={link.label}>
                      {idx > 0 && (
                        <Box component="span" sx={{ color: "#94a3b8" }}>
                          |
                        </Box>
                      )}
                      <MuiLink
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        underline="hover"
                        color="inherit"
                      >
                        {link.label}
                      </MuiLink>
                    </Fragment>
                  ))}
                </Stack>
              )}
            </Box>
          </Box>
        );
      })}
    </Stack>
  );
}

export function PublicationsSection({
  initialPublications = [],
  totalCount,
}: {
  initialPublications?: ContentPublication[];
  totalCount?: number;
}) {
  const [items, setItems] = useState<NormalizedPublication[]>(() =>
    mergeWithPatents(
      initialPublications.length > 0
        ? initialPublications.map(normalizeContentPublication)
        : (
            fallbackData as Array<{
              id: string;
              year: number;
              type: string;
              citation: string;
              doi?: string;
            }>
          ).map(normalizeFallbackJsonPublication),
    ),
  );
  const [activeTab, setActiveTab] = useState<TabKey>("publications");

  useEffect(() => {
    if (initialPublications.length > 0) return;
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
  }, [initialPublications.length]);

  const publicationsPreview = useMemo(
    () =>
      items
        .filter((item) => !item.isPatent)
        .sort((a, b) => b.year - a.year)
        .slice(0, PREVIEW_LIMIT),
    [items],
  );

  const patentsPreview = useMemo(
    () =>
      items
        .filter((item) => item.isPatent)
        .sort((a, b) => b.year - a.year)
        .slice(0, PREVIEW_LIMIT),
    [items],
  );

  return (
    <Box component="section" className="sec" id="publications">
      <Container
        maxWidth={false}
        sx={{
          maxWidth: "1240px",
          px: { xs: "20px", sm: "32px", md: "48px" },
        }}
      >
        <SectionHeading>Publications &amp; Patents</SectionHeading>

        <Box sx={{ borderBottom: 1, borderColor: "divider", mt: 2.5 }}>
          <Tabs
            value={activeTab}
            onChange={(_, val: TabKey) => setActiveTab(val)}
            aria-label="Publications and Patents"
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
                mr: 3.5,
                py: 1,
                border: 0,
                borderRadius: 0,
                backgroundColor: "transparent",
                fontSize: "0.98rem",
                fontWeight: 600,
                textTransform: "none",
                color: "text.secondary",
                "&.Mui-selected": {
                  color: "primary.main",
                },
              },
            }}
          >
            <Tab
              label="Publications"
              value="publications"
              disableRipple
              {...a11yProps("publications")}
            />
            <Tab
              label="Patents"
              value="patents"
              disableRipple
              {...a11yProps("patents")}
            />
          </Tabs>
        </Box>

        <TabPanel value={activeTab} tab="publications">
          <PublicationList
            items={publicationsPreview}
            emptyMessage="No publications listed yet."
          />
        </TabPanel>

        <TabPanel value={activeTab} tab="patents">
          <PublicationList
            items={patentsPreview}
            emptyMessage="No patents listed yet."
          />
        </TabPanel>

        <Stack
          direction="row"
          sx={{
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
            flexWrap: "wrap",
            mt: 2.5,
          }}
        >
          <NextLink
            href={
              activeTab === "patents"
                ? "/publications?tab=patents"
                : "/publications"
            }
            className="more"
          >
            {activeTab === "patents"
              ? "View all patents"
              : "View all publications"}
            <svg viewBox="0 0 16 10" aria-hidden="true">
              <path d="M1 5h13M10 1l4.5 4L10 9" />
            </svg>
          </NextLink>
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
      </Container>
    </Box>
  );
}
