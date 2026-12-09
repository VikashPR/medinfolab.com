"use client";

import { Fragment } from "react";

export function PaperThumbnail({
  title,
  venue,
  year,
  thumbnailUrl,
  isPatent,
}: {
  title: string;
  venue?: string;
  year?: number;
  thumbnailUrl?: string;
  isPatent?: boolean;
}) {
  if (thumbnailUrl) {
    return (
      <div className="paper-thumb">
        <img
          src={thumbnailUrl}
          alt={`First page preview of ${title}`}
          loading="lazy"
          referrerPolicy="no-referrer"
        />
      </div>
    );
  }

  return (
    <div className="paper-thumb" aria-hidden="true">
      <div className="paper-thumb-sheet">
        <div className="paper-thumb-header">
          <span>{isPatent ? "PATENT" : (venue || "MINDH LAB").slice(0, 22)}</span>
          {year ? <span>{year}</span> : null}
        </div>
        <div className="paper-thumb-title">{title}</div>
        <div className="paper-thumb-rule" />
        <div className="paper-thumb-cols">
          <div className="paper-thumb-col">
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className="paper-thumb-col">
            <div className="paper-thumb-fig" />
            <span />
            <span />
          </div>
        </div>
        <div className="paper-thumb-cols">
          <div className="paper-thumb-col">
            <span />
            <span />
            <span />
          </div>
          <div className="paper-thumb-col">
            <span />
            <span />
            <span />
          </div>
        </div>
      </div>
    </div>
  );
}

export function HighlightedAuthors({ authors }: { authors: string }) {
  const parts = authors.split(/,\s*(?![^()]*\))|;\s*/).filter(Boolean);
  if (parts.length === 0) return <>{authors}</>;

  return (
    <>
      {parts.map((author, idx) => {
        const isPi = /ganapathy/i.test(author);
        return (
          <Fragment key={`${author}-${idx}`}>
            {idx > 0 ? ", " : null}
            {isPi ? <strong className="pub-pi-author">{author}</strong> : author}
          </Fragment>
        );
      })}
    </>
  );
}
