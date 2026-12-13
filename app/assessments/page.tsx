import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Assessment Practice and School Written Assessments",
  description: "Learn about original Modupath assessment practice, written papers for participating schools, marking and results arrangements.",
  alternates: { canonical: "/assessments" }
};

export default function AssessmentsPage() {
  return (
    <>
      <section className="page-hero"><div className="container">
        <div className="eyebrow">Assessment and preparation</div>
        <h1>Assessment should help learning move forward.</h1>
        <p>Modupath develops original practice questions and written assessment materials linked to its learning pathways. The aim is to help learners apply what they have studied, understand assessment expectations and identify topics that may need further work.</p>
      </div></section>
      <section className="container content-section">
        <h2>Our assessment principles</h2>
        <ul>
          <li><strong>Purposeful questions:</strong> questions and tasks are developed for the Modupath learning pathway.</li>
          <li><strong>Clear expectations:</strong> instructions, mark allocations and assessment objectives should be understandable to learners.</li>
          <li><strong>Useful feedback:</strong> assessment should help identify strengths and areas that need further study.</li>
          <li><strong>Course connection:</strong> assessments should reflect the learning covered in the relevant Modupath course.</li>
        </ul>

        <h2>How a school-based written assessment works</h2>
        <ol>
          <li><strong>Discuss the programme:</strong> the school contacts Modupath to agree the stage, subject, assessment scope, dates and practical arrangements.</li>
          <li><strong>Prepare the papers:</strong> Modupath develops and supplies the written assessment materials for the agreed programme.</li>
          <li><strong>Register and administer:</strong> the participating school registers learners and organises the assessment sitting on its premises.</li>
          <li><strong>Mark and report:</strong> Modupath coordinates marking and results in line with the arrangements agreed with the school.</li>
        </ol>
        <p>Any fees, marking criteria, result reporting and certificate arrangements are confirmed with the school before the programme begins. Modupath practice assessments are independent learning materials; they are not official national qualification examinations and do not replace recognised qualifications.</p>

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
