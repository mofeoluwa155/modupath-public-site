import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Modupath | Your Pathway to Excellence",
  description: "Explore Modupath learning pathways and school-based assessment support for Scotland's S1–S6 learners.",
  alternates: { canonical: "/" }
};

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div>
            <div className="eyebrow">Learn · Assess · Achieve</div>
            <h1>Your next step starts with a <span>strong foundation.</span></h1>
            <p>
              Modupath supports Scotland&apos;s S1–S6 learning journey with structured
              pathways, purposeful assessment preparation and clear opportunities to
              build knowledge and make progress.
            </p>
            <div className="hero-actions">
              <Link className="button" href="/courses">Explore learning pathways</Link>
              <Link className="button secondary" href="/enquiries">Make an enquiry</Link>
            </div>
          </div>
          <div className="hero-art">
            <figure className="hero-photo-frame">
              <img
                src="/images/students-classroom.webp"
                alt="Illustrative photograph of secondary-school students studying together around a laptop."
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
              <h3>Build the foundations</h3>
              <p>Support S1–S3 learners in developing the knowledge, understanding and study habits that help prepare them for senior school.</p>
              <Link className="text-link" href="/courses">Explore courses →</Link>
            </article>
            <article className="card">
              <div className="card-symbol">02</div>
              <h3>Prepare with purpose</h3>
              <p>Use structured practice and carefully developed assessment materials to help learners understand expectations and identify areas to improve.</p>
              <Link className="text-link" href="/assessments">Our assessment approach →</Link>
            </article>
            <article className="card">
              <div className="card-symbol">03</div>
              <h3>Work with schools</h3>
              <p>Explore a school-based model where assessment materials, administration and feedback can be coordinated with participating schools.</p>
              <Link className="text-link" href="/schools">Information for schools →</Link>
            </article>
          </div>
        </div>
      </section>

      <section className="section soft">
        <div className="container split">
          <div>
            <div className="kicker">A clear pathway</div>
            <h2>From the first steps in secondary school to senior-stage preparation.</h2>
            <p>
              Modupath follows the Scottish S1–S6 structure. The focus is not simply
              on completing questions; it is on understanding concepts, practising
              carefully and using feedback to make progress.
            </p>
            <Link className="text-link" href="/about">Discover the Modupath vision →</Link>
          </div>
          <div className="split-panel">
            <h2>Learn. Assess. Achieve.</h2>
            <p>Three connected parts of one learning journey: strengthen understanding, apply knowledge and recognise progress.</p>
            <ul className="check-list">
              <li>Clear stage-based learning pathways</li>
              <li>Purposeful practice and assessment materials</li>
              <li>School-centred delivery and feedback</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-band">
            <div>
              <h2>Have a question about Modupath?</h2>
              <p>Parents, learners, teachers and schools can contact us with an enquiry.</p>
            </div>
            <Link className="button" href="/enquiries">Contact Modupath</Link>
          </div>
        </div>
      </section>
    </>
  );
}
