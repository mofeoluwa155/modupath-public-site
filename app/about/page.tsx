import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Modupath",
  description: "Learn about Modupath's purpose, educational approach and independent status.",
  alternates: { canonical: "/about" }
};

export default function AboutPage() {
  return (
    <>
      <section className="page-hero"><div className="container">
        <div className="eyebrow">About Modupath</div>
        <h1>Education with a clear direction.</h1>
        <p>Modupath is an independent education initiative built around the idea that learners make stronger progress when learning, practice and feedback work together.</p>
      </div></section>
      <section className="container content-section">
        <h2>Our purpose</h2>
        <p>Our purpose is to develop structured learning pathways and original assessment support for learners following Scotland&apos;s S1–S6 school stages. We want students to build secure foundations, understand what they are learning and approach assessment with greater confidence.</p>

        <h2>Our approach</h2>
        <ul>
          <li><strong>Build understanding:</strong> organise learning so that important ideas are explained and practised step by step.</li>
          <li><strong>Apply knowledge:</strong> give learners opportunities to use what they have learned in relevant questions and tasks.</li>
          <li><strong>Use feedback:</strong> make assessment and review part of the learning process, helping learners recognise what they understand and what needs more work.</li>
          <li><strong>Work with schools:</strong> develop a school-based assessment model that can be coordinated with participating schools.</li>
        </ul>

        <h2>Who we aim to support</h2>
        <p>Modupath is being developed for learners, parents, teachers and schools looking for additional structure around learning and assessment preparation. Course details and school arrangements will be confirmed as the programme develops.</p>

        <div className="notice">
          Modupath is an independent educational initiative. It is not part of, endorsed by or affiliated with the Scottish Qualifications Authority (SQA) or Qualifications Scotland. Any references to Scottish stages or qualifications are for educational context.
        </div>

        <h2>Created by</h2>
        <p><strong>Akintayo Mofeoluwa Richard</strong></p>
        <p>Modupath is being developed with a focus on clear learning pathways, original educational materials and practical collaboration with schools.</p>
      </section>
    </>
  );
}