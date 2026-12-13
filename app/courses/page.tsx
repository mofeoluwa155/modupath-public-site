import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "S1–S6 Courses and Learning Pathways in Scotland",
  description:
    "Explore Modupath's online S1–S6 learning pathways and original study resources for Scotland's secondary school stages, from foundation learning to senior-phase study.",
  alternates: { canonical: "/courses" }
};

const stages = [
  {
    stage: "S1–S2",
    phase: "Early secondary",
    title: "Build secure foundations",
    text: "Develop the subject knowledge, vocabulary and learning habits that help learners settle into secondary school and approach new topics with confidence.",
    focus: ["Strengthen core ideas", "Understand subject language", "Build consistent study routines"]
  },
  {
    stage: "S3",
    phase: "Preparing for the senior phase",
    title: "Connect knowledge and prepare",
    text: "Bring important learning together, recognise areas that need more attention and build a stronger foundation for senior-phase subject choices.",
    focus: ["Review key learning", "Make links between topics", "Prepare for next-stage study"]
  },
  {
    stage: "S4",
    phase: "Senior phase",
    title: "Develop subject confidence",
    text: "Support learning across the S4 year with clear explanations, worked examples and purposeful practice, including National 5 study where relevant.",
    focus: ["Understand course topics", "Practise applying knowledge", "Review assessment-style questions"]
  },
  {
    stage: "S5",
    phase: "Senior phase",
    title: "Extend and apply learning",
    text: "Build on previous knowledge, make connections across more demanding topics and develop greater independence, including Higher-level study where relevant.",
    focus: ["Deepen subject understanding", "Interpret and apply information", "Study with greater independence"]
  },
  {
    stage: "S6",
    phase: "Senior phase and next steps",
    title: "Consolidate and progress",
    text: "Revisit important learning, strengthen independent study and support preparation for further study, training or employment after school.",
    focus: ["Consolidate senior-phase learning", "Strengthen independent study", "Plan for future progression"]
  }
];

const pathwayElements = [
  {
    number: "01",
    title: "Clear topic explanations",
    text: "Structured explanations help learners understand the ideas and language used within a subject."
  },
  {
    number: "02",
    title: "Worked examples",
    text: "Step-by-step examples show how knowledge and methods can be applied to a question or task."
  },
  {
    number: "03",
    title: "Practice and application",
    text: "Purposeful activities give learners opportunities to practise, explain their thinking and apply what they have learned."
  },
  {
    number: "04",
    title: "Review and revision",
    text: "Revision materials and review activities help learners recognise what they understand and what they should revisit."
  }
];

const audiences = [
  {
    title: "Learners",
    text: "Explore resources connected to your school stage and subject. Use explanations and practice activities to strengthen understanding and prepare for the next part of your learning."
  },
  {
    title: "Parents and families",
    text: "Find out how Modupath learning pathways are organised, what resources may be available and how to make an enquiry about a learner's stage and subject."
  },
  {
    title: "Teachers and schools",
    text: "Enquire about original topic resources, revision materials and learning support for classroom use. Schools can also discuss wider programme and assessment arrangements."
  }
];

const accessSteps = [
  {
    number: "01",
    title: "Tell us the stage and subject",
    text: "Send an enquiry with the learner's S1–S6 stage, subject and the kind of learning support or resources you are looking for."
  },
  {
    number: "02",
    title: "Confirm what is available",
    text: "Modupath will clarify whether relevant resources or a programme are currently available and explain the suitable format."
  },
  {
    number: "03",
    title: "Agree the arrangements",
    text: "The access or supply details are confirmed before resources are provided. School requests are discussed directly with the school."
  },
  {
    number: "04",
    title: "Use resources to support learning",
    text: "Resources are used online to support learning alongside school teaching, independent practice and revision."
  }
];

