import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "S1–S6 Assessment Practice and School Assessments",
  description:
    "Explore Modupath assessment practice and written assessment arrangements for Scotland's S1–S6 stages, including preparation, school administration, marking, results and certificates.",
  alternates: { canonical: "/assessments" }
};

const formats = [
  {
    number: "01",
    title: "Topic and learning practice",
    text: "Original questions and activities linked to learning content. Learners can use them to check understanding, apply ideas and identify topics that need more review.",
    audience: "For learners"
  },
  {
    number: "02",
    title: "Written school assessments",
    text: "Assessment papers prepared by Modupath for an agreed school programme. The participating school registers learners and organises the assessment sitting.",
    audience: "For participating schools"
  }
];

const principles = [
  {
    title: "Connected to learning",
    text: "Assessment content is planned around the stage, subject and topics covered in the relevant learning programme."
  },
  {
    title: "Clear instructions",
    text: "Questions, task instructions and mark allocations should be presented clearly so learners understand what is being asked."
  },
  {
    title: "Relevant challenge",
    text: "Tasks give learners opportunities to recall, explain and apply the knowledge and skills they have studied."
  },
  {
    title: "Useful feedback",
    text: "Reviewing performance can help learners recognise strengths, identify gaps and decide what to study next."
  }
];

const steps = [
  {
    number: "01",
    title: "Discuss the assessment",
    text: "The school contacts Modupath to discuss the stage, subject, learning covered, learner numbers and purpose of the assessment."
  },
  {
    number: "02",
    title: "Agree the details",
    text: "The assessment scope, date, paper delivery, responsibilities, marking criteria, reporting and any fees are agreed before the programme proceeds."
  },
  {
    number: "03",
    title: "Prepare the papers",
    text: "Modupath prepares original written assessment materials for the agreed programme and supplies them to the school."
  },
  {
    number: "04",
    title: "The school administers",
    text: "The participating school registers learners, provides the setting and organises the written assessment sitting."
  },
  {
    number: "05",
    title: "Marking, results and certificates",
    text: "Modupath coordinates marking and results. Certificate criteria and arrangements follow the programme agreed with the school."
  }
];

export default function AssessmentsPage() {
  return (
    <>
      <section className="page-hero assessment-hero">
        <div className="container">
          <div className="eyebrow">Assessment and preparation</div>
          <h1>Assessment that makes learning clearer.</h1>
          <p>
            Modupath develops original practice questions and written assessment
            materials connected to its S1–S6 learning pathways. Assessments give
            learners an opportunity to apply what they have studied, review their
            understanding and recognise what they may need to work on next.
          </p>
          <div className="hero-actions assessment-hero-actions">
            <Link className="button" href="/enquiries">Ask about assessments</Link>
            <Link className="button secondary" href="/courses">Explore learning pathways</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="kicker">Assessment formats</div>
            <h2>Practice, prepare and demonstrate learning.</h2>
            <p>
              Modupath assessment activities are connected to the relevant learning
              pathway. The format, subject and stage depend on what is currently
              available and what has been agreed.
            </p>
          </div>
          <div className="assessment-format-grid">
            {formats.map((item) => (
              <article className="card assessment-format-card" key={item.number}>
                <div className="card-symbol">{item.number}</div>
                <span className="assessment-audience">{item.audience}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
          <div className="notice assessment-availability">
            <strong>Availability:</strong> subjects, stages, formats and programme
            places may vary. Contact Modupath to confirm what is currently available
            and the arrangements before a programme begins.
          </div>
        </div>
      </section>

      <section className="section soft">
        <div className="container">
          <div className="section-head">
            <div className="kicker">Our assessment approach</div>
            <h2>Clear, relevant and connected to learning.</h2>
            <p>
              A useful assessment should do more than produce a mark. It should give
              learners a structured opportunity to use the knowledge and skills they
              have been developing.
            </p>
          </div>
          <div className="assessment-principles-grid">
            {principles.map((item, index) => (
              <article className="assessment-principle" key={item.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="kicker">For schools</div>
            <h2>How a written assessment is organised.</h2>
            <p>
              The school and Modupath agree the programme before papers are supplied
              or an assessment is arranged. This makes the process and responsibilities
              clear for everyone involved.
            </p>
          </div>
          <div className="assessment-process">
            {steps.map((item) => (
              <article className="assessment-process-step" key={item.number}>
                <span className="assessment-step-number">{item.number}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="assessment-role-panel">
            <div>
              <span className="assessment-role-label">Modupath</span>
              <p>
                Agrees the assessment scope, prepares and supplies the papers, and
                coordinates marking, results and certificate arrangements under the
                agreed programme.
              </p>
            </div>
            <div>
              <span className="assessment-role-label">Participating school</span>
              <p>
                Registers learners, provides the assessment setting and organises
                the written assessment sitting at the school.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section soft">
        <div className="container assessment-guidance">
          <div>
            <div className="kicker">Preparing with purpose</div>
            <h2>Build understanding before assessment day.</h2>
            <p>
              Effective preparation starts with the learning itself. Review the topics
              covered, practise applying ideas, read each question carefully and use
              feedback to decide what needs more attention. The goal is to build secure
              knowledge, not simply memorise answers.
            </p>
            <Link className="text-link" href="/courses">View the S1–S6 learning pathways →</Link>
          </div>
          <aside className="assessment-guidance-panel">
            <h3>A practical revision sequence</h3>
            <ol>
              <li>Identify the topics included in the assessment.</li>
              <li>Review key ideas, terms and worked examples.</li>
              <li>Practise questions carefully and independently.</li>
              <li>Review your work and revisit areas that need attention.</li>
            </ol>
          </aside>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="assessment-certificate-panel">
            <div className="kicker">Certificates</div>
            <h2>Recognising learning and achievement.</h2>
            <p>
              Certificates form part of the Modupath assessment programme. The
              certificate criteria, assessment requirements and arrangements are
              agreed with the participating school before the programme begins.
            </p>
          </div>
          <div className="cta-band">
            <div>
              <h2>Need information about an assessment?</h2>
              <p>
                Learners, parents, teachers and schools can contact Modupath to ask
                about available subjects, stages, written assessments and certificates.
              </p>
            </div>
            <Link className="button" href="/enquiries">Make an enquiry</Link>
          </div>
        </div>
      </section>
    </>
  );
}
