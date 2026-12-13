import type { Metadata } from "next";
import EnquiryForm from "../components/EnquiryForm";

export const metadata: Metadata = {
  title: "Contact Modupath about Learning Resources and Assessments",
  description: "Contact Modupath about S1–S6 learning pathways, student resources, teacher materials or school-based written assessment arrangements.",
  alternates: { canonical: "/enquiries" }
};

export default function EnquiriesPage() {
  return (
    <>
      <section className="page-hero"><div className="container">
        <div className="eyebrow">Contact Modupath</div>
        <h1>Make an enquiry.</h1>
        <p>Use this form to ask about S1–S6 learning resources, teacher materials, current pathway availability or written assessment arrangements for schools. Select the enquiry type that best describes you so we can direct your message appropriately.</p>
      </div></section>
      <section className="container content-section">
        <div className="page-intro">
          <div className="kicker">Enquiry form</div>
          <h2>How can we help?</h2>
          <p>Complete the form below. Required fields are marked with an asterisk. Enter your email address carefully and confirm it in the second email field.</p>
        </div>
        <EnquiryForm />
      </section>
    </>
  );
}