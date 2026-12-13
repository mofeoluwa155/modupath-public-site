import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Modupath | Online S1–S6 Learning Resources in Scotland",
  description:
    "Modupath develops online learning pathways, original study resources and assessment practice for Scotland's S1–S6 school stages, supporting learners, families, teachers and schools.",
  alternates: { canonical: "/" }
};

const audiences = [
  {
    number: "01",
    title: "Learners and families",
    text: "Explore stage-based learning pathways, topic explanations and practice resources that can help learners strengthen understanding and build more confident study habits.",
    link: "/courses",
    linkText: "Explore learning pathways"
  },
  {
    number: "02",
    title: "Teachers",
    text: "Enquire about original topic resources, revision materials and assessment-practice content that may support lesson planning, classroom learning and consolidation.",
    link: "/courses",
    linkText: "View learning resources"
  },
  {
    number: "03",
    title: "Schools",
    text: "Discuss resource requests and possible written-assessment arrangements, with responsibilities, scope and delivery details agreed before a programme begins.",
    link: "/schools",
    linkText: "Information for schools"
  }
];

const stages = [
  { stage: "S1–S2", title: "Build foundations", text: "Develop core knowledge, subject vocabulary and effective learning habits." },
  { stage: "S3", title: "Connect and prepare", text: "Consolidate important learning and prepare for senior-phase study." },
  { stage: "S4", title: "Strengthen understanding", text: "Build subject confidence and practise applying course knowledge." },
  { stage: "S5", title: "Extend learning", text: "Make connections across topics and develop independent study skills." },
  { stage: "S6", title: "Consolidate and progress", text: "Review learning and prepare for further study, training or employment." }
];

const approach = [
  {
    number: "01",
    title: "Understand",
    text: "Clear explanations and structured topic materials help learners make sense of the ideas they are studying."
  },
  {
    number: "02",
    title: "Practise",
    text: "Worked examples and purposeful questions give learners opportunities to apply knowledge."
  },
  {
    number: "03",
    title: "Review",
    text: "Revision and assessment practice can help identify strengths and topics that may need more attention."
  }
];

export default function HomePage() {
  return (
    <>
      <section className="hero home-hero">
        <div className="container hero-inner">
          <div className="home-hero-copy">
            <div className="eyebrow">Your Pathway to Excellence</div>
            <h1>Clear learning pathways for every stage of secondary school.</h1>
            <p>
              Modupath is an online education initiative developing structured
              learning pathways, original study resources and assessment practice
              for Scotland's S1–S6 stages. We bring clear learning support and
              purposeful practice together for learners, families, teachers and
              schools.
            </p>
            <div className="hero-actions">
              <Link className="button" href="/courses">Explore learning pathways</Link>
              <Link className="button secondary" href="/enquiries">Make an enquiry</Link>
            </div>
            <div className="home-hero-meta">
              <span>Online learning support</span>
              <span>Scotland S1–S6</span>
              <span>For learners, teachers and schools</span>
            </div>
          </div>
          <div className="hero-art">
            <figure className="hero-photo-frame">
              <img
                src="https://images.pexels.com/photos/8423402/pexels-photo-8423402.jpeg?cs=srgb&dl=pexels-pavel-danilyuk-8423402.jpg&fm=jpg"
                alt="Secondary-school students working together in small groups at classroom desks."
                fetchPriority="high"
              />
              <figcaption className="hero-photo-caption">
                <strong>Learning together. Progressing together.</strong>
                <span>Illustrative classroom photograph</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section home-intro-section">
        <div className="container home-intro-grid">
          <div>
            <div className="kicker">About Modupath</div>
            <h2>Learning support with a clear sense of direction.</h2>
          </div>
          <div>
            <p>
              Progress through secondary school involves more than moving from
              one year to the next. Learners need secure foundations, clear
              explanations, opportunities to practise and time to review what
              they have understood. Modupath organises its learning pathway
              framework around these priorities, from S1 through to S6.
            </p>
            <Link className="text-link" href="/about">Discover our purpose and approach →</Link>
          </div>
        </div>
      </section>

      <section className="section soft">
        <div className="container">
          <div className="section-head">
            <div className="kicker">Who we support</div>
            <h2>Designed around the wider learning community.</h2>
            <p>
              Modupath provides information and online enquiries for people
              looking for learning resources, teacher materials or school
              assessment arrangements.
            </p>
          </div>
          <div className="cards home-audience-cards">
            {audiences.map((item) => (
              <article className="card home-audience-card" key={item.number}>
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
            <div className="kicker">Learning across S1–S6</div>
            <h2>A pathway for each stage of secondary school.</h2>
            <p>
              The focus of learning changes over time. Our framework sets out
              stage-based priorities to help learners and families identify
              the kind of support they may need.
            </p>
          </div>
          <div className="home-stage-grid">
            {stages.map((item) => (
              <article className="home-stage-card" key={item.stage}>
                <span>{item.stage}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
          <div className="home-section-link">
            <Link className="button secondary" href="/courses">See all learning pathways</Link>
          </div>
        </div>
      </section>

      <section className="section soft">
        <div className="container">
          <div className="section-head">
            <div className="kicker">The Modupath approach</div>
            <h2>Understand the topic. Practise the skill. Review the learning.</h2>
            <p>
              Learning resources can support progress when they help learners
              understand ideas and use them, not simply look over information.
            </p>
          </div>
          <div className="home-approach-grid">
            {approach.map((item) => (
              <article className="home-approach-card" key={item.number}>
                <span>{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container home-assessment-split">
          <div>
            <div className="kicker">Assessment and preparation</div>
            <h2>Practice that helps make learning clearer.</h2>
            <p>
              Modupath develops original practice questions and written
              assessment materials connected to learning pathways. For a
              school assessment programme, the school and Modupath agree the
              subjects, scope, responsibilities and arrangements in advance.
            </p>
            <Link className="text-link" href="/assessments">Explore assessment information →</Link>
          </div>
          <div className="home-assessment-panel">
            <h3>For participating schools</h3>
            <ul className="check-list">
              <li>Discuss the stage, subject and purpose of the assessment.</li>
              <li>Agree the paper scope, date and delivery arrangements.</li>
              <li>Modupath prepares and supplies the written papers.</li>
              <li>The school registers learners and organises the sitting.</li>
              <li>Marking, results and certificates follow the agreed programme.</li>
            </ul>
            <Link className="text-link home-panel-link" href="/schools">How school arrangements work →</Link>
          </div>
        </div>
      </section>

      <section className="section home-final-section">
        <div className="container">
          <div className="cta-band">
            <div>
              <h2>Start with a clear enquiry.</h2>
              <p>
                Tell us the school stage, subject and type of learning support
                or school resource you are interested in. We will explain what
                is currently available and the next steps.
              </p>
            </div>
            <Link className="button" href="/enquiries">Contact Modupath</Link>
          </div>
        </div>
      </section>
    </>
  );
}
