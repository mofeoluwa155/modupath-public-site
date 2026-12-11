import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Information for schools",
  description: "Information for schools interested in Modupath's planned course and school-based assessment model.",
  alternates: { canonical: "/schools" }
};

export default function SchoolsPage() {
  return (
    <>
      <section className="page-hero"><div className="container">
        <div className="eyebrow">For schools</div>
        <h1>Working together to support learners.</h1>
        <p>Modupath is exploring a school-centred approach to learning support and written assessment. We welcome enquiries from schools interested in understanding the proposed model.</p>
      </div></section>
      <section className="container content-section">
        <h2>How the proposed model could work</h2>
        <ul>
          <li><strong>School enquiry:</strong> a school contacts Modupath to discuss its needs and areas of interest.</li>
          <li><strong>Course and assessment planning:</strong> the learning content, assessment scope and requirements are discussed before any commitment.</li>
          <li><strong>Written assessment:</strong> where an arrangement is agreed, the school would administer the assessment on its premises.</li>
          <li><strong>Marking and feedback:</strong> marking, results and any certificates would follow the criteria agreed for that programme.</li>
        </ul>
        <h2>What we need to establish with each school</h2>
        <p>Before a programme begins, the details would need to be agreed, including subjects, stages, learner numbers, assessment arrangements, delivery dates, fees (if any), marking criteria, data handling and responsibilities.</p>
        <div className="notice">
          This is a proposed operating model. Modupath is not currently claiming a network of participating schools, official accreditation or endorsement by an awarding body.
        </div>
        <div className="cta-band">
          <div><h2>Discuss a possible school partnership</h2><p>Use the enquiry form and select “School” as the enquiry type.</p></div>
          <Link className="button" href="/enquiries">School enquiry</Link>
        </div>
      </section>
    </>
  );
}