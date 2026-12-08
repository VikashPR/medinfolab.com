"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { Publication as ContentPublication } from "@/lib/content";
import fallbackData from "@/data/publications.json";

export interface PublicationItem {
  id: string;
  year: number;
  type: string;
  citation: string;
  doi?: string;
  url?: string;
}

const RECENT_LIMIT = 5;

function cleanCitation(citation: string): string {
  return citation
    .replace(/(?:https?:\/\/doi\.org\/|doi:\s*)?10\.\d{4,9}\/[^\s]+[.]?/i, "")
    .trim()
    .replace(/[,;]\s*$/, "");
}

function formatFromContent(p: ContentPublication): PublicationItem {
  const authorsStr = Array.isArray(p.authors)
    ? p.authors.join(", ")
    : String(p.authors || "MINDH Lab");
  const cleanTitle = (p.title || "").trim().replace(/\.$/, "");
  const cleanVenue = (p.venue || "").trim().replace(/\.$/, "");
  const citation = [
    authorsStr ? `${authorsStr}.` : "",
    cleanTitle ? `${cleanTitle}.` : "",
    cleanVenue ? `${cleanVenue}.` : "",
  ]
    .filter(Boolean)
    .join(" ");

  const rawUrl = (p.url || "").trim();
  const doiMatch = rawUrl.match(/doi\.org\/(10\.\d{4,9}\/[^\s]+)/i);

  return {
    id: p.id,
    year: Number(p.year) || 2026,
    type: p.type || "Journal",
    citation,
    doi: doiMatch?.[1],
    url: /^https?:\/\//i.test(rawUrl) ? rawUrl : undefined,
  };
}

export function PublicationsSection({
  initialPublications = [],
  totalCount,
}: {
  initialPublications?: ContentPublication[];
  totalCount?: number;
}) {
  const [items, setItems] = useState<PublicationItem[]>(() =>
    initialPublications.length > 0
      ? initialPublications.map(formatFromContent)
      : (fallbackData as PublicationItem[]),
  );

  useEffect(() => {
    if (initialPublications.length > 0) return;
    let active = true;
    fetch("/api/publications", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active) return;
        if (
          data?.success &&
          Array.isArray(data.publications) &&
          data.publications.length > 0
        ) {
          const mapped: PublicationItem[] = data.publications.map((p: any) => {
            const cleanTitle = (p.title || "").trim().replace(/\.$/, "");
            const cleanJournal = (p.journal || "").trim().replace(/\.$/, "");
            const citation = [
              p.authors ? `${p.authors}.` : "",
              cleanTitle ? `${cleanTitle}.` : "",
              cleanJournal ? `${cleanJournal}.` : "",
            ]
              .filter(Boolean)
              .join(" ");
            const rawUrl = (p.doiUrl || "").trim();
            const doiMatch = rawUrl.match(/doi\.org\/(10\.\d{4,9}\/[^\s]+)/i);
            return {
              id: p.id,
              year: Number(p.year) || 2026,
              type: p.topic || "Journal",
              citation,
              doi: doiMatch?.[1],
              url: /^https?:\/\//i.test(rawUrl) ? rawUrl : undefined,
            };
          });
          setItems(mapped);
        }
      })
      .catch((err) => {
        console.warn("Could not refresh publications from /api/publications:", err);
      });

    return () => {
      active = false;
    };
  }, [initialPublications.length]);

  const recent = useMemo(() => {
    return [...items]
      .sort((a, b) => (Number(b.year) || 0) - (Number(a.year) || 0))
      .slice(0, RECENT_LIMIT);
  }, [items]);

  const resolvedTotal =
    typeof totalCount === "number" && totalCount > 0 ? totalCount : items.length;
  const countText = resolvedTotal
    ? `Showing ${recent.length} recent of ${resolvedTotal} publications`
    : "0 publications";

  return (
    <section className="sec" id="publications">
      <div className="wrap">
        <h2 className="big2" style={{ color: "#BD1E3C" }}>
          Recent Publications
        </h2>

        <div className="p-list" id="p-list" style={{ marginTop: "24px" }}>
          {recent.length === 0 ? (
            <p>No recent publications available.</p>
          ) : (
            recent.map((x) => {
              const href = x.url || (x.doi ? `https://doi.org/${x.doi}` : "");
              return (
                <div className="p-row" key={x.id}>
                  <span className="p-year">{x.year}</span>
                  <div className="p-cite">{cleanCitation(x.citation)}</div>
                  {href ? (
                    <a
                      className="p-link"
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Open publication DOI"
                      title="Open publication"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M13 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10z" />
                        <path d="M13 3v7h7M8 14h8M8 17h6" />
                      </svg>
                    </a>
                  ) : (
                    <span aria-hidden="true" />
                  )}
                </div>
              );
            })
          )}
        </div>

        <div className="p-bottom">
          <span id="p-count" aria-live="polite">
            {countText}
          </span>
          <div className="p-more-wrap">
            <Link
              id="p-more"
              href="/publications"
              style={{
                display: "inline-block",
                padding: "9px 14px",
                border: "1px solid #d9dde1",
                borderRadius: "6px",
                background: "white",
                color: "#BD1E3C",
                fontWeight: 600,
              }}
            >
              View all publications →
            </Link>
          </div>
          <a
            href="https://scholar.google.com/citations?user=Bja-JAwAAAAJ"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#BD1E3C" }}
          >
            Google Scholar
          </a>
        </div>
      </div>
    </section>
  );
}
