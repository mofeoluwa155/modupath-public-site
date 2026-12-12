import { createHmac, randomBytes } from "node:crypto";
import { NextRequest, NextResponse, after } from "next/server";
import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getFirestore, FieldValue } from "firebase-admin/firestore";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

type Enquiry = {
  fullName: string;
  email: string;
  enquiryType: string;
  organisation: string;
  schoolRole: string;
  localAuthority: string;
  referralSource: string;
  subject: string;
  message: string;
};

const allowedTypes = new Set(["School", "Parent", "Student", "Other"]);
const allowedSchoolRoles = new Set([
  "Teacher",
  "Headteacher",
  "School Administrator",
  "Other"
]);
const allowedReferralSources = new Set([
  "Google Search",
  "Social media",
  "School recommendation",
  "Word of mouth",
  "Other"
]);

const RATE_LIMIT_MAX = 15;
const RATE_LIMIT_WINDOW_MS = 24 * 60 * 60 * 1000;
const BROWSER_ID_COOKIE = "modupath_browser_id";
const BROWSER_ID_PATTERN = /^[a-f0-9]{64}$/i;
const RATE_LIMIT_RECORD_TTL_MS = 48 * 60 * 60 * 1000;

class RateLimitError extends Error {
  retryAfterSeconds: number;

  constructor(retryAfterSeconds: number) {
    super("You have reached the enquiry limit for this browser. Please try again after the 24-hour limit resets.");
    this.name = "RateLimitError";
    this.retryAfterSeconds = retryAfterSeconds;
  }
}

function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char] || char);
}

