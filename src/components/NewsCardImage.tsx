"use client";

import { useState, type ReactNode } from "react";

export function NewsCardFigure({
  src,
  alt,
  className = "imgph nimg",
  loading = "lazy",
  fetchPriority,
  children,
}: {
  src: string;
  alt: string;
  className?: string;
  loading?: "lazy" | "eager";
  fetchPriority?: "high" | "low" | "auto";
  children: ReactNode;
}) {
  const [status, setStatus] = useState<"loading" | "ok" | "error">("loading");

  return (
    <figure className={status === "ok" ? `${className} ok` : className}>
      {status !== "error" && (
        <img
          alt={alt}
          loading={loading}
          fetchPriority={fetchPriority}
          src={src}
          onLoad={() => setStatus("ok")}
          onError={() => setStatus("error")}
        />
      )}
      <div aria-hidden="true" className="fb">
        {children}
      </div>
    </figure>
  );
}
