import { timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getFirestore, Timestamp } from "firebase-admin/firestore";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function normalisePrivateKey(rawValue: string): string {
  let value = rawValue.trim();
  if (value.startsWith("{")) {
    const parsed: unknown = JSON.parse(value);
    if (parsed && typeof parsed === "object" && "private_key" in parsed &&
      typeof parsed.private_key === "string") value = parsed.private_key;
  }
  value = value.replace(/^["']|["']$/g, "").replace(/\\n/g, "\n").replace(/\\r\\n/g, "\n").trim();
  if (!value.includes("-----BEGIN PRIVATE KEY-----") || !value.includes("-----END PRIVATE KEY-----")) {
    throw new Error("Firebase private key format is invalid.");
  }
  return value;
}

function getDatabase() {
  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const rawPrivateKey = process.env.FIREBASE_PRIVATE_KEY;
  if (!projectId || !clientEmail || !rawPrivateKey) throw new Error("Firebase server credentials are not configured.");
  const app = getApps()[0] || initializeApp({
    credential: cert({ projectId, clientEmail, privateKey: normalisePrivateKey(rawPrivateKey) })
  });
  return getFirestore(app);
}

function isAuthorised(request: NextRequest): boolean {
  const secret = process.env.CRON_SECRET;
  const supplied = request.headers.get("authorization") || "";
  if (!secret || !supplied.startsWith("Bearer ")) return false;
  const token = supplied.slice(7);
  const expectedBuffer = Buffer.from(secret);
  const suppliedBuffer = Buffer.from(token);
  return expectedBuffer.length === suppliedBuffer.length && timingSafeEqual(expectedBuffer, suppliedBuffer);
}

export async function GET(request: NextRequest) {
  if (!isAuthorised(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const db = getDatabase();
    const cutoff = Timestamp.fromDate(new Date(Date.now() - 30 * 24 * 60 * 60 * 1000));
    let deleted = 0;
    const maxBatches = 10;
    const batchSize = 400;

    // Re-query the oldest eligible records after each deletion batch.
    // The cap prevents a single scheduled invocation from running indefinitely.
    for (let batchNumber = 0; batchNumber < maxBatches; batchNumber += 1) {
      const expired = await db.collection("enquiries")
        .where("createdAt", "<=", cutoff)
        .orderBy("createdAt", "asc")
        .limit(batchSize)
        .get();

      if (expired.empty) break;

      const batch = db.batch();
      expired.docs.forEach((document) => batch.delete(document.ref));
      await batch.commit();
      deleted += expired.size;

      if (expired.size < batchSize) break;
    }

    return NextResponse.json({
      ok: true,
      deleted,
      cutoff: cutoff.toDate().toISOString(),
      note: "Only documents in the enquiries collection with createdAt older than 30 days are eligible."
    });
  } catch (error) {
    console.error("Modupath enquiry retention cleanup failed:",
      error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json({ error: "Enquiry cleanup could not be completed." }, { status: 500 });
  }
}
