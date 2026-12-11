import type { MetadataRoute } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://modupath-public-site.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "", "/about", "/courses", "/assessments", "/schools", "/enquiries", "/privacy"
  ];
  const now = new Date();

  return pages.map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: now,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path === "/enquiries" ? 0.8 : 0.7
  }));
}