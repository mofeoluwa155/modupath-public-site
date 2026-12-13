import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "S1–S6 Learning Pathways and Resources",
  description: "Explore Modupath’s online learning pathway framework and original study resources for Scotland’s S1–S6 secondary school stages.",
  alternates: { canonical: "/courses" }
};

const stages = [
  { stage: "S1–S2", title: "Build strong foundations", text: "Strengthen core knowledge, develop subject vocabulary and establish effective learning and study habits for secondary school." },
  { stage: "S3", title: "Consolidate and make connections", text: "Review important ideas, address gaps in understanding and build a stronger foundation for choosing and beginning senior-stage courses." },
  { stage: "S4", title: "Strengthen National 5 learning", text: "Develop course understanding, practise relevant question types and use review to identify topics that need more attention." },
  { stage: "S5", title: "Develop Higher-level study skills", text: "Build on previous learning, make links between topics and practise applying knowledge with greater independence." },
  { stage: "S6", title: "Consolidate and plan next steps", text: "Revisit important learning, strengthen independent study and prepare for further study, training or employment." }
];

export default function CoursesPage() {
  return (
    <>
      <section className="page-hero"><div className="container">
        <div className="eyebrow">Learning pathways</div>
        <h1>Courses shaped around S1–S6.</h1>
        <p>Modupath develops an online learning pathway framework for Scotland’s S1–S6 stages. The focus changes as learners progress: first secure the foundations, then strengthen subject knowledge and prepare for the demands of senior-stage study.</p>
      </div></section>
      <section className="container content-section">
        <div className="page-intro">
          <div className="kicker">The learning journey</div>
          <h2>One pathway, with support at every stage.</h2>
          <p>Each pathway is organised around a school stage and its learning priorities. Resources are designed to explain key ideas, provide opportunities for guided and independent practice, and help learners review what they understand.</p>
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
          <strong>Availability:</strong> subject materials and programme places may vary by stage. Not every subject is open at all times. Contact Modupath to confirm which resources or pathways are currently available and how they are provided.
        </div>
        <h2>How learning resources are used</h2>
        <p>Resources are developed around a clear stage, subject and topic. They may include explanations, guided examples, practice activities and revision materials. Learners can ask about the resources available for their stage, and teachers can enquire about materials to use with their classes.</p>
        <h2>Online delivery</h2>
        <p>Modupath operates online. Resource access and supply arrangements are explained when a learner, teacher or school makes an enquiry. Modupath materials are intended to support learning alongside the teaching and guidance provided by a school.</p>
        <div className="cta-band">
          <div><h2>Ask about a learning pathway</h2><p>Send an enquiry to request further information about courses.</p></div>
          <Link className="button" href="/enquiries">Make an enquiry</Link>
        </div>
      </section>
    </>
  );
}
