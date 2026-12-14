import { servicesUrl } from "@/content/services-site";
// The CRM subdomain (crm.uptrixglobal.com, or crm.localhost:3000 in development), like the HRMS subdomain.
// The CRM home page is at "/", pricing at "/pricing", about at "/about" and contact at "/contact".
const isDevelopment = process.env.NODE_ENV !== "production";

export const CRM_SUBDOMAIN_URL = (process.env.CRM_SITE_URL || (isDevelopment ? "http://crm.localhost:3000" : "https://crm.uptrixglobal.com")).replace(/\/+$/, "");

export function crmUrl(path = "/") {
  return `${CRM_SUBDOMAIN_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

// The CRM menu on the CRM subdomain: the CRM product lists the College and Real Estate pages under it.
export const CRM_SUB_LINKS = [
  { label: "College ERP & CRM", link: crmUrl("/college"), description: "Higher education, colleges & universities" },
  { label: "Real Estate CRM", link: crmUrl("/real-estate"), description: "Builders, brokers and property teams" },
  { label: "Services", link: servicesUrl("/"), description: "Custom apps, integrations and support" },
];

// The CRM product in the menu, shown on the CRM subdomain and the CRM pages only (not on the main website).
const CRM_PRODUCT = {
  label: "CRM",
  link: CRM_SUBDOMAIN_URL,
  description: "Capture every lead and automate follow-ups",
  subLinks: CRM_SUB_LINKS,
};

export function crmHeader<T extends { products: { label: string; subLinks: unknown[] }[] }>(header: T): T {
  return { ...header, products: [CRM_PRODUCT, ...header.products.filter((p) => p.label !== "CRM")] } as unknown as T;
}
