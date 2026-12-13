import type { Metadata, Viewport } from "next";
import Link from "next/link";
import MobileMenu from "./components/MobileMenu";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://modupath-public-site.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Modupath | S1–S6 Learning Resources in Scotland",
    template: "%s | Modupath"
  },
  description: "Modupath develops online learning pathways, original teaching resources and assessment practice for Scotland’s S1–S6 school stages, supporting learners, teachers, families and schools.",
  applicationName: "Modupath",
  keywords: [
    "Modupath", "Scottish education", "S1", "S2", "S3", "S4", "S5", "S6",
    "Scottish secondary school resources", "S1–S6 learning pathways", "National 5 study support", "Higher study preparation", "teacher resources Scotland", "school-based written assessment"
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
    title: "Modupath | Scottish S1–S6 Learning Resources",
    description:
      "Online learning pathways, original study resources, teacher materials and school-based written assessment support for Scotland's S1–S6 stages.",
    url: siteUrl
  },
  twitter: {
    card: "summary",
    title: "Modupath | Your Pathway to Excellence",
    description: "Online learning pathways, original study resources and assessment practice for Scotland’s S1–S6 school stages."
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
    "@id": siteUrl + "#organization",
    name: "Modupath",
    url: siteUrl,
    logo: siteUrl + "/images/modupath-crest.webp",
    image: siteUrl + "/images/modupath-crest.webp",
    description:
      "An online education initiative developing structured learning pathways, original teaching resources and assessment practice for Scotland's S1–S6 school stages.",
    email: "enquries.modupath@gmail.com",
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Scotland, United Kingdom"
    },
    knowsAbout: [
      "Scottish secondary education from S1 to S6",
      "National 5 study and assessment preparation",
      "Higher-level study preparation",
      "Teacher learning resources",
      "School-based written assessment"
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "Enquiries",
      email: "enquries.modupath@gmail.com",
      availableLanguage: "English"
    }
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Modupath",
    url: siteUrl,
    publisher: { "@id": siteUrl + "#organization" }
  };

  return (
    <html lang="en-GB">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <header className="site-header">
          <div className="container header-inner">
            <BrandMark />
            <nav className="main-nav" aria-label="Main navigation">
              <NavigationLinks />
            </nav>
            <MobileMenu />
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
              <a href="mailto:enquries.modupath@gmail.com">Email Modupath</a>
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
