import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "S1–S6 Learning Resources and Assessment Support in Scotland",
  description: "Online learning pathways, original teaching resources and school-based assessment support for Scotland’s S1–S6 school stages.",
  alternates: { canonical: "/" }
};

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div>
            <div className="eyebrow">Learn · Assess · Achieve</div>
            <h1>Your next step in Scottish secondary school starts with a <span>strong foundation.</span></h1>
            <p>
              Modupath is an online education initiative developing structured learning
              pathways, original study resources and assessment practice for Scotland&apos;s
              S1–S6 school stages. We support learners, families, teachers and schools
              with clear resources and practical ways to strengthen learning.
            </p>
            <div className="hero-actions">
              <Link className="button" href="/courses">Explore learning pathways</Link>
              <Link className="button secondary" href="/enquiries">Make an enquiry</Link>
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

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="kicker">The Modupath approach</div>
            <h2>Learning with direction. Progress with purpose.</h2>
            <p>
              Every stage of school brings different demands. Modupath brings learning,
              practice and feedback together to support students from early secondary
              foundations through senior-stage preparation.
            </p>
          </div>
          <div className="cards">
            <article className="card">
              <div className="card-symbol">01</div>
              <h3>For learners and families</h3>
              <p>Find out about stage-based learning pathways and topic practice designed to help S1–S6 learners strengthen understanding and build consistent study habits.</p>
              <Link className="text-link" href="/courses">Explore courses →</Link>
            </article>
            <article className="card">
              <div className="card-symbol">02</div>
              <h3>For teachers</h3>
              <p>Request original teaching, revision and assessment-practice resources that can support lesson planning, classroom learning and topic consolidation.</p>
              <Link className="text-link" href="/courses">Explore learning resources →</Link>
            </article>
            <article className="card">
              <div className="card-symbol">03</div>
              <h3>For schools</h3>
              <p>Discuss a coordinated written-assessment model. Modupath prepares and supplies papers; participating schools organise and administer the assessment.</p>
              <Link className="text-link" href="/schools">Information for schools →</Link>
            </article>
          </div>
        </div>
      </section>

      <section className="section soft">
        <div className="container split">
          <div>
            <div className="kicker">Online learning support</div>
            <h2>Resources that connect classroom learning, independent study and assessment practice.</h2>
            <p>
              Modupath develops original learning materials for Scotland&apos;s S1–S6
              stages. Learners and families can enquire about available pathways, while
              teachers can request resources to support teaching, revision and topic
              consolidation. Materials are shared online or supplied to schools as
              agreed for each programme.
            </p>
            <Link className="text-link" href="/about">How Modupath works →</Link>
          </div>
          <div className="split-panel">
            <h2>How school assessments work</h2>
            <p>Written assessments take place at a participating school when a programme has been agreed.</p>
            <ul className="check-list">
              <li>The school and Modupath agree the stage, subject and assessment scope.</li>
              <li>Modupath prepares and supplies the written assessment papers.</li>
              <li>The school registers learners and organises the assessment sitting.</li>
              <li>Modupath coordinates marking and results under the agreed arrangements.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-band">
            <div>
              <h2>Have a question about Modupath?</h2>
              <p>Ask about learning resources, teacher materials, current pathways or school assessment arrangements.</p>
            </div>
            <Link className="button" href="/enquiries">Contact Modupath</Link>
          </div>
        </div>
      </section>
    </>
  );
}
