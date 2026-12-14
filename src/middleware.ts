import { NextResponse, type NextRequest } from "next/server";

const ADMIN_PATHS = ["/admin", "/api/admin", "/admin/api"];
const ASSET_PATH = /^\/(?:logo[^/]*|uptrix-logo\.png|icon\.png|favicon\.ico|apple-icon(?:\d*)?(?:\.png)?|manifest\.webmanifest|robots\.txt|sitemap\.xml)$/;

function isPathOrChild(path: string, root: string) {
  return path === root || path.startsWith(`${root}/`);
}

export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;

  // Immediately terminate WordPress cron, PHP probes, and scanner bots in 0ms with Connection: close
  if (
    path.endsWith(".php") ||
    path.startsWith("/wp-") ||
    path.startsWith("/xmlrpc") ||
    path.startsWith("/phpmyadmin") ||
    path.includes(".env") ||
    path.includes("/.")
  ) {
    return new NextResponse("Not Found", {
      status: 404,
      headers: {
        "Connection": "close",
        "Content-Type": "text/plain",
        "Cache-Control": "public, max-age=86400",
      },
    });
  }

  // Let Next.js internals, static bundles, images, and public assets pass immediately
  if (
    isPathOrChild(path, "/_next") ||
    isPathOrChild(path, "/media") ||
    ASSET_PATH.test(path) ||
    path === "/favicon.ico"
  ) {
    return NextResponse.next();
  }

  // Detect Host / Subdomain (supports local port forwarding and reverse proxies)
  const rawHost = request.headers.get("x-forwarded-host") || request.headers.get("host") || request.nextUrl.host || "";
  const hostname = rawHost.toLowerCase().split(":")[0];

  // 1. OLD ADMIN SUBDOMAIN: admin.localhost or admin.uptrixglobal.com -> Redirect to proud.
  if (hostname === "admin.localhost" || hostname === "admin.uptrixglobal.com" || hostname.startsWith("admin.")) {
    const newHost = rawHost.replace(/^admin\./i, "proud.");
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.host = newHost;
    return NextResponse.redirect(redirectUrl, 301);
  }

  // 2. PROUD ADMIN SUBDOMAIN: proud.localhost or proud.uptrixglobal.com
  const isProudAdmin =
    hostname === "proud.localhost" ||
    hostname === "proud.uptrixglobal.com" ||
    hostname.startsWith("proud.");

  if (isProudAdmin) {
    // If visiting root or /login on the proud admin subdomain, go directly to admin
    if (path === "/") {
      return NextResponse.redirect(new URL("/admin", request.url), 307);
    }
    if (path === "/login") {
      return NextResponse.redirect(new URL("/admin/login", request.url), 307);
    }

    // Only allow admin endpoints and health check on the proud admin subdomain
    const isAdminAllowed =
      isPathOrChild(path, "/admin") ||
      isPathOrChild(path, "/api/admin") ||
      isPathOrChild(path, "/admin/api") ||
      path === "/api/health";

    if (!isAdminAllowed) {
      return NextResponse.redirect(new URL("/admin", request.url), 307);
    }

    return NextResponse.next();
  }

  // HRMS SUBDOMAIN: hrms.uptrixglobal.com (or hrms.localhost:3000).
  // "/" shows the HRMS home page; the three suite pages are its submenu. Everything else goes back to the home page.
  const isHrms = hostname === "hrms.localhost" || hostname === "hrms.uptrixglobal.com" || hostname.startsWith("hrms.");
  const HRMS_PAGES = ["/hr-suite", "/it-suite", "/finance-suite"];

  if (isHrms) {
    if (path === "/") {
      return NextResponse.rewrite(new URL("/hrms-site/home", request.url));
    }
    if (path === "/hr-suite" || path === "/hr-suite/") {
      return NextResponse.rewrite(new URL("/hrms-site/hr", request.url));
    }
    // Static pages are served under clean URLs; the .html names are only used internally.
    if (path === "/hr-suite.html") {
      return NextResponse.redirect(new URL("/hr-suite", request.url), 308);
    }
    if (path === "/it-suite" || path === "/it-suite/") {
      return NextResponse.rewrite(new URL("/hrms-site/it", request.url));
    }
    if (path === "/it-suite.html") {
      return NextResponse.redirect(new URL("/it-suite", request.url), 308);
    }
    if (path.startsWith("/images/") || path.startsWith("/fonts/")) {
      return NextResponse.next();
    }
    if (HRMS_PAGES.some((root) => isPathOrChild(path, root))) {
      return NextResponse.next();
    }
    return NextResponse.redirect(new URL("/", request.url), 307);
  }

  // The HRMS home page and suite pages live on the HRMS subdomain only.
  if (isPathOrChild(path, "/hrms-home")) {
    return new NextResponse("Not Found", { status: 404 });
  }
  if (HRMS_PAGES.some((root) => isPathOrChild(path, root))) {
    const isLocal = hostname === "localhost" || hostname === "127.0.0.1";
    const hrmsOrigin = process.env.HRMS_SITE_URL || (isLocal ? "http://hrms.localhost:3000" : "https://hrms.uptrixglobal.com");
    return NextResponse.redirect(new URL(`${path}${request.nextUrl.search}`, hrmsOrigin), 307);
  }

  // CRM SUBDOMAIN: crm.uptrixglobal.com (or crm.localhost:3000), like HRMS.
  // "/" is the CRM home page; "/pricing", "/about" and "/contact" are its pages. Other paths go to the main website.
  const search = request.nextUrl.search;
  const isLocalHost = hostname === "localhost" || hostname === "127.0.0.1" || hostname.endsWith(".localhost");
  const isCrm = hostname === "crm.localhost" || hostname === "crm.uptrixglobal.com" || hostname.startsWith("crm.");
  const CRM_PAGE_SERVED_AS = new Map([
    ["/", "/crm"],
    ["/pricing", "/crm/pricing"],
    ["/about", "/crm/about"],
    ["/contact", "/crm/contact"],
  ]);
  // Old /crm addresses move to the CRM subdomain (on the main site) or to the clean path (on the CRM subdomain).
  const CRM_CLEAN_PATH = new Map([
    ["/crm", "/"],
    ["/crm/pricing", "/pricing"],
    ["/crm/about", "/about"],
    ["/crm/contact", "/contact"],
    ["/crm/college", "/college"],
    ["/crm/real-estate", "/real-estate"],
  ]);

  // SERVICES SUBDOMAIN: services.uptrixglobal.com (or services.localhost:3000). "/" is the services page, kept out of search results.
  const isServices = hostname === "services.localhost" || hostname === "services.uptrixglobal.com" || hostname.startsWith("services.");
  if (isServices) {
    if (path === "/") {
      const response = NextResponse.rewrite(new URL("/services", request.url));
      response.headers.set("X-Robots-Tag", "noindex, nofollow");
      return response;
    }
    if (path === "/services") return NextResponse.redirect(new URL(`/${search}`, request.url), 308);
    if (isPathOrChild(path, "/api") || path.startsWith("/images/") || path.startsWith("/fonts/")) {
      return NextResponse.next();
    }
    const mainOrigin = process.env.SITE_URL || (isLocalHost ? "http://localhost:3000" : "https://uptrixglobal.com");
    return NextResponse.redirect(new URL(`${path}${search}`, mainOrigin), 307);
  }

  // The College and Real Estate CRM pages open on the CRM subdomain only, and are kept out of search results.
  const CRM_NOINDEX_PAGES = ["/college", "/real-estate"];
  if (isCrm && CRM_NOINDEX_PAGES.some((root) => isPathOrChild(path, root))) {
    const response = NextResponse.next();
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
    return response;
  }

  // Hidden pages on the main website: a real 404 status (not a 200 page), with noindex, so search engines drop them.
  const HIDDEN_PAGES = ["/services", "/college", "/real-estate", "/crm/college", "/crm/real-estate"];
  if (!isCrm && HIDDEN_PAGES.some((root) => isPathOrChild(path, root))) {
    return new NextResponse("Not Found", { status: 404, headers: { "X-Robots-Tag": "noindex, nofollow" } });
  }

  if (isCrm) {
    const served = CRM_PAGE_SERVED_AS.get(path);
    if (served) return NextResponse.rewrite(new URL(served, request.url));
    const clean = CRM_CLEAN_PATH.get(path);
    if (clean) return NextResponse.redirect(new URL(`${clean}${search}`, request.url), 308);
    if (isPathOrChild(path, "/api") || path.startsWith("/images/") || path.startsWith("/fonts/")) {
      return NextResponse.next();
    }
    const mainOrigin = process.env.SITE_URL || (isLocalHost ? "http://localhost:3000" : "https://uptrixglobal.com");
    return NextResponse.redirect(new URL(`${path}${search}`, mainOrigin), 307);
  }

  // The old /crm addresses on the main website move to the CRM subdomain. The hidden college and real-estate CRM pages stay 404.
  const crmClean = CRM_CLEAN_PATH.get(path);
  if (crmClean) {
    const crmOrigin = process.env.CRM_SITE_URL || (isLocalHost ? "http://crm.localhost:3000" : "https://crm.uptrixglobal.com");
    return NextResponse.redirect(new URL(`${crmClean}${search}`, crmOrigin), 308);
  }

  // 3. PUBLIC WEBSITE (uptrixglobal.com / localhost:3000):
  // Admin dashboard is strictly hosted on proud.uptrixglobal.com (or proud.localhost:3000).
  // If someone accesses /admin or /admin/* on the public site, redirect them to the proud subdomain!
  if (isPathOrChild(path, "/admin")) {
    const isLocal = hostname === "localhost" || hostname === "127.0.0.1";
    const proudOrigin = isLocal
      ? (process.env.ADMIN_SITE_URL || "http://proud.localhost:3000")
      : "https://proud.uptrixglobal.com";
    return NextResponse.redirect(new URL(`${path}${request.nextUrl.search}`, proudOrigin), 307);
  }

  // Block admin APIs on public domain
  if (isPathOrChild(path, "/api/admin") || isPathOrChild(path, "/admin/api")) {
    return new NextResponse("Not Found", { status: 404 });
  }

  // APP_MODE overrides (used when running separate public & admin production instances)
  const mode = process.env.APP_MODE;
  if (mode === "all" || process.env.NODE_ENV === "development") {
    return NextResponse.next();
  }

  // PUBLIC APP MODE (uptrixglobal.com)
  if (mode === "public") {
    if (isPathOrChild(path, "/admin")) {
      return NextResponse.redirect(new URL("/", request.url), 307);
    }
    if (
      ADMIN_PATHS.some((root) => isPathOrChild(path, root)) ||
      (isPathOrChild(path, "/api") && path !== "/api/health" && path !== "/api/revalidate")
    ) {
      return new NextResponse("Not Found", { status: 404 });
    }
    return NextResponse.next();
  }

  // ADMIN APP MODE (proud.uptrixglobal.com)
  if (mode === "admin") {
    if (path === "/") {
      return NextResponse.redirect(new URL("/admin/login", request.url), 307);
    }

    const isAdminAllowed =
      isPathOrChild(path, "/admin") ||
      isPathOrChild(path, "/api/admin") ||
      isPathOrChild(path, "/admin/api") ||
      path === "/api/health";

    if (!isAdminAllowed) {
      return new NextResponse("Not Found", { status: 404 });
    }

    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for static files
     */
    "/((?!_next/static|_next/image).*)",
  ],
};
