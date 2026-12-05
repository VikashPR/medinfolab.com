"use client";

import { useEffect, useRef, useState } from "react";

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
  const containerRef = useRef<HTMLDivElement>(null);
  const touchStartRef = useRef({ x: 0, y: 0 });
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);

  const show = (next: number) => {
    setIndex(((next % SLIDES.length) + SLIDES.length) % SLIDES.length);
  };

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const shouldRun = () =>
      !paused && !interacting && !motion.matches && !document.hidden;

    let timer: ReturnType<typeof setInterval> | undefined;
    const restart = () => {
      if (timer) clearInterval(timer);
      if (shouldRun()) {
        timer = setInterval(() => {
          setIndex((prev) => (prev + 1) % SLIDES.length);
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
  }, [paused, interacting]);

  const currentSlide = SLIDES[index];

  return (
    <div
      ref={containerRef}
      className="people-carousel"
      id="people-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label="CRC 2026 photographs"
      onMouseEnter={() => setInteracting(true)}
      onMouseLeave={() => setInteracting(false)}
      onFocus={() => setInteracting(true)}
      onBlur={() => setInteracting(false)}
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
        {SLIDES.map((slide, slideIndex) => (
          <img
            key={slide.src}
            className="pc-slide"
            src={slide.src}
            alt={slide.alt}
            hidden={slideIndex !== index}
            draggable={false}
          />
        ))}
      </div>
      <button
        type="button"
        className="pc-pause"
        aria-label="Toggle photograph autoplay"
        onClick={() => setPaused((prev) => !prev)}
      >
        {paused ? "Play" : "Pause"}
      </button>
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
      <span className="pc-status" aria-live="polite">
        {`Photograph ${index + 1} of ${SLIDES.length}: ${currentSlide.alt}`}
      </span>
    </div>
  );
}
