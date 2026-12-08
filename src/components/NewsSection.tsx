"use client";

import { useEffect, useMemo, useState, type CSSProperties } from "react";
import Link from "next/link";
import type { NewsItem } from "@/lib/content";
import { NewsCardFigure } from "@/components/NewsCardImage";

export interface NewsSectionItem extends NewsItem {
  image?: string;
  linkUrl?: string;
  published?: boolean;
  orderIndex?: number;
  description?: string;
}

const MAX_CAROUSEL_ITEMS = 5;

export function NewsSection({
  initialNews = [],
}: {
  initialNews?: NewsSectionItem[];
}) {
  const [items, setItems] = useState<NewsSectionItem[]>(initialNews);
  const [isLoading, setIsLoading] = useState<boolean>(initialNews.length === 0);

  useEffect(() => {
    if (initialNews.length > 0) {
      setIsLoading(false);
      return;
    }
    let active = true;
    fetch("/api/news", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active) return;
        if (data?.success && Array.isArray(data.news)) {
          setItems(data.news);
        }
      })
      .catch((err) => {
        console.warn("Could not refresh news from /api/news:", err);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [initialNews.length]);

  const visibleItems = useMemo(() => {
    return items
      .filter((item) => item.published !== false)
      .sort((a, b) => {
        const timeA = Date.parse(a.date || "");
        const timeB = Date.parse(b.date || "");
        if (!Number.isNaN(timeA) && !Number.isNaN(timeB) && timeA !== timeB) {
          return timeB - timeA;
        }
        return (a.order ?? a.orderIndex ?? 999) - (b.order ?? b.orderIndex ?? 999);
      })
      .slice(0, MAX_CAROUSEL_ITEMS);
  }, [items]);

  const renderCard = (item: NewsSectionItem, idx: number, isDuplicate: boolean) => {
    const rawUrl = (item.url || item.linkUrl || "").trim();
    const isExternal = /^https?:\/\//i.test(rawUrl);
    const imgSrc = (item.imageUrl || item.image || "").trim();
    const delayStyle = {
      "--rd": `${(idx % 3) * 0.08}s`,
    } as CSSProperties;

    const cardBody = (
      <>
        {imgSrc && (
          <NewsCardFigure
            src={imgSrc}
            alt={isDuplicate ? "" : item.title}
            className="imgph nimg"
            loading={isDuplicate ? "lazy" : "eager"}
            fetchPriority="low"
          />
        )}
        <span className="d">{item.date || item.category}</span>
        <h3>{item.title}</h3>
        <p style={{ overflowWrap: "anywhere" }}>
          {item.summary || item.description}
        </p>
      </>
    );

    const key = `${isDuplicate ? "dup" : "main"}-${item.id}`;

    if (isExternal) {
      return (
        <a
          key={key}
          className="nc rv news-slide"
          href={rawUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={delayStyle}
          tabIndex={isDuplicate ? -1 : undefined}
        >
          {cardBody}
        </a>
      );
    }

    return (
      <Link
        key={key}
        className="nc rv news-slide"
        href="/news"
        style={delayStyle}
        tabIndex={isDuplicate ? -1 : undefined}
      >
        {cardBody}
      </Link>
    );
  };

  return (
    <section className="sec obs" id="news">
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
          <h2 className="big2 rv">News</h2>
          <div className="team-carousel-actions">
            <Link className="more rv team-all-link" href="/news">
              View all news
              <svg viewBox="0 0 16 10">
                <path d="M1 5h13M10 1l4.5 4L10 9" />
              </svg>
            </Link>
          </div>
        </div>

        {isLoading ? (
          <p className="team-placeholder-note" style={{ marginTop: "24px" }}>
            Loading news from database...
          </p>
        ) : visibleItems.length === 0 ? (
          <p className="team-placeholder-note" style={{ marginTop: "24px" }}>
            No news updates published yet.
          </p>
        ) : visibleItems.length === 1 ? (
          <div className="news-marquee-single">
            {renderCard(visibleItems[0], 0, false)}
          </div>
        ) : (
          <div
            className="news-marquee-window"
            role="region"
            aria-roledescription="carousel"
            aria-label="Recent laboratory news"
            tabIndex={0}
          >
            <div className="news-marquee-track">
              <div className="news-marquee-set">
                {visibleItems.map((item, idx) => renderCard(item, idx, false))}
              </div>
              <div className="news-marquee-set" aria-hidden="true">
                {visibleItems.map((item, idx) => renderCard(item, idx, true))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
