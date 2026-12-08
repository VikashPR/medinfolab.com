"use client";

import { useEffect, useMemo, useState, type CSSProperties } from "react";
import Link from "next/link";
import type { ResearchArea } from "@/lib/content";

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
  const [isLoading, setIsLoading] = useState<boolean>(initialResearch.length === 0);

  useEffect(() => {
    if (initialResearch.length > 0) {
      setIsLoading(false);
      return;
    }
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
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [initialResearch.length]);

  const visibleItems = useMemo(() => {
    return items
      .filter((item) => item.published !== false)
      .sort(
        (a, b) =>
          (a.order ?? a.orderIndex ?? 999) - (b.order ?? b.orderIndex ?? 999),
      );
  }, [items]);

  const marqueeDurationSec = Math.max(24, visibleItems.length * 7);

  const renderCard = (area: ResearchSectionItem, idx: number, isDuplicate: boolean) => {
    const key = `${isDuplicate ? "dup" : "main"}-${area.id}`;
    return (
      <Link
        key={key}
        className="rc research-slide"
        href={`/research#${area.slug || area.id}`}
        style={{ "--c": String(idx % 3) } as CSSProperties}
        tabIndex={isDuplicate ? -1 : undefined}
      >
        <div className="rc-fig">
          {area.imageUrl ? (
            <img
              className="art"
              src={area.imageUrl}
              alt={isDuplicate ? "" : area.title}
              loading={isDuplicate ? "lazy" : "eager"}
              fetchPriority="low"
              decoding="async"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div
              className="art"
              style={{
                display: "grid",
                placeItems: "center",
                minHeight: "180px",
                color: "#82929F",
                fontSize: "13px",
              }}
            >
              {area.title}
            </div>
          )}
        </div>
        <h3>{area.title}</h3>
        <p style={{ overflowWrap: "anywhere" }}>
          {area.summary || area.description}
        </p>
      </Link>
    );
  };

  return (
    <section className="sec" id="research">
      <div className="wrap">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "16px",
            flexWrap: "wrap",
          }}
        >
          <h2 className="big2 faculty-editorial-heading research-title">
            Research Areas
          </h2>
          <div className="team-carousel-actions">
            <Link className="more team-all-link" href="/research">
              View all research
              <svg viewBox="0 0 16 10">
                <path d="M1 5h13M10 1l4.5 4L10 9" />
              </svg>
            </Link>
          </div>
        </div>

        {isLoading ? (
          <p className="team-placeholder-note" style={{ marginTop: "24px" }}>
            Loading research areas...
          </p>
        ) : visibleItems.length === 0 ? (
          <p className="team-placeholder-note" style={{ marginTop: "24px" }}>
            No research areas published yet.
          </p>
        ) : visibleItems.length === 1 ? (
          <div className="news-marquee-single">
            {renderCard(visibleItems[0], 0, false)}
          </div>
        ) : (
          <div
            className="research-marquee-window"
            role="region"
            aria-roledescription="carousel"
            aria-label="Research Areas"
            tabIndex={0}
          >
            <div
              className="research-marquee-track"
              style={
                {
                  "--research-marquee-duration": `${marqueeDurationSec}s`,
                } as CSSProperties
              }
            >
              <div className="research-marquee-set">
                {visibleItems.map((area, idx) => renderCard(area, idx, false))}
              </div>
              <div className="research-marquee-set" aria-hidden="true">
                {visibleItems.map((area, idx) => renderCard(area, idx, true))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
