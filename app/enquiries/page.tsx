import type { Metadata } from "next";
import EnquiryForm from "../components/EnquiryForm";

export const metadata: Metadata = {
  title: "Make an enquiry",
  description: "Contact Modupath with questions about learning pathways, assessments or school enquiries.",
  alternates: { canonical: "/enquiries" }
};

export default function EnquiriesPage() {
  return (
    <>
      <section className="page-hero"><div className="container">
        <div className="eyebrow">Contact Modupath</div>
        <h1>Make an enquiry.</h1>
        <p>Send us a question about courses, assessments or school involvement. We will use the details you provide to respond.</p>
      </div></section>
      <section className="container content-section">
        <div className="page-intro">
          <div className="kicker">Enquiry form</div>
          <h2>How can we help?</h2>
          <p>Complete the form below. Required fields are marked with an asterisk.</p>
        </div>
        <EnquiryForm />
      </section>
    </>
  );
}