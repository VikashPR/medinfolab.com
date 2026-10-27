import { NextRequest, NextResponse } from "next/server";
import { syncOpenAlexPublications } from "@/lib/openalex-sync";

export const dynamic = "force-dynamic";
export const maxDuration = 60; // Allow up to 60 seconds for bulk sync

async function handleSync(req: NextRequest) {
  try {
    const cronSecret = process.env.CRON_SECRET;
    const authHeader = req.headers.get("authorization");
    const searchParams = req.nextUrl.searchParams;
    const querySecret = searchParams.get("secret");

    // If CRON_SECRET is configured, require either Bearer token or ?secret= query param
    if (cronSecret) {
      const token = authHeader?.replace(/^Bearer\s+/i, "");
      if (token !== cronSecret && querySecret !== cronSecret) {
        return NextResponse.json(
          { success: false, error: "Unauthorized. Invalid or missing CRON_SECRET." },
          { status: 401 }
        );
      }
    }

    const apiKey = searchParams.get("apiKey") || process.env.OPENALEX_API_KEY;
    const authorId = searchParams.get("authorId") || process.env.OPENALEX_AUTHOR_ID;

    const result = await syncOpenAlexPublications({ apiKey, authorId });

    return NextResponse.json({
      timestamp: new Date().toISOString(),
      ...result,
    });
  } catch (error: any) {
    console.error("OpenAlex Sync Error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Failed to synchronize OpenAlex publications.",
      },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  return handleSync(req);
}

export async function POST(req: NextRequest) {
  return handleSync(req);
}
