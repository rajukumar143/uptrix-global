import type { MetadataRoute } from "next";
import { liveStudies } from "@/content/stories";
import { getCategories, getPublishedPosts } from "@/lib/blog-store";
import { getContent } from "@/lib/content-store";
import { currentHostKind, hrmsSiteUrl } from "@/lib/host";
import { siteUrl } from "@/lib/site";

// Rebuilt every hour, and straight away when a post is saved, so Google sees new articles quickly
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  // The HRMS subdomain lists its own pages. The services subdomain is kept out of search results, so it has none.
  const kind = await currentHostKind();
  if (kind === "services") return [];
  if (kind === "hrms") {
    return [
      { url: hrmsSiteUrl("/"), lastModified: now, changeFrequency: "weekly", priority: 1 },
      { url: hrmsSiteUrl("/hr-suite"), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
      { url: hrmsSiteUrl("/it-suite"), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
      { url: hrmsSiteUrl("/finance-suite"), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    ];
  }
  const posts = getPublishedPosts().filter((p) => !p.noindex && !p.canonicalUrl);
  const latest = posts[0] ? new Date(posts[0].updatedAt) : now;

  const pages: MetadataRoute.Sitemap = [
    { url: siteUrl("/"), lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: siteUrl("/case-studies"), lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: siteUrl("/video-testimonials"), lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: siteUrl("/privacy"), lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: siteUrl("/terms"), lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: siteUrl("/blog"), lastModified: latest, changeFrequency: "daily", priority: 0.8 },
  ];

  const categoryPages = getCategories().map((c) => ({
    url: siteUrl(`/blog/category/${c.slug}`),
    lastModified: latest,
    changeFrequency: "weekly" as const,
    priority: 0.5,
  }));

  const postPages = posts.map((p) => ({
    url: siteUrl(`/blog/${p.slug}`),
    lastModified: new Date(p.updatedAt),
    changeFrequency: "monthly" as const,
    priority: 0.7,
    images: p.coverImage.src ? [siteUrl(p.coverImage.src)] : undefined,
  }));

  // Example case studies are left out until they're about a real customer
  const studyPages = liveStudies(getContent().caseStudies.studies)
    .filter((s) => !s.isExample)
    .map((s) => ({ url: siteUrl(`/case-studies/${s.slug}`), lastModified: now, changeFrequency: "monthly" as const, priority: 0.6 }));

  return [...pages, ...studyPages, ...categoryPages, ...postPages];
}
