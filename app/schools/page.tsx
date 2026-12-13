import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "School Assessment Partnerships and Teacher Resources",
  description: "Information for Scottish schools and teachers about Modupath learning resources, written assessment papers, administration, marking and results.",
  alternates: { canonical: "/schools" }
};

export default function SchoolsPage() {
  return (
    <>
      <section className="page-hero"><div className="container">
        <div className="eyebrow">For schools</div>
        <h1>Working together to support learners.</h1>
        <p>Modupath works online with teachers and schools interested in original learning resources and coordinated written assessments for Scotland’s S1–S6 stages. Each school programme is discussed and agreed before materials are supplied or an assessment is arranged.</p>
      </div></section>
      <section className="container content-section">
        <h2>How the school programme works</h2>
        <ul>
          <li><strong>School enquiry:</strong> a school contacts Modupath to discuss its needs and areas of interest.</li>
          <li><strong>Course and assessment planning:</strong> the learning content, assessment scope and requirements are discussed before any commitment.</li>
          <li><strong>Written assessment:</strong> where an arrangement is agreed, the school administers the assessment on its premises.</li>
          <li><strong>Marking and feedback:</strong> marking, results and any certificates follow the criteria agreed for that programme.</li>
        </ul>
        <h2>Teacher resource enquiries</h2>
        <p>Teachers can also contact Modupath to ask about original topic resources, revision materials and assessment-practice content that may be useful for lesson planning or classroom learning. Availability and resource formats are confirmed in response to each enquiry.</p>
        <h2>Planning a programme</h2>
        <p>Before a programme begins, Modupath and the school agree the subjects and stages, learner numbers, assessment scope, paper delivery, assessment date, marking criteria, reporting arrangements, any fees, data handling and each party’s responsibilities. The school provides the setting and organises the written assessment sitting; Modupath prepares and supplies the papers and coordinates marking and results under the agreed plan.</p>
        <div className="cta-band">
          <div><h2>Discuss a school partnership</h2><p>Use the enquiry form and select “School” as the enquiry type.</p></div>
          <Link className="button" href="/enquiries">School enquiry</Link>
        </div>
      </section>
    </>
  );
}
