import type { MetadataRoute } from "next";
import { currentHostKind, hrmsSiteUrl } from "@/lib/host";

// Tells search engines what to crawl: everything except the admin area and the sitemap.
// The sitemap is blocked for all bots, so it is not listed here. The services subdomain is noindex, so its page stays out of search results.
export default async function robots(): Promise<MetadataRoute.Robots> {
  const kind = await currentHostKind();
  if (kind === "services") {
    return { rules: [{ userAgent: "*", allow: "/", disallow: ["/sitemap.xml"] }] };
  }
  if (kind === "hrms") {
    return {
      rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/api", "/sitemap.xml"] }],
      host: hrmsSiteUrl(),
    };
  }
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/api", "/sitemap.xml"] }],
  };
}