function normalisePrivateKey(rawValue: string): string {
  let value = rawValue.trim();

  if (value.startsWith("{")) {
    try {
      const parsed: unknown = JSON.parse(value);
      if (
        parsed &&
        typeof parsed === "object" &&
        "private_key" in parsed &&
        typeof parsed.private_key === "string"
      ) {
        value = parsed.private_key;
      }
    } catch {
      // The format check below rejects invalid values safely.
    }
  }

  value = value
    .replace(/^["']|["']$/g, "")
    .replace(/\\n/g, "\n")
    .replace(/\r\n/g, "\n")
    .trim();

  if (
    !value.includes("-----BEGIN PRIVATE KEY-----") ||
    !value.includes("-----END PRIVATE KEY-----")
  ) {
    throw new Error(
      "Firebase private key format is invalid. FIREBASE_PRIVATE_KEY must contain the service account private_key in PEM format."
    );
  }

  return value;
}

function getDatabase() {
  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const rawPrivateKey = process.env.FIREBASE_PRIVATE_KEY;

  if (!projectId || !clientEmail || !rawPrivateKey) {
    throw new Error("Firebase server credentials are not configured.");
  }

  const privateKey = normalisePrivateKey(rawPrivateKey);

  try {
    const app = getApps()[0] || initializeApp({
      credential: cert({ projectId, clientEmail, privateKey })
    });
    return getFirestore(app);
  } catch {
    throw new Error(
      "Firebase credentials could not be initialised. Check that FIREBASE_CLIENT_EMAIL and FIREBASE_PRIVATE_KEY come from the same Firebase service-account JSON file."
    );
  }
}

async function enforceRateLimit(
  db: ReturnType<typeof getFirestore>,
  browserId: string
) {
  const signingKey = process.env.FIREBASE_PRIVATE_KEY;
  if (!signingKey) throw new Error("Rate-limit signing key is not configured.");

  // Store only a keyed digest of the random, first-party browser identifier.
  const browserDigest = createHmac("sha256", signingKey).update(browserId).digest("hex");
  const now = Date.now();
  const rateLimitRef = db.collection("enquiryRateLimits").doc(browserDigest);

  await db.runTransaction(async (transaction) => {
    const snapshot = await transaction.get(rateLimitRef);
    const data = snapshot.exists ? snapshot.data() : undefined;
    const windowStart = data?.windowStartedAt?.toMillis
      ? data.windowStartedAt.toMillis()
      : 0;
    const currentCount = Number(data?.count ?? 0);
    const windowExpired = !snapshot.exists || now >= windowStart + RATE_LIMIT_WINDOW_MS;

    if (!windowExpired && currentCount >= RATE_LIMIT_MAX) {
      const retryAfter = Math.max(
        1,
        Math.ceil((windowStart + RATE_LIMIT_WINDOW_MS - now) / 1000)
      );
      throw new RateLimitError(retryAfter);
    }

    const nextWindowStart = windowExpired ? now : windowStart;
    transaction.set(rateLimitRef, {
      count: windowExpired ? 1 : currentCount + 1,
      windowStartedAt: new Date(nextWindowStart),
      expiresAt: new Date(nextWindowStart + RATE_LIMIT_WINDOW_MS + RATE_LIMIT_RECORD_TTL_MS),
      updatedAt: FieldValue.serverTimestamp()
    });
  });

  // Opportunistically remove expired rate-limit records during normal form traffic.
  try {
    const expiredRecords = await db
      .collection("enquiryRateLimits")
      .where("expiresAt", "<=", new Date(now))
      .limit(25)
      .get();

    if (!expiredRecords.empty) {
      const batch = db.batch();
      expiredRecords.docs.forEach((document) => batch.delete(document.ref));
      await batch.commit();
    }
  } catch (cleanupError) {
    console.warn(
      "Modupath rate-limit cleanup did not complete:",
      cleanupError instanceof Error ? cleanupError.message : "Unknown cleanup error"
    );
  }
}

async function sendEnquiryNotification(
  enquiry: Enquiry,
  enquiryId: string,
  gmailUser: string,
  gmailPassword: string,
  recipient: string
) {
  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user: gmailUser, pass: gmailPassword },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000
  });

  const safe = {
    fullName: escapeHtml(enquiry.fullName),
    email: escapeHtml(enquiry.email),
    enquiryType: escapeHtml(enquiry.enquiryType),
    organisation: escapeHtml(enquiry.organisation || "Not provided"),
    schoolRole: escapeHtml(enquiry.schoolRole || "Not provided"),
    localAuthority: escapeHtml(enquiry.localAuthority || "Not provided"),
    referralSource: escapeHtml(enquiry.referralSource || "Not provided"),
    subject: escapeHtml(enquiry.subject),
    message: escapeHtml(enquiry.message).replace(/\n/g, "<br>")
  };

  const textBody = [
    "A new Modupath enquiry has been submitted.",
    "",
    "Reference: " + enquiryId,
    "Name: " + enquiry.fullName,
    "Email: " + enquiry.email,
    "Enquiry type: " + enquiry.enquiryType,
    "School name: " + (enquiry.organisation || "Not provided"),
    "Position: " + (enquiry.schoolRole || "Not provided"),
    "Local authority: " + (enquiry.localAuthority || "Not provided"),
    "How they heard about Modupath: " + (enquiry.referralSource || "Not provided"),
    "Subject: " + enquiry.subject,
    "",
    "Message:",
    enquiry.message
  ].join("\n");

  const htmlBody =
    '<div style="font-family:Arial,sans-serif;color:#182438;line-height:1.6;max-width:680px">' +
    '<h2 style="color:#0b1e3b">New Modupath enquiry</h2>' +
    '<p>A new enquiry has been submitted through the Modupath website.</p>' +
    '<table cellpadding="8" cellspacing="0" style="border-collapse:collapse;width:100%">' +
    '<tr><td><b>Reference</b></td><td>' + escapeHtml(enquiryId) + '</td></tr>' +
    '<tr><td><b>Full name</b></td><td>' + safe.fullName + '</td></tr>' +
    '<tr><td><b>Email</b></td><td>' + safe.email + '</td></tr>' +
    '<tr><td><b>Enquiry type</b></td><td>' + safe.enquiryType + '</td></tr>' +
    '<tr><td><b>School name</b></td><td>' + safe.organisation + '</td></tr>' +
    '<tr><td><b>Position</b></td><td>' + safe.schoolRole + '</td></tr>' +
    '<tr><td><b>Local authority</b></td><td>' + safe.localAuthority + '</td></tr>' +
    '<tr><td><b>How they heard about Modupath</b></td><td>' + safe.referralSource + '</td></tr>' +
    '<tr><td><b>Subject</b></td><td>' + safe.subject + '</td></tr>' +
    '</table><h3>Message</h3><p>' + safe.message + '</p>' +
    '<p style="color:#637087;font-size:12px">Reply directly to this email to respond to the sender.</p></div>';

  try {
    await transporter.sendMail({
      from: { name: "Modupath Enquiries", address: gmailUser },
      to: recipient,
      replyTo: enquiry.email,
      subject: "New Modupath enquiry: " + enquiry.subject,
      text: textBody,
      html: htmlBody
    });
  } finally {
    transporter.close();
  }
}

