# Modupath public website

A public information and enquiry website for Modupath, built with Next.js and prepared for Vercel deployment.

## Included

- Home, About, Courses, Assessments, For Schools, Enquiries and Privacy pages
- Responsive layout and accessible internal navigation
- Page-level titles and descriptions, canonical URLs and Open Graph metadata
- Organisation JSON-LD structured data
- Automatically generated `/robots.txt` and `/sitemap.xml`
- Server-side enquiry endpoint using Firebase Admin and Gmail SMTP
- Enquiry records saved in Firestore before email notification is attempted

## Required environment variables

- `NEXT_PUBLIC_SITE_URL`: the exact public production URL
- `FIREBASE_PROJECT_ID`
- `FIREBASE_CLIENT_EMAIL`
- `FIREBASE_PRIVATE_KEY`
- `GMAIL_USER`
- `GMAIL_APP_PASSWORD`
- `ENQUIRY_RECIPIENT`

Set these in Vercel Project Settings → Environment Variables. Mark private credentials as Sensitive/Encrypted. Never commit Firebase service-account credentials or the Gmail App Password to GitHub. Never prefix private credentials with `NEXT_PUBLIC_`.

The Firebase browser configuration is not used by this site. Enquiries are sent to a server route, which accesses Firestore using Firebase Admin credentials.

## Enquiry delivery

The API saves an enquiry to the Firestore `enquiries` collection first. It then attempts to send an email notification using Gmail SMTP. A notification failure does not delete the saved enquiry; the form reports that the message was saved but that email delivery could not be completed.

## Search engine discovery

The app provides crawlable internal links, semantic page headings, unique page metadata, canonical URLs, organisation structured data, a sitemap and robots rules. After deployment:

1. Set `NEXT_PUBLIC_SITE_URL` to the exact production URL.
2. Add the deployed URL as a URL-prefix property in Google Search Console.
3. Verify ownership and submit `https://YOUR-PRODUCTION-URL/sitemap.xml`.
4. Inspect the home page and key pages in Search Console and request indexing where available.

These steps help Google discover and understand the pages. They do not guarantee indexing or rankings.

## Independence and status

Modupath is presented as an independent educational initiative. It is not affiliated with or endorsed by SQA or Qualifications Scotland. Course catalogues, school partnerships and assessment arrangements must only be described as available after they have been confirmed.

## Before public launch

Review the privacy notice and retention arrangements, test enquiry storage and email delivery, configure Firestore access and abuse protections, and confirm the canonical production URL.