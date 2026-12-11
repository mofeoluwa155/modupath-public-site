import { NextRequest, NextResponse } from "next/server";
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

const allowedTypes = new Set(["School", "Parent", "Student", "Other"]);

function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char] || char);
}

function getDatabase() {
  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");

  if (!projectId || !clientEmail || !privateKey) {
    throw new Error("Firebase server credentials are not configured.");
  }

  const app = getApps()[0] || initializeApp({
    credential: cert({ projectId, clientEmail, privateKey })
  });

  return getFirestore(app);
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
      email: clean(body.email, 254),
      enquiryType: clean(body.enquiryType, 30),
      organisation: clean(body.organisation, 150),
      subject: clean(body.subject, 150),
      message: clean(body.message, 5000)
    };

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (
      !enquiry.fullName || !emailPattern.test(enquiry.email) ||
      !allowedTypes.has(enquiry.enquiryType) || !enquiry.subject ||
      !enquiry.message || enquiry.message.length < 5
    ) {
      return NextResponse.json({ error: "Please complete all required fields with valid information." }, { status: 400 });
    }

    const db = getDatabase();
    const doc = await db.collection("enquiries").add({
      ...enquiry,
      status: "new",
      createdAt: FieldValue.serverTimestamp(),
      source: "modupath-public-website"
    });

    let notificationSent = false;
    const gmailUser = process.env.GMAIL_USER;
    const gmailPassword = process.env.GMAIL_APP_PASSWORD;
    const recipient = process.env.ENQUIRY_RECIPIENT || "rmofeoluwa@gmail.com";

    if (gmailUser && gmailPassword) {
      try {
        const transporter = nodemailer.createTransport({
          host: "smtp.gmail.com",
          port: 465,
          secure: true,
          auth: { user: gmailUser, pass: gmailPassword }
        });

        const safe = {
          fullName: escapeHtml(enquiry.fullName),
          email: escapeHtml(enquiry.email),
          enquiryType: escapeHtml(enquiry.enquiryType),
          organisation: escapeHtml(enquiry.organisation || "Not provided"),
          subject: escapeHtml(enquiry.subject),
          message: escapeHtml(enquiry.message).replace(/\n/g, "<br>")
        };

        await transporter.sendMail({
          from: { name: "Modupath Enquiries", address: gmailUser },
          to: recipient,
          replyTo: enquiry.email,
          subject: `New Modupath enquiry: ${enquiry.subject}`,
          text:
            `A new Modupath enquiry has been submitted.\n\nReference: ${doc.id}\nName: ${enquiry.fullName}\nEmail: ${enquiry.email}\nEnquiry type: ${enquiry.enquiryType}\nSchool / organisation: ${enquiry.organisation || "Not provided"}\nSubject: ${enquiry.subject}\n\nMessage:\n${enquiry.message}`,
          html: `<div style="font-family:Arial,sans-serif;color:#182438;line-height:1.6;max-width:680px"><h2 style="color:#0b1e3b">New Modupath enquiry</h2><p>A new enquiry has been submitted through the Modupath website.</p><table cellpadding="8" cellspacing="0" style="border-collapse:collapse;width:100%"><tr><td><b>Reference</b></td><td>${doc.id}</td></tr><tr><td><b>Full name</b></td><td>${safe.fullName}</td></tr><tr><td><b>Email</b></td><td>${safe.email}</td></tr><tr><td><b>Enquiry type</b></td><td>${safe.enquiryType}</td></tr><tr><td><b>School / organisation</b></td><td>${safe.organisation}</td></tr><tr><td><b>Subject</b></td><td>${safe.subject}</td></tr></table><h3>Message</h3><p>${safe.message}</p><p style="color:#637087;font-size:12px">Reply directly to this email to respond to the sender.</p></div>`
        });
        notificationSent = true;
      } catch (mailError) {
        console.error("Modupath notification email failed:", mailError instanceof Error ? mailError.message : "Unknown email error");
      }
    }

    return NextResponse.json({ ok: true, enquiryId: doc.id, notificationSent }, { status: 201 });
  } catch (error) {
    console.error("Modupath enquiry API error:", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json(
      { error: "We could not save your enquiry just now. Please try again later or email rmofeoluwa@gmail.com." },
      { status: 503 }
    );
  }
}