// The services subdomain (services.uptrixglobal.com, or services.localhost:3000 in development).
// The services page is at "/". It is kept out of search results.
const isDevelopment = process.env.NODE_ENV !== "production";

export const SERVICES_SUBDOMAIN_URL = (process.env.SERVICES_SITE_URL || (isDevelopment ? "http://services.localhost:3000" : "https://services.uptrixglobal.com")).replace(/\/+$/, "");

export function servicesUrl(path = "/") {
  return `${SERVICES_SUBDOMAIN_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
