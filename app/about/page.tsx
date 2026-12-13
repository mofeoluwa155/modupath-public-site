import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Modupath | Online S1–S6 Learning Support in Scotland",
  description:
    "Discover Modupath's purpose, online S1–S6 learning pathways, original study resources, teacher materials and school-based assessment support in Scotland.",
  alternates: { canonical: "/about" }
};

const audiences = [
  {
    number: "01",
    title: "Learners",
    text: "Explore stage-based learning pathways and topic practice designed to strengthen understanding, build confidence with subject content and support independent study.",
    link: "/courses",
    linkText: "Explore learning pathways"
  },
  {
    number: "02",
    title: "Parents and families",
    text: "Understand what Modupath is developing, which learning resources may be relevant to a school stage and how to ask about current availability.",
    link: "/enquiries",
    linkText: "Ask about resources"
  },
  {
    number: "03",
    title: "Teachers",
    text: "Enquire about original teaching, revision and assessment-practice materials that may support classroom learning, lesson preparation and topic consolidation.",
    link: "/enquiries",
    linkText: "Make a teacher enquiry"
  },
  {
    number: "04",
    title: "Schools",
    text: "Discuss a school-based written assessment programme, with the scope, paper supply, administration, marking and reporting arrangements agreed in advance.",
    link: "/schools",
    linkText: "Information for schools"
  }
];

const principles = [
  {
    number: "01",
    title: "Understanding comes first",
    text: "Learning materials should help explain important ideas clearly before asking learners to apply them."
  },
  {
    number: "02",
    title: "Practice has a purpose",
    text: "Questions and activities should connect to what has been taught and give learners a useful way to check their understanding."
  },
  {
    number: "03",
    title: "Feedback guides next steps",
    text: "Reviewing answers and identifying gaps can help learners decide what to revisit and practise next."
  }
];

const process = [
  {
    number: "01",
    title: "Understand the need",
    text: "A learner, family member, teacher or school contacts Modupath and explains the stage, subject or type of support they are asking about."
  },
  {
    number: "02",
    title: "Confirm what is available",
    text: "Modupath responds with relevant information about current resources, pathway details or possible school arrangements."
  },
  {
    number: "03",
    title: "Agree how it will be provided",
    text: "Where a resource or school programme is suitable, the content, format, timing and responsibilities are confirmed before it proceeds."
  }
];

export default function AboutPage() {
  return (
    <>
      <section className="page-hero about-hero">
        <div className="container">
          <div className="eyebrow">About Modupath</div>
          <h1>A clearer path through secondary-school learning.</h1>
          <p>
            Modupath is an online education initiative focused on Scotland’s S1–S6
            school stages. We develop structured learning pathways, original study
            resources and assessment practice to help connect understanding, practice
            and progress.
          </p>
          <div className="hero-actions about-hero-actions">
            <Link className="button" href="/courses">Explore learning pathways</Link>
            <Link className="button secondary" href="/enquiries">Contact Modupath</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container about-intro">
          <div className="about-intro-copy">
            <div className="kicker">Why Modupath exists</div>
            <h2>Learning is stronger when the next step is clear.</h2>
            <p>
              Secondary school brings new subjects, more demanding ideas and changing
              expectations. Learners need opportunities to build secure foundations,
              understand what they are studying and practise applying their knowledge.
            </p>
            <p>
              Modupath is being developed to support that journey with organised
              learning pathways and original educational materials. The focus is not
              simply on giving learners more questions. It is on helping them make
              sense of the learning, use it and recognise what they should work on next.
            </p>
          </div>
          <aside className="about-purpose-panel">
            <span className="about-panel-label">Our purpose</span>
            <h2>Learn with direction. Practise with purpose. Progress with understanding.</h2>
            <p>
              A practical approach to learning support for Scotland’s S1–S6 stages,
              delivered online and developed with learners, teachers and schools in mind.
            </p>
          </aside>
        </div>
      </section>

      <section className="section soft">
        <div className="container">
          <div className="section-head">
            <div className="kicker">Who we support</div>
            <h2>One educational purpose. Different kinds of support.</h2>
            <p>
              Modupath is intended to support the people involved in learning:
              students building knowledge, families looking for clear information,
              teachers seeking useful resources and schools exploring assessment support.
            </p>
          </div>
          <div className="about-audience-grid">
            {audiences.map((item) => (
              <article className="card about-audience-card" key={item.number}>
                <div className="card-symbol">{item.number}</div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <Link className="text-link" href={item.link}>{item.linkText} →</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="kicker">Our learning principles</div>
            <h2>What guides the way we develop resources.</h2>
            <p>
              The quality of a learning resource is not measured only by how many
              questions it contains. It should help learners understand, apply and review.
            </p>
          </div>
          <div className="about-principles-grid">
            {principles.map((item) => (
              <article className="card about-principle-card" key={item.number}>
                <div className="about-number">{item.number}</div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section soft">
        <div className="container">
          <div className="section-head">
            <div className="kicker">How Modupath works</div>
            <h2>Online enquiries. Clear arrangements. Resources with a purpose.</h2>
            <p>
              Modupath operates online. The details are discussed first so that
              learners, teachers and schools know what is available and what to expect.
            </p>
          </div>
          <div className="about-process-grid">
            {process.map((item) => (
              <article className="about-process-step" key={item.number}>
                <span>{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split about-assessment">
          <div>
            <div className="kicker">Working with schools</div>
            <h2>A school-based approach to written assessment.</h2>
            <p>
              Where a programme is agreed with a school, Modupath prepares and supplies
              the written assessment papers. The participating school registers learners
              and organises the assessment sitting on its premises. Marking, results and
              any certificate arrangements are handled according to the plan agreed
              before the programme begins.
            </p>
            <p>
              This keeps responsibilities clear: the school provides and manages the
              assessment setting, while Modupath prepares the materials and coordinates
              the agreed assessment process.
            </p>
            <Link className="text-link" href="/assessments">Read about our assessment approach →</Link>
          </div>
          <div className="split-panel">
            <h2>Clear expectations from the start.</h2>
            <p>Before a school programme proceeds, the important details are discussed and agreed.</p>
            <ul className="check-list">
              <li>Stage, subject and assessment scope</li>
              <li>Paper supply and assessment date</li>
              <li>School administration and learner registration</li>
              <li>Marking, reporting and any certificate criteria</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section soft">
        <div className="container about-boundaries">
          <div className="kicker">Our role and commitments</div>
          <h2>Support for learning, with clear boundaries.</h2>
          <p>
            Modupath resources are designed to supplement school learning. They do not
            replace classroom teaching, a school’s curriculum responsibilities or
            nationally recognised qualifications. Modupath is an independent
            educational initiative, not a school, examination authority or awarding body.
          </p>
          <p>
            Subjects, resource availability, delivery formats, school arrangements,
            fees and any certificate criteria are confirmed directly before a programme
            begins. We aim to describe what is available clearly rather than promise
            services or outcomes that have not been agreed.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-band">
            <div>
              <h2>Take the next step with Modupath.</h2>
              <p>
                Explore the learning pathway information or contact us with a question
                about resources, teacher materials or school assessment arrangements.
              </p>
            </div>
            <Link className="button" href="/enquiries">Make an enquiry</Link>
          </div>
        </div>
      </section>
    </>
  );
}
