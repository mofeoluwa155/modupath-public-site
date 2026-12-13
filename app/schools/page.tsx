import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "For Schools | Teacher Resources and Assessment Support",
  description:
    "Find out how Scottish schools and teachers can enquire about Modupath's original S1–S6 learning resources and discuss written assessment programmes, paper supply, administration, marking and results.",
  alternates: { canonical: "/schools" }
};

const schoolBenefits = [
  {
    number: "01",
    title: "Original learning materials",
    text: "Enquire about topic explanations, practice resources and revision materials developed around the relevant school stage and subject."
  },
  {
    number: "02",
    title: "Support for teachers",
    text: "Discuss resources that may help with lesson planning, topic consolidation, independent practice and revision."
  },
  {
    number: "03",
    title: "Written assessment planning",
    text: "Discuss an assessment programme with a defined subject scope, agreed responsibilities and clear arrangements for the school."
  }
];

const workflow = [
  {
    number: "01",
    title: "Initial school enquiry",
    text: "The school explains its stage, subjects, learner numbers, resource requirements and the purpose of its enquiry."
  },
  {
    number: "02",
    title: "Discuss and agree the plan",
    text: "Modupath and the school discuss the resource or assessment scope, dates, paper delivery, roles, marking criteria, reporting, data handling and any fees."
  },
  {
    number: "03",
    title: "Prepare and supply materials",
    text: "Where a written assessment programme is agreed, Modupath prepares original papers and supplies them to the school under the agreed arrangements."
  },
  {
    number: "04",
    title: "School administration",
    text: "The participating school registers learners, provides the setting and organises the written assessment sitting."
  },
  {
    number: "05",
    title: "Marking and outcomes",
    text: "Marking, result reporting, feedback and any certificates follow the criteria and arrangements agreed for the programme."
  }
];

export default function SchoolsPage() {
  return (
    <>
      <section className="page-hero schools-hero">
        <div className="container">
          <div className="eyebrow">For schools and teachers · Scotland S1–S6</div>
          <h1>Learning resources and assessment support for schools.</h1>
          <p>
            Modupath works online with teachers and schools interested in
            original learning resources and planned written assessments for
            Scotland's S1–S6 stages. Each request is discussed first so the
            subject, purpose, availability and responsibilities are clear
            before any materials or programme are agreed.
          </p>
          <div className="hero-actions schools-hero-actions">
            <Link className="button" href="/enquiries">Make a school enquiry</Link>
            <Link className="button secondary" href="/courses">Explore S1–S6 pathways</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="kicker">How Modupath can support schools</div>
            <h2>Practical resources and clearly planned arrangements.</h2>
            <p>
              Schools and teachers can contact Modupath about learning materials
              or discuss a written assessment programme. The exact resource,
              format and arrangements depend on the school's needs and what is
              available.
            </p>
          </div>
          <div className="schools-benefit-grid">
            {schoolBenefits.map((item) => (
              <article className="schools-benefit-card" key={item.number}>
                <span>{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section soft">
        <div className="container schools-resources-grid">
          <div>
            <div className="kicker">For teachers</div>
            <h2>Resources to support teaching and topic learning.</h2>
            <p>
              Teachers can enquire about original materials designed around a
              particular stage, subject and topic. Depending on availability,
              resources may include:
            </p>
            <ul className="schools-resource-list">
              <li>Topic explanations and structured learning notes.</li>
              <li>Worked examples to demonstrate methods and applications.</li>
              <li>Practice questions for classwork or independent study.</li>
              <li>Revision materials to support topic review.</li>
              <li>Assessment-practice resources connected to learning content.</li>
            </ul>
            <p>
              Teachers can explain their intended use, and Modupath can confirm
              whether suitable materials and formats are available.
            </p>
            <Link className="text-link" href="/courses">Explore the learning pathway framework →</Link>
          </div>
          <aside className="schools-resource-panel">
            <span className="schools-panel-label">Resource enquiries</span>
            <h3>Start with the classroom need.</h3>
            <p>
              Include the school stage, subject, topic, intended use and any
              preferred resource format when making an enquiry. This helps
              establish whether the available materials are suitable.
            </p>
            <Link className="button" href="/enquiries">Enquire about teacher resources</Link>
          </aside>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="kicker">Written assessment programmes</div>
            <h2>Clear responsibilities from planning to results.</h2>
            <p>
              Written assessments are arranged with a participating school.
              Modupath and the school agree the programme details in advance,
              including the assessment scope, administration, marking and
              reporting.
            </p>
          </div>
          <div className="schools-workflow">
            {workflow.map((item) => (
              <article className="schools-workflow-step" key={item.number}>
                <span>{item.number}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="schools-responsibility-panel">
            <div>
              <span className="schools-panel-label">Modupath</span>
              <h3>Preparation and coordination</h3>
              <p>
                Discusses the assessment requirements, prepares and supplies
                original written papers, and coordinates marking, result
                reporting and certificate arrangements under the agreed plan.
              </p>
            </div>
            <div>
              <span className="schools-panel-label">Participating school</span>
              <h3>Registration and administration</h3>
              <p>
                Confirms learner numbers, registers learners, provides the
                assessment setting and organises the written assessment sitting.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section soft">
        <div className="container schools-planning-grid">
          <div>
            <div className="kicker">Before a programme begins</div>
            <h2>Agree the details first.</h2>
            <p>
              No school programme should proceed on assumptions. The school and
              Modupath confirm the key arrangements in writing before resources
              are supplied or an assessment is scheduled.
            </p>
          </div>
          <div className="schools-planning-list">
            <div><strong>Scope:</strong> school stage, subjects, topics and learner numbers.</div>
            <div><strong>Delivery:</strong> resource format, paper supply and agreed dates.</div>
            <div><strong>Responsibilities:</strong> school administration and Modupath coordination.</div>
            <div><strong>Outcomes:</strong> marking criteria, result reporting and certificate arrangements.</div>
            <div><strong>Practical details:</strong> data handling, communication and any applicable fees.</div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="schools-faq">
            <div>
              <div className="kicker">School enquiries</div>
              <h2>Information before you get started.</h2>
              <p>
                These answers explain how school and teacher requests are
                considered by Modupath.
              </p>
            </div>
            <div className="schools-faq-list">
              <details>
                <summary>Which school stages are covered?</summary>
                <p>Modupath's learning pathway framework is organised for Scotland's S1–S6 stages. Subject and resource availability may vary.</p>
              </details>
              <details>
                <summary>Can teachers request resources for classroom use?</summary>
                <p>Yes. Teachers can enquire about original learning, revision and assessment-practice resources. Modupath will confirm relevant availability and format.</p>
              </details>
              <details>
                <summary>Who administers written assessments?</summary>
                <p>For an agreed school assessment programme, the participating school registers learners and organises the written assessment sitting. Modupath prepares and supplies the papers and coordinates marking and results under the agreed plan.</p>
              </details>
              <details>
                <summary>Are school programmes automatically available?</summary>
                <p>No. Each request is discussed individually. The school and Modupath must agree availability, scope, responsibilities and practical arrangements before a programme begins.</p>
              </details>
            </div>
          </div>
          <div className="cta-band schools-final-cta">
            <div>
              <h2>Discuss your school's requirements.</h2>
              <p>Send an enquiry with the school stage, subjects, learner numbers and the resources or assessment support being considered.</p>
            </div>
            <Link className="button" href="/enquiries">Make a school enquiry</Link>
          </div>
        </div>
      </section>
    </>
  );
}
