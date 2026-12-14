import { crmUrl } from "@/content/crm-site";
import { crmHeader } from "@/content/crm-site";
import type { Metadata } from "next";
import CollegeLandingPage from "@/components/college/CollegeLandingPage";
import { getContent } from "@/lib/content-store";

export function generateMetadata(): Metadata {
  const { seo } = getContent().college;
  return {
    title: seo.pageTitle,
    description: seo.metaDescription,
    alternates: { canonical: crmUrl("/college") },
  };
}

export default function CrmCollegePage() {
  const all = getContent();
  return <CollegeLandingPage header={crmHeader(all.header)} footer={all.crmLayout.footer} content={all.college} />;
}
