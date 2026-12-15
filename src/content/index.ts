import { blogDefaults } from "./blog";
import { crmLayoutDefaults } from "./crm";
import { headerDefaults } from "./header";
import { hrmsDefaults } from "./hrms-site";
import { homeDefaults } from "./home";
import { caseStudiesDefaults, reviewsDefaults, videoTestimonialsDefaults } from "./stories";
import { trackingDefaults } from "./tracking";

// Every editable page. The key is how the content is stored in content/site.json.
export const defaultContent = {
  header: headerDefaults,
  home: homeDefaults,
  caseStudies: caseStudiesDefaults,
  videoTestimonials: videoTestimonialsDefaults,
  reviews: reviewsDefaults,
  blog: blogDefaults,
  crmLayout: crmLayoutDefaults,
  tracking: trackingDefaults,
  hrms: hrmsDefaults,
};

export type SiteContent = typeof defaultContent;
export type PageKey = keyof SiteContent;

// How each page appears in the admin dashboard, and which public pages it affects.
export const pageInfo: Record<PageKey, { title: string; description: string; paths: string[] }> = {
  header: {
    title: "Top menu",
    description: "The menu at the top of every page: Home, the Products drop-down (HRMS, CleverIntent), other links and the demo button.",
    paths: ["/"],
  },
  home: { title: "Home page", description: "The main Uptrix page: hero slides, HRMS and CRM sections, FAQ and footer.", paths: ["/"] },
  caseStudies: {
    title: "Case studies",
    description: "Customer stories with results. Each story gets its own page. Turn off \"Is example\" once a story is about a real customer.",
    paths: ["/case-studies"],
  },
  videoTestimonials: {
    title: "Video testimonials",
    description: "Paste YouTube links of customer videos. Until a product has a video, its pages show \"coming soon\" cards.",
    paths: ["/video-testimonials"],
  },
  reviews: {
    title: "Reviews",
    description: "Star ratings and quotes shown on the product pages. The product decides which pages show each review. Turn off \"Is example\" for real customers.",
    paths: ["/"],
  },
  blog: { title: "Blog page text", description: "Headings, labels and the call to action around your blog posts. Write the posts in Blog posts.", paths: ["/blog"] },
  crmLayout: {
    title: "Footer (blog & stories)",
    description: "The footer on the blog, case studies and video testimonials pages. The home page footer is edited in Home page.",
    paths: ["/blog", "/case-studies", "/video-testimonials"],
  },
  hrms: {
    title: "HRMS subdomain (hrms.uptrixglobal.com)",
    description: "The HRMS home page and the HR, IT and Finance suite pages: headings, copy, modules, steps, questions, setup checklist and footer.",
    paths: ["/hr-suite", "/it-suite", "/finance-suite", "/hrms-home"],
  },
  tracking: {
    title: "Google & Meta Ads / GTM",
    description: "Configure Google Tag Manager (GTM), Google Ads conversion tags, Meta (Facebook) Pixel, and custom marketing scripts.",
    paths: ["/", "/blog"],
  },
};

export const pageKeys = Object.keys(defaultContent) as PageKey[];

export function isPageKey(k: string): k is PageKey {
  return (pageKeys as string[]).includes(k);
}
