"use client";

import { useEffect, useMemo, useState, type CSSProperties } from "react";
import Link from "next/link";
import { Box, Container, Stack } from "@mui/material";
import { SectionHeading } from "@/components/SectionHeading";
import type { ResearchArea } from "@/lib/content";
import { ResearchSvg } from "@/components/ResearchSvg";
import {
  CORE_RESEARCH_PILLARS,
  CORE_RESEARCH_TITLES,
  slugifyResearchTitle,
} from "@/lib/research";

export interface ResearchSectionItem extends ResearchArea {
  published?: boolean;
  orderIndex?: number;
}

export function ResearchSection({
  initialResearch = [],
}: {
  initialResearch?: ResearchSectionItem[];
}) {
  const [items, setItems] = useState<ResearchSectionItem[]>(initialResearch);

  useEffect(() => {
    if (initialResearch.length > 0) return;
    let active = true;
    fetch("/api/research", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active) return;
        if (data?.success && Array.isArray(data.research)) {
          setItems(data.research);
        }
      })
      .catch((err) => {
        console.warn("Could not refresh research areas from /api/research:", err);
      });

    return () => {
      active = false;
    };
  }, [initialResearch.length]);

  const extraItems = useMemo(() => {
    return items
      .filter((item) => item.published !== false)
      .filter(
        (item) =>
          !CORE_RESEARCH_TITLES.has((item.title || "").trim().toLowerCase()),
      )
      .sort(
        (a, b) =>
          (a.order ?? a.orderIndex ?? 999) - (b.order ?? b.orderIndex ?? 999),
      );
  }, [items]);

  return (
    <Box component="section" className="sec" id="research">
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
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
            flexWrap: "wrap",
          }}
        >
          <SectionHeading className="big2 faculty-editorial-heading research-title">
            Research Areas
          </SectionHeading>
          <Link className="more" href="/research">
            Explore all research
            <svg viewBox="0 0 16 10" aria-hidden="true">
              <path d="M1 5h13M10 1l4.5 4L10 9" />
            </svg>
          </Link>
        </Stack>

        <div className="rgrid">
          {CORE_RESEARCH_PILLARS.map((pillar, idx) => (
            <Link
              key={pillar.slug}
              className="rc"
              href={`/research#${pillar.slug}`}
              style={{ "--c": String(idx % 3) } as CSSProperties}
            >
              <div className="rc-fig">
                <ResearchSvg slug={pillar.slug} />
              </div>
              <h3>{pillar.title}</h3>
              <p>{pillar.summary}</p>
            </Link>
          ))}
          {extraItems.map((area, idx) => {
            const areaSlug =
              area.slug || slugifyResearchTitle(area.title) || area.id;
            return (
              <Link
                key={area.id}
                className="rc"
                href={`/research#${areaSlug}`}
                style={{ "--c": String((6 + idx) % 3) } as CSSProperties}
              >
                <div className="rc-fig">
                  {area.imageUrl ? (
                    <img
                      className="art"
                      src={area.imageUrl}
                      alt={area.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      style={{
                        aspectRatio: "16 / 10",
                        objectFit: "contain",
                        background: "#fff",
                        borderRadius: "12px",
                        display: "block",
                      }}
                    />
                  ) : null}
                </div>
                <h3>{area.title}</h3>
                <p>{area.summary || area.description}</p>
              </Link>
            );
          })}
        </div>
      </Container>
    </Box>
  );
}
