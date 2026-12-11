import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy notice",
  description: "How Modupath handles information submitted through its website enquiry form.",
  alternates: { canonical: "/privacy" }
};

export default function PrivacyPage() {
  return (
    <>
      <section className="page-hero"><div className="container">
        <div className="eyebrow">Privacy</div>
        <h1>Privacy notice.</h1>
        <p>This notice explains what information the Modupath website collects through its enquiry form and how it is used.</p>
      </div></section>
      <section className="container content-section">
        <h2>Information collected</h2>
        <p>When you submit an enquiry, the form asks for your full name, email address, enquiry type, subject and message. You may also provide a school or organisation name. Do not include sensitive personal information in the message.</p>

        <h2>Why the information is used</h2>
        <p>The information is used to understand your question and respond to it. It is not collected for advertising or sold to third parties.</p>

        <h2>Where information is stored and sent</h2>
        <p>Enquiry records are intended to be stored in Google Firebase / Cloud Firestore. Email notifications are intended to be sent to the Modupath contact inbox using a server-side Gmail connection. These services process information to provide storage and email functionality.</p>

        <h2>Who can access it</h2>
        <p>Enquiry details should only be accessible to the people responsible for handling Modupath enquiries and the relevant service providers needed to operate the website. Access to the database and email account must be protected with appropriate account security.</p>

        <h2>How long information is kept</h2>
        <p>Enquiry information should be kept only for as long as it is reasonably needed to respond to the enquiry and maintain necessary records. A specific retention schedule will be published when the service is operational.</p>

        <h2>Your questions or requests</h2>
        <p>To ask about an enquiry you submitted or request that it be deleted, email <a href="mailto:rmofeoluwa@gmail.com"><u>rmofeoluwa@gmail.com</u></a>. Please include enough information for us to identify the enquiry, but do not send passwords or sensitive documents.</p>

        <h2>Children and students</h2>
        <p>Students should ask a parent, guardian or teacher before using the enquiry form. The form is for general questions and should not be used to submit sensitive information about a student.</p>

        <h2>Updates</h2>
        <p>This notice may be updated as the website and enquiry service develop. The latest version will be available on this page.</p>
        <p className="form-help">Last updated: 11 December 2026. This notice is an initial website privacy explanation and should be reviewed before the site begins collecting enquiries from the public.</p>
      </section>
    </>
  );
}