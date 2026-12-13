import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://modupath-public-site.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Modupath | Your Pathway to Excellence",
    template: "%s | Modupath"
  },
  description:
    "Modupath provides structured learning pathways and school-based assessment support for Scotland's S1–S6 learners.",
  applicationName: "Modupath",
  keywords: [
    "Modupath", "Scottish education", "S1", "S2", "S3", "S4", "S5", "S6",
    "National 5 preparation", "school assessment", "learning resources Scotland"
  ],
  authors: [{ name: "Modupath" }],
  alternates: { canonical: "/" },
  verification: {
    google: "iO2jvIxyMM_g8ZHXPzRiZp_ZoxINlSFtd02uzloxo0E"
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: "Modupath",
    title: "Modupath | Your Pathway to Excellence",
    description:
      "Building strong foundations, supporting assessment preparation and helping learners progress through Scotland's school stages.",
    url: siteUrl
  },
  twitter: {
    card: "summary",
    title: "Modupath | Your Pathway to Excellence",
    description: "Learning pathways and school-based assessment support for Scotland's S1–S6 learners."
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b1e3b"
};

const navItems = [
  ["Home", "/"],
  ["About", "/about"],
  ["Courses", "/courses"],
  ["Assessments", "/assessments"],
  ["For Schools", "/schools"]
] as const;

function BrandMark() {
  return (
    <Link href="/" className="brand" aria-label="Modupath home">
      <img src="/images/modupath-crest.webp" width="76" height="62" alt="Official Modupath crest" className="brand-mark" />
      <span className="brand-copy">
        <strong>MODUPATH</strong>
        <small>Your Pathway to Excellence</small>
      </span>
    </Link>
  );
}

function NavigationLinks() {
  return (
    <>
      {navItems.map(([label, href]) => (
        <Link key={href} href={href}>{label}</Link>
      ))}
      <Link href="/enquiries" className="nav-cta">Make an enquiry</Link>
    </>
  );
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Modupath",
    url: siteUrl,
    description:
      "An education initiative focused on structured learning and school-based assessment support for Scotland's S1–S6 stages.",
    email: "enquires.modupath@gmail.com"
  };

  return (
    <html lang="en-GB">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <header className="site-header">
          <div className="container header-inner">
            <BrandMark />
            <nav className="main-nav" aria-label="Main navigation">
              <NavigationLinks />
            </nav>
            <details className="mobile-menu">
              <summary aria-label="Open navigation menu">
                <span className="menu-lines" aria-hidden="true"><i /><i /><i /></span>
                <span>Menu</span>
              </summary>
              <nav className="mobile-nav" aria-label="Mobile navigation">
                <NavigationLinks />
              </nav>
            </details>
          </div>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <div className="container footer-grid">
            <div>
              <BrandMark />
              <p className="footer-intro">
                Clear learning pathways. Purposeful assessment. Progress with direction.
              </p>
            </div>
            <div>
              <h2>Explore</h2>
              <Link href="/courses">Courses</Link>
              <Link href="/assessments">Assessments</Link>
              <Link href="/schools">For schools</Link>
              <Link href="/enquiries">Enquiries</Link>
            </div>
            <div>
              <h2>Information</h2>
              <Link href="/about">About Modupath</Link>
              <Link href="/privacy">Privacy notice</Link>
              <a href="mailto:enquires.modupath@gmail.com">Email Modupath</a>
            </div>
          </div>
          <div className="container footer-bottom">
            <span>© {new Date().getFullYear()} Modupath. All rights reserved.</span>
            <span>Supporting learning across Scotland</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
