import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import {
  isFirebaseAdminConfigured,
  upsertFirestoreDocument,
} from "@/lib/firebase-admin-rest";

export const dynamic = "force-dynamic";

const DEFAULT_LINKEDIN_URL =
  "https://www.linkedin.com/company/medical-informatics-and-digital-health-lab";

function isAuthorized(req: NextRequest): boolean {
  const secret = process.env.LINKEDIN_WEBHOOK_SECRET || process.env.CRON_SECRET;
  if (!secret) return false;

  const authHeader = req.headers.get("authorization") || "";
  const bearer = authHeader.replace(/^Bearer\s+/i, "").trim();
  const headerSecret = (req.headers.get("x-webhook-secret") || "").trim();
  const querySecret = (req.nextUrl.searchParams.get("secret") || "").trim();

  return (
    bearer === secret || headerSecret === secret || querySecret === secret
  );
}

function deriveTitle(rawTitle: string | undefined, bodyText: string): string {
  const explicit = (rawTitle || "").trim();
  if (explicit) return explicit;

  const firstLine = bodyText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .find(Boolean);
  if (!firstLine) return "Lab LinkedIn Update";

  const firstSentence = firstLine.split(/(?<=[.!?])\s+/)[0] || firstLine;
  if (firstSentence.length <= 90) return firstSentence;
  return `${firstSentence.slice(0, 87).trimEnd()}...`;
}

function normalizeDate(rawDate: unknown): string {
  if (typeof rawDate === "number" && Number.isFinite(rawDate)) {
    const ms = rawDate < 1e12 ? rawDate * 1000 : rawDate;
    return new Date(ms).toISOString().split("T")[0];
  }
  if (typeof rawDate === "string" && rawDate.trim()) {
    const trimmed = rawDate.trim();
    if (/^\d+$/.test(trimmed)) {
      const n = Number(trimmed);
      const ms = n < 1e12 ? n * 1000 : n;
      return new Date(ms).toISOString().split("T")[0];
    }
    const parsed = new Date(trimmed);
    if (!Number.isNaN(parsed.getTime())) {
      return parsed.toISOString().split("T")[0];
    }
  }
  return new Date().toISOString().split("T")[0];
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 64);
}

function buildPostUrl(
  rawUrl: string | undefined,
  rawId: string | undefined,
): string {
  const trimmed = (rawUrl || "").trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (rawId && rawId.startsWith("urn:li:")) {
    return `https://www.linkedin.com/feed/update/${rawId}`;
  }
  return DEFAULT_LINKEDIN_URL;
}

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json(
      { success: false, error: "Unauthorized" },
      { status: 401 },
    );
  }
  return NextResponse.json({
    success: true,
    endpoint: "/api/webhooks/linkedin-news",
    firebaseAdminConfigured: isFirebaseAdminConfigured(),
  });
}

export async function POST(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json(
      {
        success: false,
        error: "Unauthorized. Provide a valid Bearer token or x-webhook-secret.",
      },
      { status: 401 },
    );
  }

  try {
    const body = (await req.json()) as Record<string, unknown>;

    const rawText = String(
      body.summary ??
        body.text ??
        body.commentary ??
        body.description ??
        body.content ??
        body.message ??
        "",
    ).trim();

    const rawTitle =
      typeof body.title === "string" ? body.title.trim() : undefined;

    if (!rawText && !rawTitle) {
      return NextResponse.json(
        {
          success: false,
          error: "Payload must include post text (summary/text/commentary) or title.",
        },
        { status: 400 },
      );
    }

    const title = deriveTitle(rawTitle, rawText);
    const summary = rawText || title;
    const date = normalizeDate(
      body.date ?? body.publishedAt ?? body.createdAt ?? body.created,
    );

    const rawId = String(body.id ?? body.urn ?? body.postId ?? "").trim();
    const safeSuffix = rawId
      ? rawId.replace(/[^a-zA-Z0-9_-]/g, "-")
      : crypto
          .createHash("sha1")
          .update(`${title}|${summary}|${date}`)
          .digest("hex")
          .slice(0, 16);

    const docId = `linkedin-${safeSuffix}`;
    const slug = slugify(title) || docId;

    const rawImage = String(
      body.imageUrl ?? body.image ?? body.mediaUrl ?? body.thumbnail ?? "",
    ).trim();
    const imageUrl = /^https?:\/\//i.test(rawImage) ? rawImage : "";

    const url = buildPostUrl(
      String(body.url ?? body.postUrl ?? body.permalink ?? ""),
      rawId || undefined,
    );

    const category =
      typeof body.category === "string" && body.category.trim()
        ? body.category.trim()
        : "LinkedIn";

    const newsDoc = {
      id: docId,
      slug,
      title,
      summary,
      description: summary,
      date,
      category,
      imageUrl,
      url,
      published: true,
      order: Number(body.order) || 1,
      source: "linkedin",
      updatedAt: new Date().toISOString(),
    };

    await upsertFirestoreDocument("news", docId, newsDoc);

    return NextResponse.json({
      success: true,
      id: docId,
      news: newsDoc,
    });
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "Failed to process LinkedIn webhook.";
    console.error("LinkedIn Webhook Error:", err);
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 },
    );
  }
}
