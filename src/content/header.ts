import { HRMS_SUBDOMAIN_URL } from "@/content/hrms";
import { servicesUrl } from "@/content/services-site";
// The top menu shared by every public page
export const headerDefaults = {
  homeLabel: "Home",
  homeLink: "/",
  productsLabel: "Products",
  // Each product appears in the Products drop-down. Products shown in the drop-down menu.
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
    {
      label: "CleverIntent",
      link: "https://cleverintent.com/",
      description: "AI CRM for education and real estate",
      subLinks: [
        { label: "Education", link: "https://cleverintent.com/education", description: "AI CRM for schools and colleges" },
        { label: "Real Estate", link: "https://cleverintent.com/real-estate", description: "AI CRM for property sales teams" },
      ] as { label: string; link: string; description: string }[],
    },
  ],
  menuLinks: [
    { label: "Services", link: servicesUrl("/") },
    { label: "Blog", link: "/blog" },
    { label: "Contact", link: "/#consultation-form" },
  ],
  loginLabel: "",
  loginLink: "",
  buttonLabel: "",
  buttonLink: "",
};

export type HeaderContent = typeof headerDefaults;
