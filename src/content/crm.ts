import { HRMS_SUBDOMAIN_URL } from "@/content/hrms";
import { servicesUrl } from "@/content/services-site";

// Footer shared by the blog, case studies and video testimonials pages
export const crmLayoutDefaults = {
  footer: {
    tagline: "Uptrix builds connected software for leads, people and operations.",
    address: "Kukatpally, Hyderabad, Telangana 500085",
    email: "uptrixdigital@gmail.com",
    phone: "+91 9985199299",
    columns: [
      {
        heading: "Products",
        links: [
          { label: "Uptrix HRMS", link: HRMS_SUBDOMAIN_URL },
          { label: "Services", link: servicesUrl("/") },
        ],
      },
      {
        heading: "Resources",
        links: [
          { label: "Blog", link: "/blog" },
          { label: "Case studies", link: "/case-studies" },
          { label: "Video testimonials", link: "/video-testimonials" },
          { label: "Book a demo", link: "/#consultation-form" },
        ],
      },
      {
        heading: "Company",
        links: [
          { label: "Contact us", link: "/#consultation-form" },
          { label: "Uptrix home", link: "/" },
        ],
      },
    ],
    copyrightText: "Uptrix Global. All rights reserved.",
    legalLinks: [
      { label: "Privacy", link: "/privacy" },
      { label: "Terms", link: "/terms" },
      { label: "uptrixglobal.com", link: "/" },
    ],
  },
};

export type CrmLayoutContent = typeof crmLayoutDefaults;
