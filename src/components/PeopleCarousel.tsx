"use client";

import { useEffect, useRef, useState } from "react";
import { Box, IconButton } from "@mui/material";

const SLIDES = [
  {
    src: "/media/crc-2026-opening-address-b3e6bd9185.webp",
    alt: "CRC 2026 opening address",
  },
  {
    src: "/media/crc-2026-ceremonial-lamp-lighting-55f5175a8b.webp",
    alt: "CRC 2026 ceremonial lamp lighting",
  },
  {
    src: "/media/crc-2026-group-photograph-at-iit-hyderabad-521f4ba686.webp",
    alt: "CRC 2026 group photograph at IIT Hyderabad",
  },
  {
    src: "/media/crc-2026-team-photograph-with-awards-and-bouquets-e1c81eb77f.webp",
    alt: "CRC 2026 team photograph with awards and bouquets",
  },
] as const;

export function PeopleCarousel() {
  const touchStartRef = useRef({ x: 0, y: 0 });
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [keyboardFocus, setKeyboardFocus] = useState(false);
  const [motionAllowed, setMotionAllowed] = useState(false);
  const autoplay = motionAllowed && !hovered && !keyboardFocus;

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setMotionAllowed(!motion.matches && !document.hidden);
    update();
    motion.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      motion.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  useEffect(() => {
    if (!autoplay) return;
    const timer = window.setTimeout(() => setIndex((index + 1) % SLIDES.length), 4000);
    return () => window.clearTimeout(timer);
  }, [autoplay, index]);

  const show = (next: number) => {
    setIndex(((next % SLIDES.length) + SLIDES.length) % SLIDES.length);
  };

  const currentSlide = SLIDES[index];

  return (
    <div
      className="people-carousel"
      id="people-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label="CRC 2026 photographs"
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setHovered(true);
      }}
      onPointerLeave={() => setHovered(false)}
      onFocus={(e) => setKeyboardFocus(e.target.matches(":focus-visible"))}
      onBlur={() => setKeyboardFocus(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          show(index + (e.key === "ArrowLeft" ? -1 : 1));
        }
      }}
    >
      <div
        className="pc-stage"
        onTouchStart={(e) => {
          touchStartRef.current = {
            x: e.changedTouches[0].clientX,
            y: e.changedTouches[0].clientY,
          };
        }}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
          const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
          if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
            show(index + (dx < 0 ? 1 : -1));
          }
        }}
      >
        {SLIDES.map((slide, slideIndex) => {
          const isActive = slideIndex === index;
          return (
            <Box
              key={slide.src}
              component="img"
              src={slide.src}
              alt={slide.alt}
              aria-hidden={!isActive}
              loading="eager"
              fetchPriority={slideIndex === 0 ? "auto" : "low"}
              decoding="async"
              draggable={false}
              sx={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
                opacity: isActive ? 1 : 0,
                zIndex: isActive ? 1 : 0,
                pointerEvents: isActive ? "auto" : "none",
                transition: "opacity 600ms cubic-bezier(0.2, 0.7, 0.1, 1)",
                "@media (prefers-reduced-motion: reduce)": {
                  transition: "none",
                },
              }}
            />
          );
        })}
        <IconButton
          aria-label="Previous photograph"
          onClick={() => show(index - 1)}
          className="team-arrow"
          sx={{
            position: "absolute",
            top: "50%",
            left: { xs: 10, sm: 16 },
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
          <svg
            viewBox="0 0 24 24"
            width="20"
            height="20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </IconButton>
        <IconButton
          aria-label="Next photograph"
          onClick={() => show(index + 1)}
          className="team-arrow"
          sx={{
            position: "absolute",
            top: "50%",
            right: { xs: 10, sm: 16 },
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
          <svg
            viewBox="0 0 24 24"
            width="20"
            height="20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M9 18l6-6-6-6" />
          </svg>
        </IconButton>
      </div>
      <div className="pc-dots" aria-label="Choose photograph">
        {SLIDES.map((slide, slideIndex) => (
          <button
            key={slide.src}
            type="button"
            aria-label={`Photograph ${slideIndex + 1}`}
            aria-current={slideIndex === index ? "true" : "false"}
            onClick={() => show(slideIndex)}
          />
        ))}
      </div>
      <span className="pc-status" aria-live={autoplay ? "off" : "polite"}>
        {`Photograph ${index + 1} of ${SLIDES.length}: ${currentSlide.alt}`}
      </span>
    </div>
  );
}
