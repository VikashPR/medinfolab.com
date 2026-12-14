import type { Publication as ContentPublication } from "@/lib/content";
import fallbackData from "@/data/publications.json";
import patentsData from "@/data/patents.json";

export interface NormalizedPublication {
  id: string;
  title: string;
  authors: string;
  venue: string;
  year: number;
  type: string;
  isPatent: boolean;
  abstract: string;
  url?: string;
  pdfUrl?: string;
  thumbnailUrl?: string;
  doi?: string;
  bibtex?: string;
}

export function normalizePublicationType(rawType?: string): string {
  const lower = (rawType || "").trim().toLowerCase();
  if (lower.includes("patent")) return "Patent";
  if (lower.includes("preprint")) return "Preprint";
  if (lower.includes("conference") || lower.includes("proceedings")) return "Conference";
  if (lower.includes("book")) return "Book chapter";
  if (lower.includes("journal")) return "Journal";
  return rawType?.trim() || "Journal";
}

export function normalizeContentPublication(
  p: ContentPublication & {
    journal?: string;
    topic?: string;
    doiUrl?: string;
    pdfUrl?: string;
    thumbnailUrl?: string;
    bibtex?: string;
  },
): NormalizedPublication {
  const authors = Array.isArray(p.authors)
    ? p.authors.join(", ")
    : String(p.authors || "MInDH Lab").trim();

  const venue = (p.venue || p.journal || "").trim();
  const type = normalizePublicationType(p.type || p.topic);
  const rawUrl = (p.url || p.doiUrl || "").trim();
  const doiMatch = rawUrl.match(/doi\.org\/(10\.\d{4,9}\/[^\s]+)/i);
  const validUrl = /^https?:\/\//i.test(rawUrl) ? rawUrl : undefined;

  const rawPdfUrl = (p.pdfUrl || "").trim();
  const validPdfUrl = /^https?:\/\//i.test(rawPdfUrl) ? rawPdfUrl : undefined;
  const rawThumb = (p.thumbnailUrl || "").trim();

  return {
    id: p.id,
    title: (p.title || "Untitled Publication").trim(),
    authors,
    venue,
    year: Number(p.year) || 2026,
    type,
    isPatent: type === "Patent",
    abstract: (p.abstract || "").trim(),
    url: validUrl,
    pdfUrl: validPdfUrl,
    thumbnailUrl: rawThumb || undefined,
    doi: doiMatch?.[1],
    bibtex: p.bibtex,
  };
}

export function mergeWithPatents(
  baseItems: NormalizedPublication[],
): NormalizedPublication[] {
  const existingTitles = new Set(
    baseItems.map((item) => item.title.trim().toLowerCase()),
  );

  const staticPatents: NormalizedPublication[] = (
    patentsData as Array<{
      id: string;
      status: string;
      applicationNumber: string;
      year: number;
      title: string;
      authors: string;
    }>
  )
    .filter((p) => !existingTitles.has(p.title.trim().toLowerCase()))
    .map((p) => ({
      id: p.id,
      title: p.title,
      authors: p.authors,
      venue: `${p.status} · ${p.applicationNumber}`,
      year: p.year,
      type: "Patent",
      isPatent: true,
      abstract: "",
    }));

  return [...baseItems, ...staticPatents];
}

export function normalizeFallbackJsonPublication(item: {
  id: string;
  year: number;
  type: string;
  citation: string;
  doi?: string;
  url?: string;
}): NormalizedPublication {
  const raw = item.citation
    .replace(/(?:https?:\/\/doi\.org\/|doi:\s*)?10\.\d{4,9}\/[^\s]+[.]?/i, "")
    .trim()
    .replace(/[,;]\s*$/, "");

  const parts = raw
    .split(".")
    .map((s) => s.trim())
    .filter(Boolean);

  const authors = parts[0] || "MInDH Lab";
  const title = parts[1] || raw;
  const venue = parts.slice(2).join(". ") || "";
  const type = normalizePublicationType(item.type);

  return {
    id: item.id,
    title,
    authors,
    venue,
    year: Number(item.year) || 2026,
    type,
    isPatent: type === "Patent",
    abstract: "",
    doi: item.doi,
    url: item.doi ? `https://doi.org/${item.doi}` : item.url,
  };
}

export function publicationCatalog(records: ContentPublication[]) {
  return mergeWithPatents(
    records.length
      ? records.map(normalizeContentPublication)
      : fallbackData.map(normalizeFallbackJsonPublication),
  );
}

const previewLimit = 4;

export function publicationPreview(records: ContentPublication[]) {
  const catalog = publicationCatalog(records).sort((a, b) => b.year - a.year);
  const latest = (patents: boolean) => catalog
    .filter((item) => item.isPatent === patents)
    .slice(0, previewLimit)
    .map(({ abstract, bibtex, ...preview }) => preview);

  return { publicationsPreview: latest(false), patentsPreview: latest(true) };
}