export async function POST(request: NextRequest) {
  let browserId: string | undefined;
  let issueBrowserCookie = false;

  try {
    const body = await request.json();

    // Quietly accept honeypot submissions without storing or emailing them.
    if (clean(body.website, 200)) {
      return NextResponse.json({ ok: true });
    }

    const enquiryType = clean(body.enquiryType, 30);
    const isSchoolEnquiry = enquiryType === "School";

    const enquiry: Enquiry = {
      fullName: clean(body.fullName, 100),
      email: clean(body.email, 254),
      enquiryType,
      organisation: isSchoolEnquiry ? clean(body.organisation, 150) : "",
      schoolRole: isSchoolEnquiry ? clean(body.schoolRole, 50) : "",
      localAuthority: isSchoolEnquiry ? clean(body.localAuthority, 100) : "",
      referralSource: clean(body.referralSource, 40),
      subject: clean(body.subject, 150),
      message: clean(body.message, 5000)
    };

    const confirmationEmail = clean(body.confirmEmail, 254);
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const problems: string[] = [];

    if (!enquiry.fullName) problems.push("enter your full name");
    if (!emailPattern.test(enquiry.email)) problems.push("enter a valid email address");
    if (!confirmationEmail || enquiry.email.toLowerCase() !== confirmationEmail.toLowerCase()) {
      problems.push("make sure both email addresses match");
    }
    if (!allowedTypes.has(enquiry.enquiryType)) problems.push("select an enquiry type");
    if (isSchoolEnquiry && !enquiry.organisation) problems.push("enter your school name");
    if (isSchoolEnquiry && !allowedSchoolRoles.has(enquiry.schoolRole)) {
      problems.push("select your position at the school");
    }
    if (enquiry.referralSource && !allowedReferralSources.has(enquiry.referralSource)) {
      problems.push("select a valid referral source");
    }
    if (!enquiry.subject) problems.push("enter a subject");
    if (!enquiry.message) problems.push("write a message");

    if (problems.length > 0) {
      return NextResponse.json(
        { error: "Please check the form: " + problems.join(", ") + "." },
        { status: 400 }
      );
    }

    const suppliedBrowserId = request.cookies.get(BROWSER_ID_COOKIE)?.value || "";
    if (BROWSER_ID_PATTERN.test(suppliedBrowserId)) {
      browserId = suppliedBrowserId;
    } else {
      browserId = randomBytes(32).toString("hex");
      issueBrowserCookie = true;
    }

    const db = getDatabase();
    await enforceRateLimit(db, browserId);

    // Save first. The visitor receives confirmation as soon as Firestore confirms the write.
    const doc = await db.collection("enquiries").add({
      ...enquiry,
      status: "new",
      createdAt: FieldValue.serverTimestamp(),
      source: "modupath-public-website"
    });

    const gmailUser = process.env.GMAIL_USER;
    const gmailPassword = process.env.GMAIL_APP_PASSWORD;
    const recipient = process.env.ENQUIRY_RECIPIENT || "rmofeoluwa@gmail.com";
    const notificationQueued = Boolean(gmailUser && gmailPassword);

    // Next.js after() keeps the email task alive after the response is sent on supported hosts.
    if (notificationQueued && gmailUser && gmailPassword) {
      after(async () => {
        try {
          await sendEnquiryNotification(
            enquiry,
            doc.id,
            gmailUser,
            gmailPassword,
            recipient
          );
        } catch (mailError) {
          console.error(
            "Modupath notification email failed:",
            mailError instanceof Error ? mailError.message : "Unknown email error"
          );
        }
      });
    }

    const response = NextResponse.json(
      { ok: true, enquiryId: doc.id, notificationQueued },
      { status: 201 }
    );
    if (issueBrowserCookie && browserId) {
      response.cookies.set(BROWSER_ID_COOKIE, browserId, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 365 * 24 * 60 * 60
      });
    }
    return response;
  } catch (error) {
    if (error instanceof RateLimitError) {
      const response = NextResponse.json(
        { error: error.message },
        {
          status: 429,
          headers: { "Retry-After": String(error.retryAfterSeconds) }
        }
      );
      if (issueBrowserCookie && browserId) {
        response.cookies.set(BROWSER_ID_COOKIE, browserId, {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite: "lax",
          path: "/",
          maxAge: 365 * 24 * 60 * 60
        });
      }
      return response;
    }

    console.error(
      "Modupath enquiry API error:",
      error instanceof Error ? error.message : "Unknown error"
    );
    return NextResponse.json(
      { error: "We could not save your enquiry just now. Please try again later or email rmofeoluwa@gmail.com." },
      { status: 503 }
    );
  }
}
