"use client";

import { ChangeEvent, FormEvent, useState } from "react";

type FormState = "idle" | "sending" | "success" | "error";

export default function EnquiryForm() {
  const [status, setStatus] = useState<FormState>("idle");
  const [feedback, setFeedback] = useState("");
  const [emailMismatch, setEmailMismatch] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const emailInput = form.elements.namedItem("email") as HTMLInputElement | null;
    const confirmEmailInput = form.elements.namedItem("confirmEmail") as HTMLInputElement | null;

    if (!emailInput || !confirmEmailInput) return;

    const emailsMatch =
      emailInput.value.trim().toLowerCase() ===
      confirmEmailInput.value.trim().toLowerCase();

    if (!emailsMatch) {
      confirmEmailInput.setCustomValidity("Email addresses do not match.");
      setEmailMismatch(true);
      confirmEmailInput.reportValidity();
      confirmEmailInput.focus();
      return;
    }

    confirmEmailInput.setCustomValidity("");
    setEmailMismatch(false);

    setStatus("sending");
    setFeedback("");

    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          typeof result.error === "string"
            ? result.error
            : "Your enquiry could not be submitted. Please check the form and try again."
        );
      }

      setStatus("success");
      setFeedback(
        result.notificationQueued === false
          ? "Your enquiry has been saved, but email notifications are not configured at the moment. Your message has not been lost."
          : "Thank you. Your enquiry has been received successfully. An email notification is being processed."
      );
      form.reset();
    } catch (error) {
      setStatus("error");
      setFeedback(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    }
  }

  function handleEmailChange(event: ChangeEvent<HTMLInputElement>) {
    clearFeedback();

    const form = event.currentTarget.form;
    if (!form) return;

    const emailInput = form.elements.namedItem("email") as HTMLInputElement | null;
    const confirmEmailInput = form.elements.namedItem("confirmEmail") as HTMLInputElement | null;
    if (!emailInput || !confirmEmailInput) return;

    const mismatch =
      confirmEmailInput.value.length > 0 &&
      emailInput.value.trim().toLowerCase() !==
        confirmEmailInput.value.trim().toLowerCase();

    confirmEmailInput.setCustomValidity(
      mismatch ? "Email addresses do not match." : ""
    );
    setEmailMismatch(mismatch);
  }

  function clearFeedback() {
    if (status === "error") {
      setStatus("idle");
      setFeedback("");
    }
  }

  return (
    <form className="form-wrap" onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="fullName">Full name *</label>
          <input id="fullName" name="fullName" autoComplete="name" maxLength={100} required onChange={clearFeedback} />
        </div>
        <div className="field">
          <label htmlFor="email">Email address *</label>
          <input id="email" name="email" type="email" inputMode="email" autoComplete="email" maxLength={254} required onChange={handleEmailChange} />
        </div>
        <div className="field">
          <label htmlFor="confirmEmail">Confirm email address *</label>
          <input id="confirmEmail" name="confirmEmail" type="email" inputMode="email" autoComplete="off" maxLength={254} required onChange={handleEmailChange} aria-describedby={emailMismatch ? "email-mismatch" : undefined} />
          {emailMismatch && (
            <span id="email-mismatch" className="form-help" role="alert">
              Email addresses do not match. Please check and try again.
            </span>
          )}
        </div>
        <div className="field">
          <label htmlFor="enquiryType">Enquiry type *</label>
          <select id="enquiryType" name="enquiryType" defaultValue="" required onChange={clearFeedback}>
            <option value="" disabled>Select one</option>
            <option value="School">School</option>
            <option value="Parent">Parent</option>
            <option value="Student">Student</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="organisation">School / organisation</label>
          <input id="organisation" name="organisation" maxLength={150} onChange={clearFeedback} />
        </div>
        <div className="field full">
          <label htmlFor="subject">Subject *</label>
          <input id="subject" name="subject" maxLength={150} required onChange={clearFeedback} />
        </div>
        <div className="field full">
          <label htmlFor="message">Message *</label>
          <textarea id="message" name="message" maxLength={5000} required onChange={clearFeedback} />
          <span className="form-help">Tell us what you would like help with. Please do not include passwords or sensitive personal information.</span>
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
        {feedback && (
          <p className={"form-status " + (status === "error" ? "error" : status === "success" ? "success" : "")} role="status" aria-live="polite">
            {feedback}
          </p>
        )}
      </div>
      <p className="privacy-copy">
        By submitting this form, you agree that Modupath may use these details to respond to your enquiry.
        Read the <a href="/privacy"><u>Privacy notice</u></a> for more information. Students should ask a parent, guardian or teacher before submitting an enquiry.
      </p>
    </form>
  );
}
