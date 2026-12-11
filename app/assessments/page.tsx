import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Assessments and exam preparation",
  description: "Learn about Modupath's planned original assessment materials and school-based assessment approach.",
  alternates: { canonical: "/assessments" }
};

export default function AssessmentsPage() {
  return (
    <>
      <section className="page-hero"><div className="container">
        <div className="eyebrow">Assessment and preparation</div>
        <h1>Assessment should help learning move forward.</h1>
        <p>Modupath is developing original practice and assessment materials designed to help learners apply their knowledge and understand where they can improve.</p>
      </div></section>
      <section className="container content-section">
        <h2>Our assessment principles</h2>
        <ul>
          <li><strong>Original materials:</strong> questions and tasks are developed for Modupath rather than copied from official examination papers.</li>
          <li><strong>Clear expectations:</strong> instructions, mark allocations and assessment objectives should be understandable to learners.</li>
          <li><strong>Useful feedback:</strong> assessment should help identify strengths and areas that need further study.</li>
          <li><strong>Course connection:</strong> assessments should reflect the learning covered in the relevant Modupath course.</li>
        </ul>

        <h2>A school-based model under development</h2>
        <p>The planned model is for participating schools to register learners and administer written assessments at school. Modupath would prepare and supply assessment papers and coordinate marking, results and certificates where an agreed programme is in place.</p>
        <p>School participation, assessment dates, fees, marking arrangements and certificate criteria have not yet been published. These details will be confirmed directly with schools before any assessment is offered.</p>

        <div className="notice">
          Modupath assessments are independent learning assessments. They are not SQA or Qualifications Scotland examinations and do not replace official qualifications.
        </div>

        <h2>Preparing effectively</h2>
        <p>Strong preparation starts with understanding the course, reviewing each topic, practising a range of questions and learning from feedback. The aim is to build knowledge rather than rely on memorising answers.</p>
        <div className="cta-band">
          <div><h2>Interested in the assessment model?</h2><p>Schools, parents and learners can ask for further information.</p></div>
          <Link className="button" href="/enquiries">Contact Modupath</Link>
        </div>
      </section>
    </>
  );
}