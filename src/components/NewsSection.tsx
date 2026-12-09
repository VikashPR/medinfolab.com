"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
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
  const [selectedNews, setSelectedNews] = useState<NewsSectionItem | null>(null);
  const marqueeWindowRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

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

  const openNews = (item: NewsSectionItem, button: HTMLButtonElement | null) => {
    triggerRef.current = button;
    setSelectedNews(item);

    const dialog = dialogRef.current;
    if (dialog) {
      try {
        if (!dialog.open) {
          dialog.showModal();
        }
      } catch {
        dialog.setAttribute("open", "");
      }
      document.documentElement.style.overflow = "hidden";
      window.requestAnimationFrame(() => {
        dialog.querySelector<HTMLButtonElement>(".team-close")?.focus({ preventScroll: true });
      });
    }
  };

  const restoreFocusWithoutScroll = () => {
    if (marqueeWindowRef.current) {
      marqueeWindowRef.current.scrollLeft = 0;
    }
    triggerRef.current?.focus({ preventScroll: true });
  };

  const closeNews = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    } else {
      dialog?.removeAttribute("open");
      document.documentElement.style.overflow = "";
      setSelectedNews(null);
      restoreFocusWithoutScroll();
    }
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      document.documentElement.style.overflow = "";
      setSelectedNews(null);
      restoreFocusWithoutScroll();
    };

    dialog.addEventListener("close", handleClose);
    return () => {
      dialog.removeEventListener("close", handleClose);
      document.documentElement.style.overflow = "";
    };
  }, []);

  const renderCard = (item: NewsSectionItem, idx: number, isDuplicate: boolean) => {
    const imgSrc = (item.imageUrl || item.image || "").trim();
    const delayStyle = {
      "--rd": `${(idx % 3) * 0.08}s`,
    } as CSSProperties;
    const key = `${isDuplicate ? "dup" : "main"}-${item.id}`;

    return (
      <button
        key={key}
        type="button"
        className="nc rv news-slide news-slide-btn"
        style={delayStyle}
        tabIndex={isDuplicate ? -1 : undefined}
        aria-haspopup="dialog"
        aria-label={`Read announcement: ${item.title}`}
        onClick={(e) => openNews(item, e.currentTarget)}
      >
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
        <span className="news-read-hint">Read announcement →</span>
      </button>
    );
  };

  const selectedExternalUrl = (() => {
    const raw = (selectedNews?.url || selectedNews?.linkUrl || "").trim();
    return /^https?:\/\//i.test(raw) ? raw : "";
  })();
  const selectedImgSrc = (selectedNews?.imageUrl || selectedNews?.image || "").trim();
  const selectedBodyText =
    selectedNews?.description?.trim() ||
    selectedNews?.summary?.trim() ||
    "";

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
            ref={marqueeWindowRef}
            className={`news-marquee-window${selectedNews ? " is-paused" : ""}`}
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

      <dialog
        ref={dialogRef}
        id="news-detail-dialog"
        className="team-dialog news-dialog"
        aria-labelledby="news-dialog-title"
        onCancel={(e) => {
          e.preventDefault();
          closeNews();
        }}
        onClick={(e) => {
          const dialog = dialogRef.current;
          if (!dialog || e.target !== dialog) return;
          const r = dialog.getBoundingClientRect();
          if (
            e.clientX < r.left ||
            e.clientX > r.right ||
            e.clientY < r.top ||
            e.clientY > r.bottom
          ) {
            closeNews();
          }
        }}
      >
        <button
          type="button"
          className="team-close"
          aria-label="Close announcement"
          onClick={closeNews}
        >
          ×
        </button>
        {selectedNews && (
          <div className="news-dialog-content">
            {selectedImgSrc && (
              <NewsCardFigure
                src={selectedImgSrc}
                alt={selectedNews.title}
                className="imgph news-dialog-img"
                loading="eager"
              />
            )}
            <div className="news-dialog-meta">
              {selectedNews.category && (
                <span className="news-dialog-cat">{selectedNews.category}</span>
              )}
              {selectedNews.date && (
                <span className="news-dialog-date">{selectedNews.date}</span>
              )}
            </div>
            <h2 id="news-dialog-title">{selectedNews.title}</h2>
            {selectedBodyText && (
              <p className="news-dialog-body">{selectedBodyText}</p>
            )}
            {selectedNews.summary &&
              selectedNews.description &&
              selectedNews.summary.trim() !== selectedNews.description.trim() && (
                <p className="news-dialog-summary">{selectedNews.summary}</p>
              )}
            <div className="news-dialog-actions">
              {selectedExternalUrl && (
                <a
                  href={selectedExternalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="news-dialog-ext"
                >
                  Open original post ↗
                </a>
              )}
              <Link href="/news" className="news-dialog-all" onClick={closeNews}>
                All news
              </Link>
              <button
                type="button"
                className="news-dialog-close-btn"
                onClick={closeNews}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
