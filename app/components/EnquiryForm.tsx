"use client";

import { FormEvent, useState } from "react";

type FormState = "idle" | "sending" | "success" | "error";

function validateEmailConfirmation(form: HTMLFormElement) {
  const emailField = form.elements.namedItem("email");
  const confirmField = form.elements.namedItem("confirmEmail");

  if (emailField instanceof HTMLInputElement && confirmField instanceof HTMLInputElement) {
    const email = emailField.value.trim().toLowerCase();
    const confirmation = confirmField.value.trim().toLowerCase();
    confirmField.setCustomValidity(
      confirmation && email !== confirmation ? "Email addresses must match." : ""
    );
  }
}

export default function EnquiryForm() {
  const [status, setStatus] = useState<FormState>("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;

    setStatus("sending");
    setFeedback("");

    validateEmailConfirmation(form);
    const formData = new FormData(form);
    const emailAddress = String(formData.get("email") ?? "").trim().toLowerCase();
    const confirmedEmail = String(formData.get("confirmEmail") ?? "").trim().toLowerCase();

    if (!emailAddress || emailAddress !== confirmedEmail) {
      setStatus("error");
      setFeedback("The email addresses do not match. Check both fields and try again.");
      const confirmField = form.elements.namedItem("confirmEmail");
      if (confirmField instanceof HTMLInputElement) confirmField.focus();
      return;
    }

    const payload = Object.fromEntries(formData.entries());
    payload.email = emailAddress;
    // The API validates this value but deliberately does not store it.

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
        result.notificationAccepted === true
          ? "Thank you. Your enquiry has been saved and the notification email was accepted by Gmail."
          : "Your enquiry has been saved, but the email notification could not be sent. Your message has not been lost. Please contact enquires.modupath@gmail.com if your enquiry is urgent."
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
          <input id="email" name="email" type="email" inputMode="email" autoComplete="email" autoCapitalize="none" spellCheck={false} maxLength={254} required onChange={(event) => {
            clearFeedback();
            if (event.currentTarget.form) validateEmailConfirmation(event.currentTarget.form);
          }} />
        </div>
        <div className="field">
          <label htmlFor="confirmEmail">Confirm email address *</label>
          <input id="confirmEmail" name="confirmEmail" type="email" inputMode="email" autoComplete="off" autoCapitalize="none" spellCheck={false} maxLength={254} required aria-describedby="email-confirmation-help" onChange={(event) => {
            clearFeedback();
            if (event.currentTarget.form) validateEmailConfirmation(event.currentTarget.form);
          }} />
          <span className="form-help" id="email-confirmation-help">Enter the same email address again. Both addresses must match.</span>
        </div>
        <div className="field">
          <label htmlFor="enquiryType">Enquiry type *</label>
          <select id="enquiryType" name="enquiryType" defaultValue="" required onChange={clearFeedback}>
            <option value="" disabled>Select one</option>
            <option value="School">School</option>
            <option value="Parent">Parent</option>
            <option value="Teacher">Teacher</option>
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
