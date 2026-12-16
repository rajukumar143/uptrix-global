import { headers } from "next/headers";

export type HostKind = "main" | "hrms" | "services" | "admin";

// Which site the request is for, read from the Host header (same rules as src/middleware.ts)
export async function currentHostKind(): Promise<HostKind> {
  const h = await headers();
  const host = (h.get("x-forwarded-host") || h.get("host") || "").toLowerCase().split(":")[0];
  if (host.startsWith("hrms.")) return "hrms";
  if (host.startsWith("services.")) return "services";
  if (host.startsWith("proud.") || host.startsWith("admin.")) return "admin";
  return "main";
}

// The HRMS subdomain address, from HRMS_SITE_URL (e.g. https://hrms.uptrixglobal.com)
export function hrmsSiteUrl(path = "") {
  const fallback = process.env.NODE_ENV === "production" ? "https://hrms.uptrixglobal.com" : "http://hrms.localhost:3000";
  const base = (process.env.HRMS_SITE_URL || fallback).replace(/\/+$/, "");
  return path ? `${base}${path.startsWith("/") ? "" : "/"}${path}` : base;
}
