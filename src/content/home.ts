// Default text for the home page (/). Everything here can be edited in the admin dashboard.
export const homeDefaults = {
  seo: {
    pageTitle: "Uptrix - HRMS & CRM for Growing Indian Businesses",
    metaDescription:
      "Uptrix offers HRMS and CRM software built for growing Indian businesses. Manage your people and your customers in one place.",
  },
  heroSlides: [
    {
      eyebrow: "HRMS + CRM for Indian businesses",
      headingStart: "Smarter Tools to Run and ",
      headingHighlight: "Grow",
      headingEnd: " Your Business",
      body: "Manage your people and your customers in one place. Powerful HRMS and CRM software built for growing Indian businesses.",
      primaryButtonLabel: "Explore Our Tools",
      primaryButtonLink: "#hrms",
      secondaryButtonLabel: "Book a Free Demo",
      secondaryButtonLink: "#contact",
      photoDescription: "Indian business owner / small team in a modern Indian office",
    },
    {
      eyebrow: "Uptrix HRMS",
      headingStart: "All Your HR, One ",
      headingHighlight: "Smart",
      headingEnd: " Platform",
      body: "From payroll to performance, manage your entire workforce effortlessly. Save time, cut errors, and keep your team happy.",
      primaryButtonLabel: "Discover HRMS",
      primaryButtonLink: "#hrms",
      secondaryButtonLabel: "",
      secondaryButtonLink: "",
      photoDescription: "Indian HR manager at a desk reviewing an HR dashboard",
    },
    {
      eyebrow: "Uptrix CRM",
      headingStart: "Turn Leads Into ",
      headingHighlight: "Loyal Customers",
      headingEnd: "",
      body: "Track every deal, automate follow-ups, and close faster, all from one simple CRM built for growing teams.",
      primaryButtonLabel: "Discover CRM",
      primaryButtonLink: "/#consultation-form",
      secondaryButtonLabel: "",
      secondaryButtonLink: "",
      photoDescription: "Indian sales professional on a call with a sales pipeline on screen",
    },
  ],
  heroStats: [
    { value: "500+", label: "Businesses" },
    { value: "50,000+", label: "Employees Managed" },
    { value: "4.8/5", label: "Customer Rating" },
  ],
  trustBar: {
    heading: "Trusted by Businesses Across India",
    clientNames: ["White Scholars", "AlignGrad", "BrightPath", "Kaveri Foods", "Sarthi", "Indus Fintech", "Tarang", "Meridian", "Orbit", "Saffron Labs"],
    clientLogos: [
      { name: "White Scholars", logoUrl: "/images/clients/white-scholars.webp" },
      { name: "AlignGrad", logoUrl: "/images/clients/aligngrad.png" },
      { name: "Wordmark logo", logoUrl: "/images/clients/wordmark.svg" },
      { name: "Growth Intelli Labs", logoUrl: "/images/clients/growth-intelli-labs.webp" },
      { name: "Leapfront", logoUrl: "/images/clients/leapfront.png" },
      { name: "Navigate Path Academy", logoUrl: "/images/clients/navigate-path-academy.png" },
    ],
  },
  hrmsSection: {
    tag: "HRMS",
    heading: "Simplify Your Entire HR in One Place",
    body: "From hiring to payroll, manage your whole workforce effortlessly, so you can focus on growing your business, not paperwork.",
    buttonLabel: "Explore HRMS",
    buttonLink: "#tour",
    screenshotLabel: "HRMS dashboard screenshot",
    features: [
      { title: "Payroll Made Easy", body: "Automated salary, tax, and payslips in a few clicks." },
      { title: "Attendance & Leave", body: "Track time, shifts, and leave requests seamlessly." },
      { title: "Employee Self-Service", body: "Let your team manage their own details and requests." },
      { title: "Performance & Reports", body: "Reviews, goals, and workforce insights at a glance." },
    ],
  },
  crmSection: {
    tag: "CRM",
    heading: "Close More Deals, Effortlessly",
    body: "Capture every lead, nurture every relationship, and give your sales team one clear view of the pipeline.",
    buttonLabel: "Explore CRM",
    buttonLink: "/#consultation-form",
    screenshotLabel: "CRM pipeline screenshot",
    features: [
      { title: "Lead & Contact Management", body: "Every customer and prospect in one place." },
      { title: "Visual Sales Pipeline", body: "Drag-and-drop deals through every stage." },
      { title: "Automated Follow-ups", body: "Never miss a call, email, or reminder again." },
      { title: "Reports & Analytics", body: "Real-time sales forecasts and team performance." },
    ],
  },
  numbers: {
    eyebrow: "Impact",
    heading: "Uptrix by the Numbers",
    body: "Growing businesses across India rely on Uptrix to run their HR and sales every day.",
    items: [
      { value: "500+", label: "Businesses using Uptrix" },
      { value: "50,000+", label: "Employees managed" },
      { value: "4.8/5", label: "Average customer rating" },
      { value: "60%", label: "Faster payroll processing" },
      { value: "3x", label: "Quicker lead follow-ups" },
      { value: "99.9%", label: "Platform uptime" },
    ],
  },
  productTour: {
    eyebrow: "Product tour",
    heading: "See Uptrix in Action",
    body: "Explore what each product does for your team.",
    tabs: [
      {
        tabLabel: "Uptrix HRMS",
        buttonLabel: "Explore HRMS",
        buttonLink: "#hrms",
        screenshotLabel: "HRMS product screenshot",
        points: [
          "Payroll with PF, ESI, PT and TDS calculations",
          "Attendance, shifts, and leave policies",
          "Employee self-service portal",
          "Performance reviews and goal tracking",
          "Workforce reports and analytics",
        ],
      },
      {
        tabLabel: "Uptrix CRM",
        buttonLabel: "Explore CRM",
        buttonLink: "/#consultation-form",
        screenshotLabel: "CRM product screenshot",
        points: [
          "Lead capture from web forms and campaigns",
          "Drag-and-drop deal pipeline",
          "Automated reminders and follow-ups",
          "Full activity history for every customer",
          "Sales forecasts and team dashboards",
        ],
      },
    ],
  },
  customToolsSection: {
    eyebrow: "Custom Engineering",
    tag: "Bespoke Solutions",
    heading: "We Develop Custom Tools for Your Business Growth",
    subheading: "Tailor-made software, automations, and portals engineered around your unique workflows.",
    body: "When off-the-shelf software can't solve your exact challenges, Uptrix engineers dedicated custom tools, intelligent automations, and enterprise-grade internal systems built specifically to eliminate manual bottlenecks and scale your business.",
    buttonLabel: "Request Custom Tool Consultation",
    buttonLink: "#contact",
    secondaryButtonLabel: "Talk to an Architect",
    secondaryButtonLink: "#contact",
    tools: [
      {
        tag: "Workflow Automation",
        title: "Custom Approval & Process Engines",
        body: "Automate complex, multi-tiered business operations, purchase order approvals, document generation, and alert triggers across departments.",
      },
      {
        tag: "Business Intelligence",
        title: "Bespoke Executive Portals & Dashboards",
        body: "Consolidated operational cockpits, multi-branch performance scorecards, vendor portals, and customized KPI visualizers for real-time clarity.",
      },
      {
        tag: "Ecosystem Sync",
        title: "Tally, ERP & Legacy API Integrations",
        body: "Bi-directional real-time data sync connecting your CRM, HRMS, Tally, accounting software, and existing legacy databases with zero data duplication.",
      },
      {
        tag: "AI & Smart Bots",
        title: "AI-Powered Assistants & WhatsApp Bots",
        body: "Deploy intelligent WhatsApp bots for customer engagement, automated invoice/receipt OCR parsing, and predictive lead prioritisation.",
      },
      {
        tag: "Field Operations",
        title: "Field Force & Mobile Micro-Apps",
        body: "Fast, mobile-optimized tools for on-ground sales teams, site supervisors, inspection visits, and field service logging with GPS geofencing.",
      },
      {
        tag: "Industry Niche",
        title: "Specialized Industry Operating Modules",
        body: "Custom modules engineered for manufacturing job-work management, logistics tracking, real estate broker networks, and educational institutions.",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Discovery & Workflow Audit",
        body: "We map your current business processes, identify friction points, and blueprint the exact technical solution.",
      },
      {
        step: "02",
        title: "Clickable UI Prototype",
        body: "You review and test clickable UI/UX mockups before a single line of backend production code is written.",
      },
      {
        step: "03",
        title: "Agile Development & Testing",
        body: "We build scalable, secure code with continuous feedback, bi-weekly demos, and strict quality checks.",
      },
      {
        step: "04",
        title: "Launch & 24/7 SLA Support",
        body: "Smooth migration, hands-on team onboarding, and dedicated maintenance ensure your tools grow alongside your business.",
      },
    ],
    stats: [
      { value: "4-6 Wks", label: "Average Delivery Time" },
      { value: "100%", label: "Tailored to Your Workflow" },
      { value: "3x", label: "Operational Speed Gain" },
      { value: "99.9%", label: "Uptime & Secure Hosting" },
    ],
  },
  whyUptrix: {
    eyebrow: "Why Uptrix",
    heading: "Why Growing Businesses Choose Uptrix",
    body: "One platform for your people and your customers, built for the way Indian businesses work.",
    buttonLabel: "Book a Free Demo",
    buttonLink: "#contact",
    reasons: [
      { title: "Built for India", body: "Designed around Indian business workflows and compliance." },
      { title: "All-in-One Platform", body: "HR and sales tools that work seamlessly together." },
      { title: "Easy to Use", body: "Clean interface your team can learn in minutes, not weeks." },
      { title: "Secure & Reliable", body: "Enterprise-grade security with 99.9% uptime." },
    ],
  },
  industries: {
    eyebrow: "Industries",
    heading: "Industries We Serve",
    body: "Uptrix adapts to the way your industry works.",
    items: [
      { title: "IT & Software", body: "Manage fast-growing tech teams and client pipelines." },
      { title: "Manufacturing", body: "Handle shift workers, attendance, and dealer networks." },
      { title: "Healthcare", body: "Schedule staff across shifts and manage partner relationships." },
      { title: "Education", body: "Manage faculty payroll and admission enquiries." },
      { title: "Professional Services", body: "Track teams, client accounts, and new business." },
    ],
  },
  howItWorks: {
    eyebrow: "How it works",
    heading: "Get Started in 6 Simple Steps",
    body: "From your first demo to full rollout, our team is with you at every stage.",
    steps: [
      { title: "Sign Up", body: "Book a free demo and get your account ready." },
      { title: "Set Up", body: "Import your data and customise to your workflow." },
      { title: "Onboard Your Team", body: "Invite employees, assign roles, and set permissions in minutes." },
      { title: "Go Live", body: "Run payroll, track attendance, and manage leads from day one." },
      { title: "Get Ongoing Support", body: "Our team helps you via phone, email, and chat whenever you need it." },
      { title: "Grow", body: "Manage your team and customers with confidence." },
    ],
  },
  testimonials: {
    eyebrow: "Testimonials",
    heading: "What Our Customers Say",
    items: [
      { quote: "Uptrix cut our payroll processing time in half.", name: "Priya Sharma", role: "HR Head", company: "Nexora Technologies", city: "Hyderabad" },
      { quote: "Our sales team finally has one clear view of every deal.", name: "Rahul Mehta", role: "Sales Director", company: "Vistara Solutions", city: "Bengaluru" },
      { quote: "Setup was quick and support has been outstanding.", name: "Anjali Reddy", role: "Founder", company: "BrightPath Consulting", city: "Pune" },
      { quote: "Attendance, leave and payslips now run without a single spreadsheet.", name: "Karthik Iyer", role: "Operations Manager", company: "Kaveri Foods", city: "Chennai" },
      { quote: "Follow-up reminders alone have helped us recover deals we used to lose.", name: "Neha Gupta", role: "Business Head", company: "Sarthi Logistics", city: "Gurugram" },
      { quote: "Having HR and CRM on one platform keeps our whole team aligned.", name: "Arjun Nair", role: "CEO", company: "Indus Fintech", city: "Mumbai" },
    ],
  },
  stories: {
    eyebrow: "Customer stories",
    heading: "Growing businesses run on Uptrix",
    intro: "Watch customers explain the difference and read how teams use Uptrix HRMS and CRM.",
    // Shows case studies and videos whose product contains this word. Leave empty to show all.
    productFilter: "",
  },
  faq: {
    eyebrow: "FAQ",
    heading: "Frequently Asked Questions",
    body: "Can't find what you're looking for? Our team is happy to help.",
    helpBoxTitle: "Still have questions?",
    helpBoxText: "Talk to our team about your HR and sales needs.",
    helpBoxButtonLabel: "Contact Sales",
    helpBoxButtonLink: "#contact",
    questions: [
      { question: "Can I use HRMS and CRM together?", answer: "Yes. Both tools integrate seamlessly, so your HR and sales data work together." },
      { question: "Is my data secure?", answer: "Yes. Uptrix uses enterprise-grade encryption and secure cloud hosting." },
      { question: "How long does setup take?", answer: "Most businesses are up and running within a few days." },
      { question: "Do you offer a free demo?", answer: "Yes. Book a free demo and our team will walk you through both tools." },
      { question: "Is Uptrix suitable for small businesses?", answer: "Yes. Uptrix scales from small teams to large organisations." },
      { question: "Do you provide customer support?", answer: "Yes. Our support team is available to help via phone, email, and chat." },
    ],
  },
  finalCta: {
    heading: "Ready to Transform the Way You Work?",
    body: "Join hundreds of Indian businesses managing their people and customers smarter with Uptrix.",
    primaryButtonLabel: "Book a Free Demo",
    primaryButtonLink: "#contact",
    secondaryButtonLabel: "Contact Sales",
    secondaryButtonLink: "#contact",
  },
  footer: {
    tagline: "HRMS and CRM software built for growing Indian businesses.",
    socialLinks: [
      { name: "LinkedIn", link: "#" },
      { name: "X", link: "#" },
      { name: "Instagram", link: "#" },
      { name: "YouTube", link: "#" },
    ],
    productsHeading: "Products",
    productLinks: [
      { label: "HRMS", link: "#hrms" },
      { label: "Custom Business Tools", link: "/#custom-tools" },
    ],
    companyHeading: "Company",
    companyLinks: [
      { label: "About", link: "#about" },
      { label: "Case studies", link: "/case-studies" },
      { label: "Video testimonials", link: "/video-testimonials" },
      { label: "Blog", link: "/blog" },
      { label: "Contact", link: "#contact" },
    ],
    contactHeading: "Contact",
    email: "uptrixdigital@gmail.com",
    phone: "+91 9985199299",
    address: "Kukatpally, Hyderabad, Telangana 500085",
    copyrightText: "Uptrix. All rights reserved.",
    legalLinks: [
      { label: "Privacy Policy", link: "#" },
      { label: "Terms", link: "#" },
    ],
  },
};

export type HomeContent = typeof homeDefaults;
