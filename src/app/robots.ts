import type { MetadataRoute } from "next";
import { currentHostKind, hrmsSiteUrl } from "@/lib/host";
import { siteUrl } from "@/lib/site";

// Tells search engines what to crawl: everything except the admin area.
// Each subdomain points to its own sitemap; the services subdomain has none, as its page is noindex.
export default async function robots(): Promise<MetadataRoute.Robots> {
  const kind = await currentHostKind();
  if (kind === "services") {
    return { rules: [{ userAgent: "*", allow: "/" }] };
  }
  if (kind === "hrms") {
    return {
      rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/api"] }],
      sitemap: hrmsSiteUrl("/sitemap.xml"),
      host: hrmsSiteUrl(),
    };
  }
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/api"] }],
    sitemap: siteUrl("/sitemap.xml"),
    host: siteUrl(),
  };
}
