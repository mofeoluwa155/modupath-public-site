import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy notice",
  description: "How Modupath collects, uses and protects information sent through its website.",
  alternates: { canonical: "/privacy" }
};

export default function PrivacyPage() {
  return (
    <>
      <section className="page-hero"><div className="container">
        <div className="eyebrow">Your information</div>
        <h1>Privacy notice.</h1>
        <p>This notice explains how Modupath handles information when you visit this website or send us an enquiry.</p>
      </div></section>
      <section className="container content-section privacy-content">
        <div className="notice">
          <strong>In brief:</strong> We ask for only the details needed to understand and reply to an enquiry. We do not sell enquiry information or use it for advertising.
        </div>

        <h2>1. Who is responsible for your information?</h2>
        <p>Modupath is responsible for the personal information collected through this website. For privacy questions or requests, contact us at <a href="mailto:rmofeoluwa@gmail.com"><u>rmofeoluwa@gmail.com</u></a>.</p>

        <h2>2. What information do we collect?</h2>
        <p>When you use the enquiry form, we collect your full name, email address, enquiry type, subject and message. We ask you to enter your email address twice to help identify typing mistakes; the confirmation entry is checked but is not stored as a separate field.</p>
        <p>If you select School, we also ask for your school name and position. You may optionally provide your local authority. You may also optionally tell us how you heard about Modupath.</p>
        <p>To help prevent automated or excessive submissions, our server may use the connection IP address to create a keyed, one-way digest and count recent submissions. The raw IP address is not added to your enquiry record or email. These rate-limit records are marked for expiry after 48 hours, and expired records are cleared during later form submissions.</p>
        <p>Our website host may also process technical information needed to deliver and protect the website, such as your IP address, browser or device details, the pages requested and the time of the request.</p>
        <p>Please do not submit passwords, payment details, health information or other sensitive personal information through the enquiry form.</p>

        <h2>3. Why do we use this information?</h2>
        <p>We use enquiry details to understand your question, respond to you, follow up where necessary and manage discussions with parents, learners, teachers and schools. We use the referral-source answer to understand how people find Modupath. We use the rate-limit digest only to reduce spam and excessive submissions.</p>
        <p>Our lawful basis for handling ordinary enquiries is legitimate interests: communicating with people who contact Modupath and managing those requests. Our interest is to answer questions and provide information about the learning and assessment services being discussed. We use technical rate-limiting information for website security and abuse prevention.</p>

        <h2>4. Where is information stored and who provides the website services?</h2>
        <p>The website is hosted by Vercel. Enquiry records are stored in Google Firebase Cloud Firestore, with the database configured in the London region. The website can also send an email notification about an enquiry to the Modupath contact inbox using Google email services.</p>
        <p>These providers process information to supply hosting, database and email services. Their privacy information is available from <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noreferrer"><u>Vercel</u></a> and <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer"><u>Google</u></a>.</p>
        <p>Some service providers may process limited information in other countries as part of their services. Where a restricted international transfer applies, the relevant data protection transfer protections must be used.</p>

        <h2>5. Who can access your information?</h2>
        <p>Enquiry details are available to the people authorised to manage Modupath enquiries and to the service providers that operate the website, database and email delivery. Database credentials are kept on the server and are not included in the public website code.</p>
        <p>We do not sell personal information or share it with advertisers.</p>

        <h2>6. How long do we keep it?</h2>
        <p>We keep enquiry information only while it is reasonably needed to respond, follow up and manage any related arrangement. We review records and arrange deletion when they are no longer needed or when a valid deletion request applies. Enquiry database records are currently removed manually. Copies of notification emails may also remain in the Modupath inbox until they are deleted.</p>
        <p>Rate-limit records contain a keyed digest rather than a raw IP address. They are marked to expire after 48 hours, and expired records are cleared during later form submissions.</p>

        <h2>7. Your data protection rights</h2>
        <p>Depending on the circumstances, you can ask us for a copy of your information, ask us to correct it, ask us to delete it, ask us to limit how it is used, or object to its use. Some rights apply only in particular circumstances.</p>
        <p>To make a request, email <a href="mailto:rmofeoluwa@gmail.com"><u>rmofeoluwa@gmail.com</u></a>. We may need to check your identity before acting on a request.</p>
        <p>You can also raise a concern with the UK Information Commissioner&apos;s Office (ICO) through its <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noreferrer"><u>complaints service</u></a>.</p>

        <h2>8. Children and students</h2>
        <p>Students should speak to a parent, guardian or teacher before sending an enquiry. Please keep messages focused on general questions about learning, courses or school arrangements. Do not send sensitive details about yourself or another student.</p>

        <h2>9. Cookies, advertising and automated decisions</h2>
        <p>Modupath does not use advertising cookies or analytics trackers on this website. Our hosting and security providers may process technical information needed to operate the service. We do not use enquiry information to make automated decisions about people.</p>

        <h2>10. Changes to this notice</h2>
        <p>We may update this notice when the website or the way enquiries are handled changes. The current version will always be published on this page.</p>

        <p className="form-help">Last updated: 12 December 2026.</p>
      </section>
    </>
  );
}
