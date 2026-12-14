import type { Metadata } from "next";
import Header from "@/components/site/Header";
import LogoMarquee from "@/components/site/LogoMarquee";
import StoriesSection from "@/components/site/StoriesSection";
import CaseStudiesSection from "@/components/site/CaseStudiesSection";
import Home2CustomTools from "@/components/home/Home2CustomTools";
import Faq from "@/components/home/Faq";
import HeroCarousel from "@/components/home/HeroCarousel";
import { getPageContent, getContent } from "@/lib/content-store";
import { homeDefaults } from "@/content/home";
import { HRMS_SUBDOMAIN_URL } from "@/content/hrms";

export const metadata: Metadata = {
  title: "Uptrix Global | Enterprise Business Software, CRM & HRMS",
  description: "Next-generation enterprise CRM, HRMS, and bespoke internal tools engineered for scaling businesses.",
  alternates: { canonical: "/" },
};

const homeHeroSlides = [
  {
    eyebrow: "HRMS for Growing Indian Businesses",
    headingStart: "Run Your People with ",
    headingHighlight: "One HRMS",
    headingEnd: "",
    body: "Employees, attendance, leave, payroll and reports in one multi-tenant platform, with role-based access for every team.",
    primaryButtonLabel: "Explore HRMS",
    primaryButtonLink: HRMS_SUBDOMAIN_URL,
    secondaryButtonLabel: "Book a Demo",
    secondaryButtonLink: "#consultation-form",
    photoDescription: "HR team using the Uptrix HRMS",
    image: "/images/hero/hero-team.jpg",
  },
  {
    eyebrow: "Attendance, Leave & Payroll",
    headingStart: "Every Employee Record, ",
    headingHighlight: "Connected",
    headingEnd: " in One Place",
    body: "Track attendance, approve leave and run payroll from a single screen. Every change updates the employee record instantly.",
    primaryButtonLabel: "Explore HRMS",
    primaryButtonLink: HRMS_SUBDOMAIN_URL,
    secondaryButtonLabel: "Book a Demo",
    secondaryButtonLink: "#consultation-form",
    photoDescription: "HRMS attendance and payroll dashboard",
    image: "/images/hero/hero-crm.jpg",
  },
  {
    eyebrow: "Employee Self-Service",
    headingStart: "Let Your Team Handle ",
    headingHighlight: "HR Tasks",
    headingEnd: " Themselves",
    body: "Employees apply for leave, check payslips and update their details, while managers approve requests from their own dashboard.",
    primaryButtonLabel: "Explore HRMS",
    primaryButtonLink: HRMS_SUBDOMAIN_URL,
    secondaryButtonLabel: "Talk to an Expert",
    secondaryButtonLink: "#consultation-form",
    photoDescription: "Employee self-service on mobile",
    image: "/images/hero/hero-hrms.jpg",
  },
];

const homeHeroStats = [
  { value: "5 roles", label: "Role-based access" },
  { value: "7 departments", label: "Built for every team" },
  { value: "1 record", label: "Per employee, everywhere" },
];

function telHref(tel: string) {
  return `tel:${tel.replace(/[^0-9+]/g, "")}`;
}

