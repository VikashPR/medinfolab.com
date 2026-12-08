"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import type { NewsItem } from "@/lib/content";
import { NewsCardFigure } from "@/components/NewsCardImage";

export interface NewsSectionItem extends NewsItem {
  image?: string;
  linkUrl?: string;
  published?: boolean;
  orderIndex?: number;
  description?: string;
}

function formatNewsDate(raw?: string): string {
  const value = (raw || "").trim();
  if (!value) return "";
  const parsed = Date.parse(value);
  if (Number.isNaN(parsed)) return value;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(parsed));
}

function getPostSnippet(rawTitle?: string, rawBody?: string): string {
  const body = (rawBody || "").trim();
  const title = (rawTitle || "").trim();
  const text = body || title;
  if (text.length <= 135) return text;
  const cut = text.slice(0, 135);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 80 ? cut.slice(0, lastSpace) : cut).trim()}...`;
}

export function NewsSection({
  initialNews = [],
}: {
  initialNews?: NewsSectionItem[];
}) {
  const [items, setItems] = useState<NewsSectionItem[]>(initialNews);
  const [isLoading, setIsLoading] = useState<boolean>(initialNews.length === 0);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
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
  }, []);

  const allItems = useMemo(() => {
    return items
      .filter((item) => item.published !== false)
      .sort((a, b) => {
        const timeA = Date.parse(a.date || "");
        const timeB = Date.parse(b.date || "");
        if (!Number.isNaN(timeA) && !Number.isNaN(timeB) && timeA !== timeB) {
          return timeB - timeA;
        }
        return (a.order ?? a.orderIndex ?? 999) - (b.order ?? b.orderIndex ?? 999);
      });
  }, [items]);

  const scrollTrack = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const maxScroll = track.scrollWidth - track.clientWidth;
    if (maxScroll <= 4) return;

    const cards = Array.from(track.querySelectorAll<HTMLElement>(".li-card"));
    const currentLeft = track.scrollLeft;

    if (direction === 1) {
      if (currentLeft >= maxScroll - 8) {
        track.scrollTo({ left: 0, behavior: "smooth" });
        return;
      }
      const nextCard = cards.find((el) => el.offsetLeft > currentLeft + 12);
      track.scrollTo({
        left: nextCard ? Math.min(nextCard.offsetLeft, maxScroll) : maxScroll,
        behavior: "smooth",
      });
    } else {
      if (currentLeft <= 8) {
        track.scrollTo({ left: maxScroll, behavior: "smooth" });
        return;
      }
      const prevCards = cards.filter((el) => el.offsetLeft < currentLeft - 12);
      const prevCard = prevCards[prevCards.length - 1];
      track.scrollTo({
        left: prevCard ? prevCard.offsetLeft : 0,
        behavior: "smooth",
      });
    }
  };

  const renderCard = (item: NewsSectionItem, idx: number) => {
    const rawUrl = (item.url || item.linkUrl || "").trim();
    const isExternal = /^https?:\/\//i.test(rawUrl);
    const imgSrc = (item.imageUrl || item.image || "").trim();
    const dateLabel = formatNewsDate(item.date || item.category);
    const snippet = getPostSnippet(
      item.title,
      item.summary || item.description,
    );

    const delayStyle = {
      "--rd": `${(idx % 3) * 0.08}s`,
    } as CSSProperties;

    const cardBody = (
      <>
        <div className="li-card-head">
          <img
            src="/icon.png"
            alt="MInDH Lab"
            className="li-card-avatar"
          />
          <div className="li-card-author">
            <span className="li-card-name">MInDH Lab</span>
            {dateLabel && <span className="li-card-date">{dateLabel}</span>}
          </div>
        </div>

        <p className="li-card-text">
          {snippet}{" "}
          <span className="li-card-readmore">Read More</span>
        </p>

        {imgSrc && (
          <NewsCardFigure
            src={imgSrc}
            alt={item.title}
            className="li-card-media"
            loading="lazy"
          />
        )}

        <div className="li-card-foot">
          <span className="li-badge" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="#0A66C2">
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
            </svg>
          </span>
          <span className="li-card-foot-label">
            {isExternal ? "View on LinkedIn" : "Lab update"}
          </span>
        </div>
      </>
    );

    if (isExternal) {
      return (
        <a
          key={item.id}
          className="nc rv in li-card"
          href={rawUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={delayStyle}
        >
          {cardBody}
        </a>
      );
    }

    return (
      <a
        key={item.id}
        className="nc rv in li-card"
        href="#news"
        style={delayStyle}
      >
        {cardBody}
      </a>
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
          <h2 className="big2 rv" style={{ color: "#BD1E3C" }}>
            News
          </h2>
          <div className="news-header-actions">
            <a
              className="more rv"
              href="https://www.linkedin.com/company/medical-informatics-and-digital-health-lab"
              target="_blank"
              rel="noopener noreferrer"
            >
              Follow on LinkedIn
              <svg viewBox="0 0 16 10" aria-hidden="true">
                <path d="M1 5h13M10 1l4.5 4L10 9" />
              </svg>
            </a>
          </div>
        </div>

        {isLoading ? (
          <p className="team-placeholder-note" style={{ marginTop: "24px" }}>
            Loading news from database...
          </p>
        ) : allItems.length === 0 ? (
          <p className="team-placeholder-note" style={{ marginTop: "24px" }}>
            No news updates published yet.
          </p>
        ) : (
          <div className="news-carousel-wrap">
            {allItems.length > 1 && (
              <button
                type="button"
                className="team-arrow news-carousel-arrow news-carousel-arrow-prev"
                aria-label="Previous posts"
                onClick={() => scrollTrack(-1)}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>
            )}
            <div
              ref={trackRef}
              className="news-carousel-track"
              role="region"
              aria-roledescription="carousel"
              aria-label="LinkedIn posts"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "ArrowLeft") {
                  e.preventDefault();
                  scrollTrack(-1);
                } else if (e.key === "ArrowRight") {
                  e.preventDefault();
                  scrollTrack(1);
                }
              }}
            >
              {allItems.map((item, idx) => renderCard(item, idx))}
            </div>
            {allItems.length > 1 && (
              <button
                type="button"
                className="team-arrow news-carousel-arrow news-carousel-arrow-next"
                aria-label="Next posts"
                onClick={() => scrollTrack(1)}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
