"use client";

import { useMemo, useState } from "react";

export interface PublicationItem {
  id: string;
  year: number;
  type: string;
  citation: string;
  doi?: string;
}

const PAGE_SIZE = 8;

function cleanCitation(citation: string): string {
  return citation
    .replace(/(?:https?:\/\/doi.org\/|doi:\s*)?10\.\d{4,9}\/[^\s]+[.]?/i, "")
    .trim()
    .replace(/[,;]\s*$/, "");
}

export function PublicationsSection({
  publications,
}: {
  publications: PublicationItem[];
}) {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [yearFilter, setYearFilter] = useState("");
  const [limit, setLimit] = useState(PAGE_SIZE);

  const years = useMemo(
    () => [...new Set(publications.map((x) => x.year))].sort((a, b) => b - a),
    [publications],
  );

  const hits = useMemo(() => {
    const q = search.trim().toLowerCase();
    return publications
      .filter(
        (x) =>
          (!typeFilter || x.type === typeFilter) &&
          (!yearFilter || String(x.year) === yearFilter) &&
          `${x.citation} ${x.year} ${x.type}`.toLowerCase().includes(q),
      )
      .sort((a, b) => b.year - a.year);
  }, [publications, search, typeFilter, yearFilter]);

  const visible = hits.slice(0, limit);
  const countText = hits.length
    ? `Showing ${Math.min(limit, hits.length)} of ${hits.length} publications`
    : "0 publications";

  return (
    <section className="sec" id="publications">
      <div className="wrap">
        <h2 className="big2" style={{ color: "#BD1E3C" }}>
          Publications
        </h2>
        <div className="p-tools">
          <input
            id="p-search"
            type="search"
            aria-label="Search publications"
            placeholder="Search publications…"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setLimit(PAGE_SIZE);
            }}
          />
          <select
            id="p-type"
            aria-label="Publication type"
            value={typeFilter}
            onChange={(e) => {
              setTypeFilter(e.target.value);
              setLimit(PAGE_SIZE);
            }}
          >
            <option value="">All types</option>
            <option value="Journal">Journal</option>
            <option value="Conference">Conference</option>
            <option value="Preprint">Preprint</option>
            <option value="Book chapter">Book chapter</option>
          </select>
          <select
            id="p-year"
            aria-label="Publication year"
            value={yearFilter}
            onChange={(e) => {
              setYearFilter(e.target.value);
              setLimit(PAGE_SIZE);
            }}
          >
            <option value="">All years</option>
            {years.map((y) => (
              <option key={y} value={String(y)}>
                {y}
              </option>
            ))}
          </select>
        </div>

        <div className="p-list" id="p-list">
          {visible.length === 0 ? (
            <p>No matching publications.</p>
          ) : (
            visible.map((x) => (
              <div className="p-row" key={x.id}>
                <span className="p-year">{x.year}</span>
                <div className="p-cite">{cleanCitation(x.citation)}</div>
                {x.doi ? (
                  <a
                    className="p-link"
                    href={`https://doi.org/${x.doi}`}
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
            ))
          )}
        </div>

        <div className="p-bottom">
          <span id="p-count" aria-live="polite">
            {countText}
          </span>
          <div className="p-more-wrap">
            <button
              id="p-more"
              type="button"
              aria-controls="p-list"
              hidden={limit >= hits.length}
              onClick={() => setLimit((prev) => prev + PAGE_SIZE)}
            >
              Show more publications
            </button>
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
