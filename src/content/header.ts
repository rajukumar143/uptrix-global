import { HRMS_SUBDOMAIN_URL } from "@/content/hrms";
import { CRM_SUBDOMAIN_URL } from "@/content/crm-site";
// The top menu shared by every public page
export const headerDefaults = {
  homeLabel: "Home",
  homeLink: "/",
  productsLabel: "Products",
  // Each product appears in the Products drop-down. Sub links show underneath it (e.g. CRM -> EduTech CRM).
  products: [
    {
      label: "CRM",
      link: CRM_SUBDOMAIN_URL,
      description: "Capture every lead and automate follow-ups",
      subLinks: [] as { label: string; link: string; description: string }[],
    },
    {
      label: "HRMS",
      link: HRMS_SUBDOMAIN_URL,
      description: "Payroll, attendance, leave and people records",
      subLinks: [] as { label: string; link: string; description: string }[],
    },
  ],
  menuLinks: [
    { label: "Blog", link: "/blog" },
    { label: "Contact", link: "/crm/contact" },
  ],
  loginLabel: "",
  loginLink: "",
  buttonLabel: "",
  buttonLink: "",
};

export type HeaderContent = typeof headerDefaults;
