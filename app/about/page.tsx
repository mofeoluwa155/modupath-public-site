import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Modupath",
  description: "Learn how Modupath develops online S1–S6 learning resources, teacher materials and school-based assessment support in Scotland.",
  alternates: { canonical: "/about" }
};

export default function AboutPage() {
  return (
    <>
      <section className="page-hero"><div className="container">
        <div className="eyebrow">About Modupath</div>
        <h1>Education with a clear direction.</h1>
        <p>Modupath is an online education initiative developing structured learning pathways, original study resources and assessment practice for Scotland’s S1–S6 school stages. Its approach connects clear explanations, purposeful practice and useful feedback so learners can strengthen understanding as they progress through secondary school.</p>
      </div></section>
      <section className="container content-section">
        <h2>Our purpose</h2>
        <p>Our purpose is to make learning support clearer and more structured for learners, families, teachers and schools. Modupath focuses on the Scottish secondary school journey from S1 to S6, including foundation-building in the broad general education years and preparation for senior-stage study.</p>

        <h2>Our approach</h2>
        <ul>
          <li><strong>Build understanding:</strong> organise learning so that important ideas are explained and practised step by step.</li>
          <li><strong>Apply knowledge:</strong> give learners opportunities to use what they have learned in relevant questions and tasks.</li>
          <li><strong>Use feedback:</strong> make assessment and review part of the learning process, helping learners recognise what they understand and what needs more work.</li>
          <li><strong>Work with schools:</strong> develop a school-based assessment model that can be coordinated with participating schools.</li>
        </ul>

        <h2>Who we support</h2>
        <ul>
          <li><strong>Learners:</strong> stage-based learning resources and topic practice to support understanding, independent study and preparation.</li>
          <li><strong>Parents and families:</strong> clear information about learning pathways and the resources currently available for each stage.</li>
          <li><strong>Teachers:</strong> original teaching, revision and assessment-practice materials that can be requested for classroom use.</li>
          <li><strong>Schools:</strong> the opportunity to discuss coordinated written assessments, including assessment scope, paper supply, administration, marking and results.</li>
        </ul>

        <h2>How delivery works</h2>
        <p>Modupath operates online. Learning information and enquiries are handled through the website, and resources are shared online or supplied to schools as agreed. Where a school-based written assessment programme is agreed, the participating school registers learners and organises the assessment sitting. Modupath prepares and supplies the papers and coordinates marking and results according to the agreed programme.</p>

        <h2>Our role</h2>
        <p>Modupath resources are intended to support and supplement school learning. They do not replace a learner’s school teaching or nationally recognised qualifications. Programme subjects, availability, delivery details and any certificate arrangements are confirmed before a programme begins.</p>

        <h2>Developed by Modupath</h2>
        <p>Modupath is built around clear learning pathways, original educational materials and practical collaboration with schools.</p>
      </section>
    </>
  );
}
