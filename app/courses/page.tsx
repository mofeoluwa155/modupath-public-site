import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Courses for S1–S6",
  description: "Explore Modupath's planned stage-based learning pathways for Scotland's S1–S6 learners.",
  alternates: { canonical: "/courses" }
};

const stages = [
  { stage: "S1–S2", title: "Settle and strengthen", text: "Build essential knowledge, develop sound study habits and grow confidence across key areas of learning." },
  { stage: "S3", title: "Consolidate and prepare", text: "Strengthen understanding and begin connecting earlier learning with the demands of senior-stage study." },
  { stage: "S4", title: "Develop assessment readiness", text: "Support learning and structured practice for students preparing for National 5-level study and school assessments." },
  { stage: "S5", title: "Extend and apply", text: "Build on prior learning, practise applying knowledge and prepare for the expectations of Higher-level study." },
  { stage: "S6", title: "Refine and progress", text: "Support consolidation, independent learning and preparation for next steps beyond school." }
];

export default function CoursesPage() {
  return (
    <>
      <section className="page-hero"><div className="container">
        <div className="eyebrow">Learning pathways</div>
        <h1>Courses shaped around S1–S6.</h1>
        <p>Modupath is developing a stage-based approach that recognises how learning needs change as students progress through secondary school.</p>
      </div></section>
      <section className="container content-section">
        <div className="page-intro">
          <div className="kicker">The learning journey</div>
          <h2>One pathway, with support at every stage.</h2>
          <p>Our course structure is being developed to help learners strengthen foundations before moving towards more advanced study and assessment preparation.</p>
        </div>
        <div className="stage-grid">
          {stages.map((item) => (
            <article className="stage-card" key={item.stage}>
              <div className="stage">{item.stage}</div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
        <div className="notice">
          This is an overview of the planned learning structure, not a published course catalogue. Subject availability, course outlines, delivery arrangements and enrolment details will be confirmed before any course opens.
        </div>
        <h2>How courses will be structured</h2>
        <p>Course information will explain the stage, subject, learning aims and the areas students are expected to study. Materials will be developed as original Modupath content and aligned to the relevant course aims. Modupath does not reproduce official examination papers.</p>
        <div className="cta-band">
          <div><h2>Ask about a learning pathway</h2><p>Send an enquiry to request further information as course details develop.</p></div>
          <Link className="button" href="/enquiries">Make an enquiry</Link>
        </div>
      </section>
    </>
  );
}