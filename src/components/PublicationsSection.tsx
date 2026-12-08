"use client";

import { Fragment, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { Publication as ContentPublication } from "@/lib/content";
import fallbackData from "@/data/publications.json";
import {
  mergeWithPatents,
  normalizeContentPublication,
  normalizeFallbackJsonPublication,
  type NormalizedPublication,
} from "@/lib/publications";
import { HighlightedAuthors, PaperThumbnail } from "@/components/PaperThumbnail";

const PREVIEW_LIMIT = 10;

export function PublicationsSection({
  initialPublications = [],
}: {
  initialPublications?: ContentPublication[];
}) {
  const [items, setItems] = useState<NormalizedPublication[]>(() =>
    mergeWithPatents(
      initialPublications.length > 0
        ? initialPublications.map(normalizeContentPublication)
        : (fallbackData as Array<{
            id: string;
            year: number;
            type: string;
            citation: string;
            doi?: string;
          }>).map(normalizeFallbackJsonPublication),
    ),
  );
  const [activeTab, setActiveTab] = useState<"publications" | "patents">("publications");

  useEffect(() => {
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
          setItems(
            mergeWithPatents(data.publications.map(normalizeContentPublication)),
          );
        }
      })
      .catch((err) => {
        console.warn("Could not refresh publications from /api/publications:", err);
      });

    return () => {
      active = false;
    };
  }, []);

  const filteredItems = useMemo(() => {
    return items
      .filter((item) => (activeTab === "patents" ? item.isPatent : !item.isPatent))
      .sort((a, b) => b.year - a.year)
      .slice(0, PREVIEW_LIMIT);
  }, [items, activeTab]);

  return (
    <section className="sec" id="publications">
      <div className="wrap">
        <h2 className="big2" style={{ color: "#BD1E3C" }}>
          Publications &amp; Patents
        </h2>

        <div className="pub-tabs" role="tablist" aria-label="Publications and Patents">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "publications"}
            className={`pub-tab${activeTab === "publications" ? " is-active" : ""}`}
            onClick={() => setActiveTab("publications")}
          >
            Publications
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "patents"}
            className={`pub-tab${activeTab === "patents" ? " is-active" : ""}`}
            onClick={() => setActiveTab("patents")}
          >
            Patents
          </button>
        </div>

        <div className="pub-preview-list" role="tabpanel">
          {filteredItems.length === 0 ? (
            <p className="pub-empty-note">
              {activeTab === "patents"
                ? "No patents listed yet."
                : "No publications listed yet."}
            </p>
          ) : (
            filteredItems.map((item) => {
              const href = item.doi ? `https://doi.org/${item.doi}` : item.url;
              const venueLine = [
                item.venue,
                item.type === "Preprint" ? "Preprint" : "",
                item.year ? String(item.year) : "",
              ]
                .filter(Boolean)
                .join(" ");

              const actionLinks: { label: string; url: string }[] = [];
              if (item.pdfUrl) {
                actionLinks.push({ label: "pdf", url: item.pdfUrl });
              }
              if (item.doi) {
                actionLinks.push({
                  label: "doi",
                  url: `https://doi.org/${item.doi}`,
                });
              } else if (item.url) {
                actionLinks.push({ label: "paper", url: item.url });
              }

              return (
                <article className="pub-zitnik-row" key={item.id}>
                  <PaperThumbnail
                    title={item.title}
                    venue={item.venue}
                    year={item.year}
                    thumbnailUrl={item.thumbnailUrl}
                    isPatent={item.isPatent}
                  />

                  <div className="pub-zitnik-body">
                    <h3 className="pub-zitnik-title">
                      {href ? (
                        <a href={href} target="_blank" rel="noopener noreferrer">
                          {item.title}
                        </a>
                      ) : (
                        item.title
                      )}
                    </h3>

                    <p className="pub-zitnik-authors">
                      <HighlightedAuthors authors={item.authors} />
                    </p>

                    {venueLine && (
                      <p className="pub-zitnik-venue">{venueLine}</p>
                    )}

                    {actionLinks.length > 0 && (
                      <div className="pub-zitnik-links">
                        {actionLinks.map((link, idx) => (
                          <Fragment key={link.label}>
                            {idx > 0 && <span className="pub-pipe">|</span>}
                            <a
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {link.label}
                            </a>
                          </Fragment>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              );
            })
          )}
        </div>

        <div className="pub-bottom-bar">
          <Link
            href={
              activeTab === "patents"
                ? "/publications?tab=patents"
                : "/publications"
            }
            className="more"
          >
            {activeTab === "patents"
              ? "View all patents"
              : "View all publications"}
            <svg viewBox="0 0 16 10" aria-hidden="true">
              <path d="M1 5h13M10 1l4.5 4L10 9" />
            </svg>
          </Link>
          <a
            href="https://scholar.google.com/citations?user=Bja-JAwAAAAJ"
            target="_blank"
            rel="noopener noreferrer"
            className="more"
          >
            Google Scholar
            <svg viewBox="0 0 16 10" aria-hidden="true">
              <path d="M1 5h13M10 1l4.5 4L10 9" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
