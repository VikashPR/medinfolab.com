const FIREBASE_PROJECT_ID =
  process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "medinfolabdotcom";

const FIRESTORE_REST_BASE = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
  FIREBASE_PROJECT_ID,
)}/databases/(default)/documents`;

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

/** Fetch all documents from a public Firestore collection over REST without client SDK WebChannel overhead. */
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

      const res = await fetch(url, {
        cache: "no-store",
        signal: AbortSignal.timeout(10000),
      });

      if (res.status === 403 || res.status === 404) {
        return [];
      }
      if (!res.ok) {
        throw new Error(`Firestore REST ${res.status} for "${collectionName}"`);
      }

      const payload = (await res.json()) as RestListResponse;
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
    console.error(`Error querying Firestore collection "${collectionName}":`, error);
    return [];
  }
}

/** Fetch a single public Firestore document over REST without client SDK overhead. */
export async function getDocument<T>(
  collectionName: string,
  docId: string,
): Promise<T | null> {
  try {
    const url = `${FIRESTORE_REST_BASE}/${encodeURIComponent(
      collectionName,
    )}/${encodeURIComponent(docId)}`;

    const res = await fetch(url, {
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });

    if (res.status === 403 || res.status === 404) {
      return null;
    }
    if (!res.ok) {
      throw new Error(
        `Firestore REST ${res.status} for "${collectionName}/${docId}"`,
      );
    }

    const doc = (await res.json()) as RestFirestoreDocument;
    return mapRestDocument<T>(doc);
  } catch (error) {
    console.error(
      `Error reading Firestore doc "${collectionName}/${docId}":`,
      error,
    );
    return null;
  }
}
