import { createHash } from "node:crypto";
import { enquirySubject, labInbox, parseEnquiry } from "@/lib/contact";

const maxBytes = 32_768;
const recent = new Map<string, number>();

// Per-instance burst protection. The hosting edge should also limit POST /api/contact.
function rateLimited(key: string) {
  const now = Date.now();
  for (const [entry, expires] of recent) {
    if (expires <= now) recent.delete(entry);
  }
  if (recent.has(key) || recent.size >= 10) return true;
  recent.set(key, now + 30_000);
  return false;
}

function failure(status: number) {
  return Response.json({ success: false }, { status });
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) return failure(403);
  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") {
    return failure(415);
  }
  if (Number(request.headers.get("content-length")) > maxBytes) return failure(413);
  const reader = request.body?.getReader();
  if (!reader) return failure(400);
  let body = "";
  try {
    const decoder = new TextDecoder("utf-8", { fatal: true });
    let bytes = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > maxBytes) {
        await reader.cancel();
        return failure(413);
      }
      body += decoder.decode(value, { stream: true });
    }
    body += decoder.decode();
  } catch {
    return failure(400);
  }

  let data;
  try {
    data = JSON.parse(body);
  } catch {
    return failure(400);
  }
  const enquiry = parseEnquiry(data);
  if (!enquiry || data.website) return failure(400);

  const token = process.env.RESEND_API_KEY?.trim();
  const from = process.env.CONTACT_FROM?.trim();
  if (!token || !from) return failure(503);

  const digest = (input: string) => createHash("sha256").update(input).digest("hex");
  const key = digest(enquiry.email.toLowerCase());
  if (rateLimited(key)) return failure(429);

  try {
    const result = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `enquiry-${digest(enquiry.text)}`,
      },
      signal: AbortSignal.timeout(10_000),
      body: JSON.stringify({
        from,
        to: [labInbox],
        reply_to: enquiry.email,
        subject: enquirySubject,
        text: enquiry.text,
      }),
    });
    if (result.ok && (await result.json())?.id) {
      return Response.json({ success: true });
    }
  } catch {
    // Never log message contents or expose the provider response.
  }
  recent.delete(key);
  return failure(502);
}
