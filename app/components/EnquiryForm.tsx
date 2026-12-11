"use client";

import { FormEvent, useState } from "react";

type FormState = "idle" | "sending" | "success" | "error";

export default function EnquiryForm() {
  const [status, setStatus] = useState<FormState>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Your enquiry could not be submitted. Please try again.");
      }

      setStatus("success");
      setMessage(
        result.notificationSent === false
          ? "Your enquiry has been received and saved. The email notification could not be sent just now, but your message has not been lost."
          : "Thank you. Your enquiry has been received."
      );
      form.reset();
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  }

  return (
    <form className="form-wrap" onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="fullName">Full name *</label>
          <input id="fullName" name="fullName" autoComplete="name" maxLength={100} required />
        </div>
        <div className="field">
          <label htmlFor="email">Email address *</label>
          <input id="email" name="email" type="email" autoComplete="email" maxLength={254} required />
        </div>
        <div className="field">
          <label htmlFor="enquiryType">Enquiry type *</label>
          <select id="enquiryType" name="enquiryType" defaultValue="" required>
            <option value="" disabled>Select one</option>
            <option value="School">School</option>
            <option value="Parent">Parent</option>
            <option value="Student">Student</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="organisation">School / organisation</label>
          <input id="organisation" name="organisation" maxLength={150} />
        </div>
        <div className="field full">
          <label htmlFor="subject">Subject *</label>
          <input id="subject" name="subject" maxLength={150} required />
        </div>
        <div className="field full">
          <label htmlFor="message">Message *</label>
          <textarea id="message" name="message" maxLength={5000} required />
          <span className="form-help">Please do not include passwords, financial details or sensitive personal information.</span>
        </div>
      </div>

      <div className="honeypot" aria-hidden="true">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="form-submit">
        <button className="button" type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send enquiry"}
        </button>
        <span className={`form-status ${status === "error" ? "error" : ""}`} role="status" aria-live="polite">{message}</span>
      </div>
      <p className="privacy-copy">
        By submitting this form, you agree that Modupath may use these details to respond to your enquiry.
        Read the <a href="/privacy"><u>Privacy notice</u></a> for more information. Students should ask a parent, guardian or teacher before submitting an enquiry.
      </p>
    </form>
  );
}