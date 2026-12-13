import { initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { logger } from "firebase-functions";
import { onRequest } from "firebase-functions/v2/https";
import { onSchedule } from "firebase-functions/v2/scheduler";

initializeApp();
const db = getFirestore();

const DEFAULT_AUTHOR_ID = "A5058599157";
const OPENALEX_SELECT_FIELDS = [
  "id",
  "title",
  "publication_year",
  "publication_date",
  "type",
  "biblio",
  "doi",
  "primary_location",
  "locations",
  "open_access",
  "best_oa_location",
  "authorships",
  "cited_by_count",
  "abstract_inverted_index",
].join(",");

interface OpenAlexAuthor {
  author?: {
    display_name?: string;
  };
}

interface OpenAlexLocation {
  landing_page_url?: string;
  pdf_url?: string;
  source?: {
    display_name?: string;
    homepage_url?: string;
    type?: string;
  };
}

interface OpenAlexWork {
  id?: string;
  title?: string;
  publication_year?: number;
  publication_date?: string;
  type?: string;
  doi?: string;
  cited_by_count?: number;
  abstract_inverted_index?: Record<string, number[]> | null;
  biblio?: {
    volume?: string | number;
    issue?: string | number;
  };
  primary_location?: OpenAlexLocation;
  locations?: OpenAlexLocation[];
  best_oa_location?: {
    pdf_url?: string;
  };
  open_access?: {
    oa_url?: string;
  };
  authorships?: OpenAlexAuthor[];
}

interface TransformedPublication {
  id: string;
  slug: string;
  title: string;
  authors: string[];
  venue: string;
  year: number;
  type: string;
  abstract: string;
  bibtex: string;
  url: string;
  pdfUrl?: string;
  order: number;
  citations: number;
  publicationDate: string;
  source: string;
  updatedAt: string;
}

function generateBibTeX(params: {
  title: string;
  authors: string[];
  venue: string;
  year: number | string;
  type: string;
  url?: string;
  doi?: string;
  volume?: string | number;
  issue?: string | number;
}): string {
  const firstAuthor = params.authors[0] || "Ganapathy";
  const authorLastName =
    firstAuthor.split(" ").pop()?.replace(/[^\w]/g, "") || "Author";
  const firstWordTitle =
    params.title.split(" ")[0]?.replace(/[^\w]/g, "") || "Paper";
  const citeKey = `${authorLastName.toLowerCase()}${params.year}${firstWordTitle.toLowerCase()}`;

  const lowerType = params.type.toLowerCase();
  const entryType =
    lowerType.includes("conference") || lowerType.includes("proceedings")
      ? "inproceedings"
      : lowerType.includes("book")
      ? "incollection"
      : "article";

  const authorsFormatted = params.authors.join(" and ");

  let bib = `@${entryType}{${citeKey},\n`;
  bib += `  title = {${params.title}},\n`;
  bib += `  author = {${authorsFormatted}},\n`;
  bib +=
    entryType === "article"
      ? `  journal = {${params.venue}},\n`
      : `  booktitle = {${params.venue}},\n`;
  bib += `  year = {${params.year}}`;

  if (params.volume) bib += `,\n  volume = {${params.volume}}`;
  if (params.issue) bib += `,\n  number = {${params.issue}}`;

  if (params.doi) {
    const cleanDoi = params.doi.replace(/^https?:\/\/doi\.org\//i, "");
    bib += `,\n  doi = {${cleanDoi}}`;
  }

  if (params.url && params.url !== "#") {
    bib += `,\n  url = {${params.url}}`;
  }

  bib += `\n}`;
  return bib;
}

function cleanAbstract(raw: string): string {
  if (!raw) return "";
  return raw
    .trim()
    .replace(/^(abstract\s*[:—–-]?\s*)/i, "")
    .replace(/<[^>]+>/g, "")
    .trim();
}

function reconstructAbstract(
  invertedIndex?: Record<string, number[]> | null,
): string {
  if (!invertedIndex) return "";
  const entries: Array<[number, string]> = [];
  for (const [word, positions] of Object.entries(invertedIndex)) {
    for (const pos of positions) {
      entries.push([pos, word]);
    }
  }
  entries.sort((a, b) => a[0] - b[0]);
  return cleanAbstract(entries.map(([, word]) => word).join(" "));
}

function extractVenueInfo(work: OpenAlexWork): {
  category: string;
  venueName: string;
} {
  let source = work.primary_location?.source;
  if (!source && Array.isArray(work.locations)) {
    for (const loc of work.locations) {
      if (loc?.source) {
        source = loc.source;
        break;
      }
    }
  }
  source = source || {};

  const venueName = source.display_name || "Venue Not Listed";
  const sourceType = (source.type || "").toLowerCase();
  const workType = (work.type || "").toLowerCase();

  let category = "Journal article";
  if (
    sourceType.includes("conference") ||
    workType.includes("proceedings") ||
    workType.includes("conference")
  ) {
    category = "Conference paper";
  } else if (sourceType.includes("journal") || workType.includes("article")) {
    category = "Journal article";
  } else if (
    sourceType.includes("repository") ||
    workType.includes("preprint")
  ) {
    category = "Preprint";
  } else if (sourceType.includes("book") || workType.includes("book")) {
    category = "Book chapter";
  } else {
    category =
      workType
        .replace(/-/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase()) || "Other";
  }

  const vol = work.biblio?.volume;
  const iss = work.biblio?.issue;
  const extra =
    vol && iss ? ` (Vol. ${vol}, Issue ${iss})` : vol ? ` (Vol. ${vol})` : "";

  return {
    category,
    venueName: `${venueName}${extra}`,
  };
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/--+/g, "-")
    .slice(0, 100);
}

async function fetchPublicationsSingleCall(): Promise<TransformedPublication[]> {
  const apiKey = process.env.OPENALEX_API_KEY?.trim();
  const rawAuthorId = (
    process.env.OPENALEX_AUTHOR_ID || DEFAULT_AUTHOR_ID
  ).trim();
  const authorId = rawAuthorId.includes("/")
    ? rawAuthorId.split("/").pop() || DEFAULT_AUTHOR_ID
    : rawAuthorId;

  const url = new URL("https://api.openalex.org/works");
  url.searchParams.set("filter", `author.id:${authorId}`);
  url.searchParams.set("per_page", "200");
  url.searchParams.set("page", "1");
  url.searchParams.set("sort", "publication_date:desc");
  url.searchParams.set("select", OPENALEX_SELECT_FIELDS);
  if (apiKey) {
    url.searchParams.set("api_key", apiKey);
  }

  const res = await fetch(url.toString(), {
    headers: {
      "User-Agent": "MINDHLab/1.0 (mailto:medinfolab@bme.iith.ac.in)",
    },
    signal: AbortSignal.timeout(15000),
  });

  if (!res.ok) {
    throw new Error(
      `OpenAlex API returned ${res.status}: ${res.statusText}`,
    );
  }

  const payload = (await res.json()) as {
    results?: OpenAlexWork[];
    meta?: { count?: number };
  };
  const works = Array.isArray(payload.results) ? payload.results : [];

  works.sort((a, b) => {
    const dateA = a.publication_date || "1900-01-01";
    const dateB = b.publication_date || "1900-01-01";
    if (dateA !== dateB) return dateB.localeCompare(dateA);
    return (b.title || "").localeCompare(a.title || "");
  });

  const nowIso = new Date().toISOString();

  return works.map((w, idx) => {
    const rawId = (w.id || "").split("/").pop() || `work-${idx}`;
    const docId = `openalex-${rawId}`;
    const title = w.title || "Untitled Paper";
    const year =
      w.publication_year ||
      (w.publication_date
        ? parseInt(w.publication_date.slice(0, 4), 10)
        : new Date().getFullYear());
    const { category, venueName } = extractVenueInfo(w);
    const abstract = reconstructAbstract(w.abstract_inverted_index);

    const paperLink =
      w.doi ||
      w.primary_location?.landing_page_url ||
      w.open_access?.oa_url ||
      w.id ||
      "#";

    const oaUrl = w.open_access?.oa_url;
    const pdfUrl =
      w.best_oa_location?.pdf_url ||
      w.primary_location?.pdf_url ||
      (typeof oaUrl === "string" && oaUrl.toLowerCase().endsWith(".pdf")
        ? oaUrl
        : "");

    const authors = (w.authorships || [])
      .map((entry) => entry.author?.display_name)
      .filter((name): name is string => Boolean(name));
    const safeAuthors = authors.length > 0 ? authors : ["Nagarajan Ganapathy"];

    const bibtex = generateBibTeX({
      title,
      authors: safeAuthors,
      venue: venueName,
      year,
      type: category,
      url: paperLink,
      doi: w.doi,
      volume: w.biblio?.volume,
      issue: w.biblio?.issue,
    });

    return {
      id: docId,
      slug: slugify(title) || docId,
      title,
      authors: safeAuthors,
      venue: venueName,
      year,
      type: category,
      abstract,
      bibtex,
      url: paperLink,
      ...(pdfUrl ? { pdfUrl } : {}),
      order: idx + 1,
      citations: w.cited_by_count || 0,
      publicationDate: w.publication_date || "",
      source: "openalex",
      updatedAt: nowIso,
    };
  });
}

async function runPublicationsSync() {
  const publications = await fetchPublicationsSingleCall();
  const chunkSize = 400;
  let synced = 0;

  for (let i = 0; i < publications.length; i += chunkSize) {
    const chunk = publications.slice(i, i + chunkSize);
    const batch = db.batch();
    for (const pub of chunk) {
      const ref = db.collection("publications").doc(pub.id);
      batch.set(ref, pub, { merge: true });
    }
    await batch.commit();
    synced += chunk.length;
  }

  const syncedAt = new Date().toISOString();
  await db
    .collection("settings")
    .doc("publications-sync")
    .set(
      {
        lastSyncedAt: syncedAt,
        lastStatus: "ok",
        total: publications.length,
        synced,
      },
      { merge: true },
    );

  return {
    success: true,
    total: publications.length,
    synced,
    syncedAt,
  };
}

/**
 * Scheduled Cloud Function: runs once every 12 hours, makes 1 OpenAlex API call,
 * and merges all publications into the Firestore `publications` collection.
 */
export const syncPublicationsEvery12Hours = onSchedule(
  {
    schedule: "every 12 hours",
    timeZone: "Asia/Kolkata",
    region: "asia-south1",
    memory: "256MiB",
    timeoutSeconds: 60,
    retryCount: 0,
  },
  async () => {
    try {
      const result = await runPublicationsSync();
      logger.info("Scheduled OpenAlex sync completed", result);
    } catch (error) {
      logger.error("Scheduled OpenAlex sync failed", error);
      throw error;
    }
  },
);

/**
 * Optional HTTPS trigger for manual sync verification (protected by SYNC_SECRET if set).
 */
export const syncPublicationsNow = onRequest(
  {
    region: "asia-south1",
    memory: "256MiB",
    timeoutSeconds: 60,
  },
  async (req, res) => {
    const secret = process.env.SYNC_SECRET?.trim();
    if (secret) {
      const token = req.headers.authorization?.replace(/^Bearer\s+/i, "");
      if (token !== secret && req.query.secret !== secret) {
        res.status(401).json({ success: false, error: "Unauthorized" });
        return;
      }
    }

    try {
      const result = await runPublicationsSync();
      logger.info("Manual OpenAlex sync completed", result);
      res.json(result);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Failed to sync publications";
      logger.error("Manual OpenAlex sync failed", error);
      res.status(500).json({ success: false, error: message });
    }
  },
);
