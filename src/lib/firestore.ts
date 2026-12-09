import https from "node:https";

const FIREBASE_PROJECT_ID =
  process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "medinfolabdotcom";

const FIRESTORE_REST_BASE = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
  FIREBASE_PROJECT_ID,
)}/databases/(default)/documents`;

// Reuse IPv4 TLS sockets across parallel SSR/API reads and avoid Node undici IPv6 timeout stalls.
const firestoreAgent = new https.Agent({
  keepAlive: true,
  maxSockets: 10,
  family: 4,
});

type RestFirestoreValue = {
  stringValue?: string;
  integerValue?: string;
  doubleValue?: number;
  booleanValue?: boolean;
  nullValue?: null;
  timestampValue?: string;
  arrayValue?: { values?: RestFirestoreValue[] };
  mapValue?: { fields?: Record<string, RestFirestoreValue> };
};

interface RestFirestoreDocument {
  name: string;
  fields?: Record<string, RestFirestoreValue>;
}

interface RestListResponse {
  documents?: RestFirestoreDocument[];
  nextPageToken?: string;
}

function decodeFirestoreValue(val: RestFirestoreValue | undefined): unknown {
  if (!val) return undefined;
  if (val.stringValue !== undefined) return val.stringValue;
  if (val.integerValue !== undefined) return Number(val.integerValue);
  if (val.doubleValue !== undefined) return Number(val.doubleValue);
  if (val.booleanValue !== undefined) return val.booleanValue;
  if (val.nullValue !== undefined) return null;
  if (val.timestampValue !== undefined) return val.timestampValue;
  if (val.arrayValue) {
    return (val.arrayValue.values || []).map(decodeFirestoreValue);
  }
  if (val.mapValue) {
    return decodeFirestoreFields(val.mapValue.fields);
  }
  return undefined;
}

function decodeFirestoreFields(
  fields?: Record<string, RestFirestoreValue>,
): Record<string, unknown> {
  const result: Record<string, unknown> = {};
  if (!fields) return result;
  for (const [key, value] of Object.entries(fields)) {
    const decoded = decodeFirestoreValue(value);
    if (decoded !== undefined) {
      result[key] = decoded;
    }
  }
  return result;
}

function mapRestDocument<T>(doc: RestFirestoreDocument): T {
  const id = doc.name.split("/").pop() || "";
  return {
    id,
    ...decodeFirestoreFields(doc.fields),
  } as T;
}

function sortOrderValue(item: unknown): number {
  if (!item || typeof item !== "object") return 9999;
  const record = item as { order?: unknown; orderIndex?: unknown };
  const raw = record.order ?? record.orderIndex;
  const parsed = Number(raw);
  return Number.isFinite(parsed) ? parsed : 9999;
}

function requestJsonOnce<T>(
  url: string,
  timeoutMs = 15000,
): Promise<{ status: number; data: T | null }> {
  return new Promise((resolve, reject) => {
    let settled = false;
    let req: ReturnType<typeof https.get>;

    const timer = setTimeout(() => {
      if (!settled) {
        settled = true;
        req?.destroy(new Error(`Firestore REST timeout after ${timeoutMs}ms`));
      }
    }, timeoutMs);

    const finishResolve = (val: { status: number; data: T | null }) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve(val);
    };

    const finishReject = (err: unknown) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      reject(err);
    };

    req = https.get(
      url,
      {
        agent: firestoreAgent,
        headers: {
          Accept: "application/json",
        },
      },
      (res) => {
        const status = res.statusCode ?? 0;
        const chunks: Buffer[] = [];
        res.on("data", (chunk: Buffer) => chunks.push(chunk));
        res.on("end", () => {
          if (status === 403 || status === 404) {
            finishResolve({ status, data: null });
            return;
          }
          const body = Buffer.concat(chunks).toString("utf8");
          if (status < 200 || status >= 300) {
            finishReject(
              new Error(`Firestore REST HTTP ${status}: ${body.slice(0, 180)}`),
            );
            return;
          }
          try {
            finishResolve({ status, data: JSON.parse(body) as T });
          } catch (parseErr) {
            finishReject(parseErr);
          }
        });
        res.on("error", finishReject);
      },
    );

    req.on("error", finishReject);
  });
}

async function fetchFirestoreJson<T>(url: string): Promise<T | null> {
  const maxAttempts = 2;
  let lastError: unknown;

  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      const result = await requestJsonOnce<T>(url, 15000);
      return result.data;
    } catch (err) {
      lastError = err;
      if (attempt < maxAttempts) {
        await new Promise((r) => setTimeout(r, 200));
      }
    }
  }

  throw lastError;
}

/** Fetch all documents from a public Firestore collection over IPv4 keep-alive REST without client SDK overhead. */
export async function getCollection<T>(collectionName: string): Promise<T[]> {
  try {
    const items: T[] = [];
    let pageToken: string | undefined;

    do {
      const params = new URLSearchParams({ pageSize: "500" });
      if (pageToken) {
        params.set("pageToken", pageToken);
      }

      const url = `${FIRESTORE_REST_BASE}/${encodeURIComponent(
        collectionName,
      )}?${params.toString()}`;

      const payload = await fetchFirestoreJson<RestListResponse>(url);
      if (!payload) {
        return [];
      }
      if (Array.isArray(payload.documents)) {
        for (const doc of payload.documents) {
          items.push(mapRestDocument<T>(doc));
        }
      }
      pageToken = payload.nextPageToken;
    } while (pageToken);

    items.sort((a, b) => sortOrderValue(a) - sortOrderValue(b));
    return items;
  } catch (error) {
    console.warn(`Firestore REST fallback for collection "${collectionName}":`, error);
    return [];
  }
}

/** Fetch a single public Firestore document over IPv4 keep-alive REST without client SDK overhead. */
export async function getDocument<T>(
  collectionName: string,
  docId: string,
): Promise<T | null> {
  try {
    const url = `${FIRESTORE_REST_BASE}/${encodeURIComponent(
      collectionName,
    )}/${encodeURIComponent(docId)}`;

    const doc = await fetchFirestoreJson<RestFirestoreDocument>(url);
    return doc ? mapRestDocument<T>(doc) : null;
  } catch (error) {
    console.warn(
      `Firestore REST fallback for doc "${collectionName}/${docId}":`,
      error,
    );
    return null;
  }
}
