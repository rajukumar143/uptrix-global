// Copy for the Uptrix HRMS product landing page (/hrms).
// Facts come from the live product at https://hrms.tarunkyadari.in: its marketing text, its six feature names,
// its five roles and seven departments, and its sign-in options. Role responsibilities are a plain-language
// summary and should be checked against the product before launch.
// PLACEHOLDERS to replace before launch: PHONE_*, EMAIL, and the proof figures in PROOF.

export const APP_URL = "https://hrms.tarunkyadari.in/login";

export const EMAIL = "uptrixdigital@gmail.com"; // placeholder

export const SEO = {
  title: "Uptrix HRMS | Employee, Attendance, Leave & Payroll Software",
  description:
    "Uptrix HRMS is multi-tenant HR software for employees, attendance, leave, payroll and reports, with role-based access for every team.",
  keywords: [
    "HRMS software India",
    "attendance and payroll software India",
    "employee management system India",
    "multi-tenant HRMS",
    "role based HR software",
  ],
};

export const HERO = {
  eyebrow: "Uptrix HRMS  ·  Multi-tenant SaaS",
  h1: "Simplify HR management for a smarter workplace",
  subheadline:
    "Manage employees, attendance, leave, payroll and reports in one platform. Role-based access gives each person the right view, from super admin to employee.",
  primaryCta: "Try the live demo",
  secondaryCta: "Book a demo",
  note: "Sign in with a demo account to explore every role. No setup needed.",
};

// Figures the product itself shows. Change them if the demo data changes.
export const PROOF = [
  { value: "11", label: "Demo accounts to explore" },
  { value: "5", label: "Roles, from super admin to employee" },
  { value: "7", label: "Departments in the demo" },
  { value: "6", label: "Core modules in one platform" },
];

export type Feature = { icon: string; name: string; text: string };


export type Role = { name: string; scope: string; points: string[]; badge: string };

// Roles as they appear in the product's demo list, with a plain-language summary of each.
export const ROLES: Role[] = [
  {
    name: "Super Admin",
    badge: "Platform",
    scope: "Owns the whole platform and every company on it.",
    points: ["Sees all departments and companies", "Controls platform-wide settings", "Manages access for admins"],
  },
  {
    name: "Admin",
    badge: "Company",
    scope: "Runs one company's setup and day-to-day administration.",
    points: ["Manages company settings and departments", "Oversees employee records", "Reviews company-wide reports"],
  },
  {
    name: "HR",
    badge: "People",
    scope: "Looks after employee records, leave and HR processes.",
    points: ["Maintains employee profiles", "Handles leave and attendance follow-up", "Prepares payroll inputs"],
  },
  {
    name: "Manager",
    badge: "Team lead",
    scope: "Leads a team and approves its work.",
    points: ["Approves team leave requests", "Views team attendance", "Follows up on team tickets and tasks"],
  },
  {
    name: "Employee",
    badge: "Self-service",
    scope: "Manages their own work and records.",
    points: ["Checks attendance and leave balance", "Applies for leave", "Views their own details and reports"],
  },
];






export const DEMO_FORM = {
  heading: "Book a demo for your company",
  intro: "We will walk through the roles and modules your team needs and set up a trial workspace for you.",
  companySizes: ["1 to 50 employees", "51 to 200 employees", "201 to 500 employees", "501 to 2,000 employees", "More than 2,000"],
  suites: ["All modules", "Employee management", "Attendance and leave", "Payroll and billing", "Reports and access control"],
  submit: "Book a Demo",
  sending: "Sending...",
  success: "Thanks. We will confirm your demo time shortly.",
  privacy: "We use your details only to arrange your demo. We do not share them with third parties.",
};

// Public address of the HRMS subdomain. The main site's "Uptrix HRMS" link points here.
export const HRMS_SUBDOMAIN_URL = process.env.HRMS_SITE_URL || "https://hrms.uptrixglobal.com";
