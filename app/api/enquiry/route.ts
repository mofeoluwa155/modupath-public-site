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
  subject: string;
  message: string;
};

const allowedTypes = new Set(["School", "Parent", "Teacher", "Student", "Other"]);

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
    "School / organisation: " + (enquiry.organisation || "Not provided"),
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
    '<tr><td><b>School / organisation</b></td><td>' + safe.organisation + '</td></tr>' +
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
  try {
    const body = await request.json();

    // Quietly accept honeypot submissions without storing or emailing them.
    if (clean(body.website, 200)) {
      return NextResponse.json({ ok: true });
    }

    const enquiry: Enquiry = {
      fullName: clean(body.fullName, 100),
      email: clean(body.email, 254).toLowerCase(),
      enquiryType: clean(body.enquiryType, 30),
      organisation: clean(body.organisation, 150),
      subject: clean(body.subject, 150),
      message: clean(body.message, 5000)
    };

    const confirmEmail = clean(body.confirmEmail, 254).toLowerCase();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const problems: string[] = [];

    if (!enquiry.fullName) problems.push("enter your full name");
    if (!emailPattern.test(enquiry.email)) problems.push("enter a valid email address");
    if (confirmEmail !== enquiry.email) problems.push("make sure both email addresses match");
    if (!allowedTypes.has(enquiry.enquiryType)) problems.push("select an enquiry type");
    if (!enquiry.subject) problems.push("enter a subject");
    if (!enquiry.message) problems.push("write a message");

    if (problems.length > 0) {
      return NextResponse.json(
        { error: "Please check the form: " + problems.join(", ") + "." },
        { status: 400 }
      );
    }

    // Save to Firestore first. The visitor receives success immediately after this write.
    const db = getDatabase();
    const doc = await db.collection("enquiries").add({
      ...enquiry,
      status: "new",
      notificationStatus: "pending",
      createdAt: FieldValue.serverTimestamp(),
      source: "modupath-public-website"
    });

    const gmailUser = (process.env.GMAIL_USER || "").trim();
    // App Passwords may be displayed with spaces; strip whitespace before SMTP authentication.
    const gmailPassword = (process.env.GMAIL_APP_PASSWORD || "").replace(/\s/g, "");
    const recipient = (process.env.ENQUIRY_RECIPIENT || "enquries.modupath@gmail.com").trim();

    // Send notification after the response has been returned. Do not make the visitor wait for Gmail.
    after(async () => {
      if (!gmailUser || !gmailPassword) {
        await doc.update({
          notificationStatus: "not_configured",
          notificationUpdatedAt: FieldValue.serverTimestamp()
        }).catch((updateError: unknown) => {
          console.error(
            "Could not update Modupath notification status:",
            updateError instanceof Error ? updateError.message : "Unknown Firestore error"
          );
        });
        return;
      }

      try {
        await sendEnquiryNotification(
          enquiry,
          doc.id,
          gmailUser,
          gmailPassword,
          recipient
        );

        await doc.update({
          notificationStatus: "accepted_by_gmail",
          notificationUpdatedAt: FieldValue.serverTimestamp()
        });
      } catch (mailError) {
        console.error(
          "Modupath notification email failed:",
          mailError instanceof Error ? mailError.message : "Unknown email error"
        );

        await doc.update({
          notificationStatus: "failed",
          notificationUpdatedAt: FieldValue.serverTimestamp()
        }).catch((updateError: unknown) => {
          console.error(
            "Could not update Modupath notification status:",
            updateError instanceof Error ? updateError.message : "Unknown Firestore error"
          );
        });
      }
    });

    return NextResponse.json(
      { ok: true, enquiryId: doc.id },
      { status: 201 }
    );
  } catch (error) {
    console.error(
      "Modupath enquiry API error:",
      error instanceof Error ? error.message : "Unknown error"
    );
    return NextResponse.json(
      { error: "We could not save your enquiry just now. Please try again later or email enquries.modupath@gmail.com." },
      { status: 503 }
    );
  }
}
