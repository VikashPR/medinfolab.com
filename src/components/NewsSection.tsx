"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import {
  Avatar,
  Box,
  Card,
  CardActionArea,
  Container,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import { SectionHeading } from "@/components/SectionHeading";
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
  const [interacting, setInteracting] = useState(false);
  const [manualTick, setManualTick] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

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

  const scrollTrack = useCallback((direction: -1 | 1, isManual = false) => {
    if (isManual) {
      setManualTick((prev) => prev + 1);
    }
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
  }, []);

  useEffect(() => {
    if (allItems.length <= 1) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const shouldRun = () =>
      !interacting && !motion.matches && !document.hidden;

    let timer: ReturnType<typeof setInterval> | undefined;
    const restart = () => {
      if (timer) clearInterval(timer);
      if (shouldRun()) {
        timer = setInterval(() => {
          scrollTrack(1);
        }, 5000);
      }
    };

    restart();
    document.addEventListener("visibilitychange", restart);
    motion.addEventListener("change", restart);

    return () => {
      if (timer) clearInterval(timer);
      document.removeEventListener("visibilitychange", restart);
      motion.removeEventListener("change", restart);
    };
  }, [allItems.length, interacting, manualTick, scrollTrack]);

  return (
    <Box component="section" className="sec obs" id="news">
      <Container maxWidth={false} disableGutters className="site-container">
        <Stack
          direction="row"
          sx={{
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
            flexWrap: "wrap",
          }}
        >
          <SectionHeading className="big2 rv">News</SectionHeading>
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
        </Stack>

        {isLoading ? (
          <Typography sx={{ mt: 3, color: "text.secondary" }}>
            Loading news from database...
          </Typography>
        ) : allItems.length === 0 ? (
          <Typography sx={{ mt: 3, color: "text.secondary" }}>
            No news updates published yet.
          </Typography>
        ) : (
          <Box
            className="news-carousel-wrap"
            onMouseEnter={() => setInteracting(true)}
            onMouseLeave={() => setInteracting(false)}
            onFocus={() => setInteracting(true)}
            onBlur={() => setInteracting(false)}
            onTouchStart={() => setInteracting(true)}
            onTouchEnd={() => setInteracting(false)}
          >
            {allItems.length > 1 && (
              <IconButton
                aria-label="Previous posts"
                onClick={() => scrollTrack(-1, true)}
                className="team-arrow news-carousel-arrow news-carousel-arrow-prev"
                sx={{
                  position: "absolute",
                  top: "50%",
                  transform: "translateY(-50%)",
                  zIndex: 5,
                  backgroundColor: "rgba(255, 255, 255, 0.96)",
                  border: 1,
                  borderColor: "divider",
                  boxShadow: "0 4px 16px rgba(20, 34, 47, 0.14)",
                  "&:hover": {
                    backgroundColor: "#FFFFFF",
                    borderColor: "primary.main",
                    color: "primary.main",
                  },
                }}
              >
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </IconButton>
            )}

            <Box
              ref={trackRef}
              className="news-carousel-track"
              role="region"
              aria-roledescription="carousel"
              aria-label="LinkedIn posts"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "ArrowLeft") {
                  e.preventDefault();
                  scrollTrack(-1, true);
                } else if (e.key === "ArrowRight") {
                  e.preventDefault();
                  scrollTrack(1, true);
                }
              }}
            >
              {allItems.map((item, idx) => {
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

                return (
                  <Card
                    key={item.id}
                    className="nc rv in li-card"
                    style={delayStyle}
                    sx={{
                      p: "0 !important",
                      overflow: "hidden",
                      borderRadius: "12px",
                      boxShadow: "0 2px 10px rgba(20, 34, 47, 0.04)",
                      transition: "border-color 0.18s ease, box-shadow 0.18s ease, transform 0.18s ease",
                      "&:hover": {
                        borderColor: "rgba(10, 102, 194, 0.4)",
                        boxShadow: "0 10px 26px rgba(20, 34, 47, 0.08)",
                        transform: "translateY(-2px)",
                      },
                    }}
                  >
                    <CardActionArea
                      component="a"
                      href={isExternal ? rawUrl : "#news"}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      sx={{
                        p: "18px 20px 16px",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "stretch",
                        justifyContent: "flex-start",
                        gap: "14px",
                        height: "100%",
                      }}
                    >
                      <Stack direction="row" spacing={1.25} sx={{ alignItems: "center" }}>
                        <Avatar
                          src="/icon.png"
                          alt="MInDH Lab"
                          sx={{
                            width: 40,
                            height: 40,
                            border: 1,
                            borderColor: "divider",
                            backgroundColor: "#FFFFFF",
                          }}
                        />
                        <Box sx={{ minWidth: 0 }}>
                          <Typography
                            sx={{
                              fontSize: "0.92rem",
                              fontWeight: 600,
                              color: "#0A66C2",
                              lineHeight: 1.25,
                            }}
                          >
                            MInDH Lab
                          </Typography>
                          {dateLabel && (
                            <Typography
                              sx={{
                                fontSize: "0.8rem",
                                color: "text.secondary",
                                lineHeight: 1.3,
                              }}
                            >
                              {dateLabel}
                            </Typography>
                          )}
                        </Box>
                      </Stack>

                      <Typography
                        sx={{
                          fontSize: "0.92rem",
                          lineHeight: 1.5,
                          color: "text.primary",
                          overflowWrap: "anywhere",
                        }}
                      >
                        {snippet}{" "}
                        <Box
                          component="span"
                          sx={{ color: "#0A66C2", fontWeight: 500 }}
                        >
                          Read More
                        </Box>
                      </Typography>

                      {imgSrc && (
                        <NewsCardFigure
                          src={imgSrc}
                          alt={item.title}
                          className="li-card-media"
                          loading="lazy"
                        />
                      )}

                      <Stack
                        direction="row"
                        spacing={1}
                        sx={{ mt: "auto", pt: 0.5, alignItems: "center" }}
                      >
                        <Box component="span" sx={{ display: "inline-flex" }} aria-hidden="true">
                          <svg viewBox="0 0 24 24" width="18" height="18" fill="#0A66C2">
                            <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                          </svg>
                        </Box>
                        <Typography
                          sx={{
                            fontSize: "0.8rem",
                            color: "text.secondary",
                            fontWeight: 500,
                          }}
                        >
                          {isExternal ? "View on LinkedIn" : "Lab update"}
                        </Typography>
                      </Stack>
                    </CardActionArea>
                  </Card>
                );
              })}
            </Box>

            {allItems.length > 1 && (
              <IconButton
                aria-label="Next posts"
                onClick={() => scrollTrack(1, true)}
                className="team-arrow news-carousel-arrow news-carousel-arrow-next"
                sx={{
                  position: "absolute",
                  top: "50%",
                  transform: "translateY(-50%)",
                  zIndex: 5,
                  backgroundColor: "rgba(255, 255, 255, 0.96)",
                  border: 1,
                  borderColor: "divider",
                  boxShadow: "0 4px 16px rgba(20, 34, 47, 0.14)",
                  "&:hover": {
                    backgroundColor: "#FFFFFF",
                    borderColor: "primary.main",
                    color: "primary.main",
                  },
                }}
              >
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </IconButton>
            )}
          </Box>
        )}
      </Container>
    </Box>
  );
}
