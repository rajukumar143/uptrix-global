import { crmUrl } from "@/content/crm-site";
import { crmHeader } from "@/content/crm-site";
import type { Metadata } from "next";
import College2LandingPage from "@/components/college/College2LandingPage";
import { getContent } from "@/lib/content-store";

export function generateMetadata(): Metadata {
  const { seo } = getContent().college;
  return {
    title: `College ERP & CRM | ${seo.pageTitle}`,
    description: seo.metaDescription,
    alternates: { canonical: crmUrl("/college") },
    openGraph: {
      title: `College ERP & CRM | ${seo.pageTitle}`,
      description: seo.metaDescription,
      type: "website",
      url: "/college",
      images: ["/logo-dark.png"],
    },
  };
}

export default function CollegePage() {
  const all = getContent();
  return <College2LandingPage header={crmHeader(all.header)} footer={all.crmLayout.footer} content={all.college} />;
}
