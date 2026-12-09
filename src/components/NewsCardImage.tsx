"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export function toDisplayImageSrc(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return "";
  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.toLowerCase();
    if (
      parsed.protocol === "https:" &&
      (host === "licdn.com" ||
        host.endsWith(".licdn.com") ||
        host === "rss.app" ||
        host.endsWith(".rss.app"))
    ) {
      return `/api/news-image?url=${encodeURIComponent(trimmed)}`;
    }
  } catch {
    return trimmed;
  }
  return trimmed;
}

export function NewsCardFigure({
  src,
  alt,
  className = "imgph nimg",
  loading = "lazy",
  fetchPriority,
}: {
  src?: string;
  alt: string;
  className?: string;
  loading?: "lazy" | "eager";
  fetchPriority?: "high" | "low" | "auto";
  children?: ReactNode;
}) {
  const cleanSrc = toDisplayImageSrc(src || "");
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [failed, setFailed] = useState<boolean>(false);

  useEffect(() => {
    setFailed(false);
  }, [cleanSrc]);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) {
      setFailed(true);
    }
  }, [cleanSrc]);

  if (!cleanSrc || failed) {
    return null;
  }

  return (
    <figure className={`${className} ok`}>
      <img
        ref={imgRef}
        alt={alt}
        loading={loading}
        decoding="async"
        fetchPriority={fetchPriority}
        referrerPolicy="no-referrer"
        src={cleanSrc}
        onError={() => setFailed(true)}
      />
    </figure>
  );
}
