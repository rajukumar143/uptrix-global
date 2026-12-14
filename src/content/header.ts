import { HRMS_SUBDOMAIN_URL } from "@/content/hrms";
// The top menu shared by every public page
export const headerDefaults = {
  homeLabel: "Home",
  homeLink: "/",
  productsLabel: "Products",
  // Each product appears in the Products drop-down. The CRM menu is added on the CRM subdomain only (see crmHeader).
  products: [
    {
      label: "HRMS",
      link: HRMS_SUBDOMAIN_URL,
      description: "Payroll, attendance, leave and people records",
      subLinks: [
        { label: "HR Suite", link: `${HRMS_SUBDOMAIN_URL}/hr-suite`, description: "People, time and policies" },
        { label: "IT Suite", link: `${HRMS_SUBDOMAIN_URL}/it-suite`, description: "Tickets, assets, joiners" },
        { label: "Finance Suite", link: `${HRMS_SUBDOMAIN_URL}/finance-suite`, description: "Payslips, loans, F&F" },
      ] as { label: string; link: string; description: string }[],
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