export default function Home() {
  const siteContent = getContent();
  const rawHome = getPageContent("home");
  const c = { ...homeDefaults, ...rawHome };
  const year = new Date().getFullYear();

  return (
    <div className="overflow-x-clip bg-white text-slate-900">
      <Header content={getPageContent("header")} overlay />
      
      <main>
        {/* Home Page Hero Section */}
        {c.heroSlides && c.heroStats && (
          <HeroCarousel slides={homeHeroSlides} stats={homeHeroStats} />
        )}

        {/* Client Trust Marquee */}
        {c.trustBar && (
          <LogoMarquee 
            heading={c.trustBar.heading} 
            names={c.trustBar.clientNames} 
            clients={c.trustBar.clientLogos} 
          />
        )}

        {/* Custom Engineering • Bespoke Solutions */}
        {c.customToolsSection && (
          <Home2CustomTools content={c.customToolsSection} />
        )}

        {/* Case Studies Section */}
        {c.stories && (
          <CaseStudiesSection
            productFilter={c.stories.productFilter || ""}
            theme="light"
            hideEyebrow
            heading="Results You Can Measure"
            intro="How growing companies use Uptrix to capture leads, close deals, and scale."
          />
        )}

        {/* Stories Section */}
        {c.stories && (
          <StoriesSection 
            section={c.stories} 
            caseStudies={siteContent?.caseStudies} 
            videoTestimonials={siteContent?.videoTestimonials} 
            reviews={siteContent?.reviews} 
          />
        )}

        {/* FAQ Section */}
        {c.faq && (
          <section aria-labelledby="faq-heading" className="bg-white py-16 sm:py-24">
            <div className="mx-auto max-w-[1200px] px-6">
              <div className="flex flex-wrap gap-x-16 gap-y-10">
                <div className="flex flex-[1_1_320px] flex-col gap-4 self-start">
                  <span className="font-bold text-xs uppercase tracking-wider text-[#1f5fd6]">
                    {c.faq.eyebrow || "FAQ"}
                  </span>
                  <h2 id="faq-heading" className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                    {c.faq.heading}
                  </h2>
                  <p className="max-w-[380px] text-sm text-slate-600 leading-relaxed">
                    {c.faq.body}
                  </p>
                  <div className="mt-4 flex max-w-[380px] flex-col gap-3 rounded-2xl border border-blue-100 bg-blue-50/50 p-6">
                    <strong className="text-base font-bold text-slate-900">{c.faq.helpBoxTitle}</strong>
                    <span className="text-xs text-slate-600 leading-relaxed">{c.faq.helpBoxText}</span>
                    <a
                      href={c.faq.helpBoxButtonLink || "#contact"}
                      className="inline-flex h-10 items-center justify-center self-start rounded-xl bg-[#1f5fd6] px-5 text-xs font-semibold text-white transition hover:bg-[#184cb0] hover:shadow-md"
                    >
                      {c.faq.helpBoxButtonLabel || "Contact Sales"}
                    </a>
                  </div>
                </div>

                <div className="min-w-0 flex-[1.5_1_460px]">
                  <Faq questions={c.faq.questions} />
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Footer (Light Mode) */}
      {c.footer && (
        <footer className="border-t border-slate-200 bg-slate-50/80 pt-16 pb-8 text-slate-800">
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-12 px-6 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <span className="font-display text-xl font-black tracking-tight text-slate-900">Uptrix</span>
              <p className="mt-3 text-xs leading-relaxed text-slate-500">{c.footer.tagline}</p>
            </div>

            <nav className="flex flex-col gap-2.5 text-xs">
              <h3 className="font-bold uppercase tracking-wider text-slate-900">{c.footer.productsHeading}</h3>
              {(c.footer.productLinks || []).map((l: any, i: number) => (
                <a key={i} href={l.link} className="text-slate-600 hover:text-[#1f5fd6] transition">
                  {l.label}
                </a>
              ))}
            </nav>

            <nav className="flex flex-col gap-2.5 text-xs">
              <h3 className="font-bold uppercase tracking-wider text-slate-900">{c.footer.companyHeading}</h3>
              {(c.footer.companyLinks || []).map((l: any, i: number) => (
                <a key={i} href={l.link} className="text-slate-600 hover:text-[#1f5fd6] transition">
                  {l.label}
                </a>
              ))}
            </nav>

            <address className="flex flex-col gap-2.5 text-xs not-italic text-slate-600">
              <h3 className="font-bold uppercase tracking-wider text-slate-900">{c.footer.contactHeading}</h3>
              {c.footer.email && <a href={`mailto:${c.footer.email}`} className="hover:text-[#1f5fd6]">{c.footer.email}</a>}
              {c.footer.phone && <a href={telHref(c.footer.phone)} className="hover:text-[#1f5fd6]">{c.footer.phone}</a>}
              {c.footer.address && <p>{c.footer.address}</p>}
            </address>
          </div>

          <div className="mx-auto mt-12 flex max-w-[1200px] flex-col items-center justify-between gap-4 border-t border-slate-200 px-6 pt-6 text-xs text-slate-500 sm:flex-row">
            <span>&copy; {year} {c.footer.copyrightText}</span>
            <div className="flex gap-4">
              {(c.footer.legalLinks || []).map((l: any, i: number) => (
                <a key={i} href={l.link} className="hover:text-[#1f5fd6] transition">
                  {l.label}
                </a>
              ))}
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}