export default function CoursesPage() {
  return (
    <>
      <section className="page-hero courses-hero">
        <div className="container courses-hero-inner">
          <div className="eyebrow">Online learning pathways · Scotland S1–S6</div>
          <h1>Learning pathways that grow with every school stage.</h1>
          <p>
            Modupath develops structured learning pathways and original study
            resources for Scotland's S1–S6 learners. From building strong
            foundations to developing confidence in senior-phase study, each
            pathway is organised around the learner's stage, subject and learning
            priorities.
          </p>
          <div className="hero-actions courses-hero-actions">
            <Link className="button" href="/enquiries">Ask about courses</Link>
            <Link className="button secondary" href="/assessments">Explore assessments</Link>
          </div>
          <div className="courses-hero-points" aria-label="Learning stages">
            <span>S1–S3 · Build foundations</span>
            <span>S4–S5 · Strengthen subject learning</span>
            <span>S6 · Consolidate and progress</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head courses-section-head">
            <div className="kicker">The S1–S6 pathway framework</div>
            <h2>Support that reflects the stage a learner is at.</h2>
            <p>
              Learning priorities change as learners move through secondary
              school. Modupath organises its pathway framework around those
              changes, so the focus remains relevant to the learner's current
              stage and next steps.
            </p>
          </div>

          <div className="courses-stage-grid">
            {stages.map((item, index) => (
              <article className="courses-stage-card" key={item.stage}>
                <div className="courses-stage-card-top">
                  <span className="courses-stage-number">{String(index + 1).padStart(2, "0")}</span>
                  <span className="courses-stage-label">{item.stage}</span>
                </div>
                <div className="courses-stage-phase">{item.phase}</div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <ul>
                  {item.focus.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </article>
            ))}
          </div>
          <div className="courses-availability-note">
            <strong>Stage and subject availability:</strong> The pathway framework
            covers S1–S6. The subjects, specific resources and programme places
            available at a particular time may vary. Contact Modupath to confirm
            current options for a learner, class or school.
          </div>
        </div>
      </section>

      <section className="section soft">
        <div className="container">
          <div className="section-head">
            <div className="kicker">What a pathway can include</div>
            <h2>Understand it. Practise it. Review it.</h2>
            <p>
              Resources are developed around a stage, subject and topic. Depending
              on the pathway, they may combine explanations, examples and
              opportunities to practise and revisit learning.
            </p>
          </div>
          <div className="courses-elements-grid">
            {pathwayElements.map((item) => (
              <article className="courses-element-card" key={item.number}>
                <span>{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
          <div className="courses-learning-note">
            <div>
              <span className="courses-note-label">The learning approach</span>
              <h3>Build understanding, not just familiarity with answers.</h3>
            </div>
            <p>
              The aim is to help learners understand the ideas behind a topic,
              practise using what they know and identify where further study may
              be useful. Resources are intended to complement teaching and
              learning at school.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="kicker">Who Modupath supports</div>
            <h2>Useful learning support for the wider school community.</h2>
            <p>
              Learners, families, teachers and schools can contact Modupath about
              pathway information and the resources that may be suitable for
              their needs.
            </p>
          </div>
          <div className="courses-audience-grid">
            {audiences.map((item, index) => (
              <article className="courses-audience-card" key={item.title}>
                <span className="courses-audience-number">0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                {index === 2 ? (
                  <Link className="text-link" href="/schools">Information for schools →</Link>
                ) : (
                  <Link className="text-link" href="/enquiries">Make an enquiry →</Link>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section soft">
        <div className="container">
          <div className="section-head">
            <div className="kicker">Accessing Modupath resources</div>
            <h2>A straightforward online enquiry process.</h2>
            <p>
              Modupath operates online. An enquiry helps identify the stage,
              subject and type of support being requested before availability
              and access arrangements are confirmed.
            </p>
          </div>
          <div className="courses-access-grid">
            {accessSteps.map((item) => (
              <article className="courses-access-step" key={item.number}>
                <span>{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
          <div className="courses-related-links">
            <div>
              <h3>Looking for assessment information?</h3>
              <p>Find out about topic practice, written school assessments, marking and certificates.</p>
            </div>
            <Link className="button secondary" href="/assessments">View assessments</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="courses-faq">
            <div>
              <div className="kicker">Course information</div>
              <h2>Questions about learning pathways.</h2>
              <p>
                Not sure which pathway or resources to ask about? These answers
                explain how the Modupath framework works.
              </p>
            </div>
            <div className="courses-faq-list">
              <details>
                <summary>Which school stages does Modupath cover?</summary>
                <p>The learning pathway framework is organised for Scotland's S1, S2, S3, S4, S5 and S6 stages.</p>
              </details>
              <details>
                <summary>Are the resources available online?</summary>
                <p>Yes. Modupath operates online. The relevant access or supply arrangements are explained when an enquiry is answered.</p>
              </details>
              <details>
                <summary>Are all subjects and resources available at all times?</summary>
                <p>Availability can vary by subject, stage and programme. Contact Modupath with the learner's stage and subject to confirm current options.</p>
              </details>
              <details>
                <summary>Do Modupath resources replace school teaching?</summary>
                <p>No. The resources are designed to support learning alongside the teaching and guidance learners receive at school.</p>
              </details>
            </div>
          </div>

          <div className="cta-band courses-final-cta">
            <div>
              <h2>Find out which pathway may be suitable.</h2>
              <p>Tell Modupath the school stage and subject, and ask about current learning resources and arrangements.</p>
            </div>
            <Link className="button" href="/enquiries">Make an enquiry</Link>
          </div>
        </div>
      </section>
    </>
  );
}
