// ============================================================================
// indiWAY (The Software Company) — Centralized Site Data
// Official visiting card details + portfolio/team/testimonial starter data.
// ============================================================================

export const APP_NAME = import.meta.env.VITE_APP_NAME || 'indiWAY (The Software Company)';
export const WEBSITE_URL = import.meta.env.VITE_WEBSITE_URL || 'https://www.indiwaysofttech.com';
export const WEBSITE_DISPLAY = 'www.indiwaysofttech.com';
export const CONTACT_PERSON = import.meta.env.VITE_CONTACT_PERSON || 'Mr. Abhijit Chintamani';
export const CONTACT_EMAIL = import.meta.env.VITE_CONTACT_EMAIL || 'info@indiwaysofttech.com';
export const CONTACT_PHONE = import.meta.env.VITE_CONTACT_PHONE || '+91 86 00 39 59 37';
export const SALES_PHONE = import.meta.env.VITE_SALES_PHONE || '+91 92 84 85 86 28';
export const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || '918600395937';
export const FORM_ACCESS_KEY = import.meta.env.VITE_FORM_ACCESS_KEY || '';
export const GOOGLE_MAPS_EMBED_URL = import.meta.env.VITE_GOOGLE_MAPS_EMBED_URL || '';

export const whatsappLink = (message = "Hi indiWAY! I'd like to discuss a software project.") =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

// Brand identity
export const brand = {
  name: APP_NAME,
  shortName: 'indiWAY',
  subtitle: 'The Software Company',
  website: WEBSITE_URL,
  websiteDisplay: WEBSITE_DISPLAY,
  tagline: 'Specialist in Customized Software. Delivering Growth.',
  description:
    'indiWAY (The Software Company) engineers reliable software development, website development, web & mobile applications, and customized software solutions tailored to your business workflows — headquartered in Ahilyanagar with branches in Pune & Ch. Sambhajinagar.',
};

// Navigation links
export const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'Portfolio', path: '/work' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

// Social links
export const socialLinks = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/indiway-softtech' },
  { label: 'Twitter', href: 'https://twitter.com/indiwaysofttech' },
  { label: 'Instagram', href: 'https://instagram.com/indiwaysofttech' },
  { label: 'GitHub', href: 'https://github.com/indiwaysofttech' },
];

// Headline metrics strip
export const metrics = [
  { value: '150+', label: 'Projects Delivered' },
  { value: '8+', label: 'Years Experience' },
  { value: '98%', label: 'Client Retention' },
  { value: '40+', label: 'Global Clients' },
];

// Image URLs (Unsplash dummies)
export const images = {
  hero: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80',
  aboutOffice: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
  portfolio: [
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1000&q=80',
  ],
  portraits: [
    'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=500&q=80',
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=500&q=80',
    'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=500&q=80',
    'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=500&q=80',
  ],
};

// Core services (5 — matching official visiting card)
export const services = [
  {
    slug: 'software-development',
    icon: 'Code2',
    title: 'Software Development',
    short: 'End-to-end desktop, cloud, and enterprise software engineered for speed, reliability, and long-term business scale.',
    overview:
      'We architect and build robust software products from requirement analysis to production deployment. Our engineering team works in transparent increments backed by automated testing and clean documentation so your software scales cleanly with your business.',
    deliverables: [
      'System architecture, database design & technical scoping',
      'Full-stack enterprise & desktop software engineering',
      'REST & GraphQL API development and third-party integrations',
      'Role-based access control, billing & reporting dashboards',
      'Automated QA testing, CI/CD pipelines & cloud deployment',
      'Post-launch monitoring, training & SLA-backed support',
    ],
    techStack: ['React', 'Node.js', '.NET', 'Python', 'PostgreSQL', 'AWS'],
    idealClient:
      'Growing companies and enterprises looking for dependable, maintainable software built by a dedicated engineering partner.',
  },
  {
    slug: 'website-development',
    icon: 'Globe',
    title: 'Website Development',
    short: 'Modern, responsive, SEO-ready corporate websites, landing pages, and e-commerce portals built to convert visitors into customers.',
    overview:
      'Your website is your digital storefront. We design and develop fast, mobile-first websites with clean UI, strong technical SEO, and effortless content management — helping brands stand out and generate qualified leads.',
    deliverables: [
      'Responsive mobile-first UI/UX design & prototyping',
      'High-speed corporate websites & product showcases',
      'CMS, blog, and dynamic catalog management',
      'Payment gateway, WhatsApp & CRM lead-capture integration',
      'Technical SEO, Core Web Vitals & analytics tracking',
      'SSL security, hosting setup & ongoing maintenance',
    ],
    techStack: ['React', 'Next.js', 'Tailwind CSS', 'WordPress', 'Shopify', 'Cloudflare'],
    idealClient:
      'Businesses, startups, and institutions seeking a credible, high-converting online presence that loads fast on every device.',
  },
  {
    slug: 'web-mobile-application',
    icon: 'Smartphone',
    title: 'Web / Mobile Application',
    short: 'Interactive SaaS web apps and cross-platform Android & iOS mobile applications crafted for seamless user experiences.',
    overview:
      'From SaaS portals to consumer and field-force mobile apps, we build unified web and mobile applications that users enjoy opening every day. We focus on snappy performance, offline resilience, and clean store deployments.',
    deliverables: [
      'Product strategy, user flows & interactive wireframes',
      'Modern single-page & progressive web applications (PWA)',
      'Cross-platform Android & iOS apps (React Native / Flutter)',
      'Real-time push notifications, GPS tracking & payments',
      'Google Play Store & Apple App Store publishing support',
      'Crash analytics, performance tuning & version upgrades',
    ],
    techStack: ['React Native', 'Flutter', 'React', 'TypeScript', 'Firebase', 'Node.js'],
    idealClient:
      'Product startups and service organizations needing smooth web dashboards paired with native-feel mobile apps.',
  },
  {
    slug: 'customized-software',
    icon: 'Settings2',
    title: 'Customized Software',
    short: 'Tailor-made ERP, CRM, billing, inventory, and workflow automation systems designed around your exact operational rules.',
    overview:
      'Off-the-shelf tools force you to change how you work. We build customized software that fits your exact processes — connecting sales, inventory, accounts, HR, and management reporting into one unified, spreadsheet-free system.',
    deliverables: [
      'On-site / remote business process study & blueprinting',
      'Custom ERP, CRM, inventory, GST billing & HR modules',
      'Legacy spreadsheet & software data migration',
      'Multi-branch synchronization & real-time MIS dashboards',
      'Staff training, SOP documentation & user onboarding',
      'Flexible module expansion as operations grow',
    ],
    techStack: ['Laravel', 'React', 'Node.js', 'MySQL', 'PostgreSQL', 'Power BI'],
    idealClient:
      'Manufacturers, distributors, healthcare clinics, institutes, and SMEs ready to eliminate manual registers and disconnected spreadsheets.',
  },
  {
    slug: 'specialist-in-customized-software',
    icon: 'Sparkles',
    title: 'Specialist in Customized Software',
    short: 'Domain-deep custom software consulting, legacy modernization, and bespoke automation for complex, high-stakes business workflows.',
    overview:
      'As a specialist in customized software, indiWAY tackles the unique operational challenges that standard packages simply cannot solve. Whether modernizing legacy desktop software, integrating barcode/IoT hardware, or building multi-branch enterprise platforms, we engineer software around your competitive edge.',
    deliverables: [
      'Deep-dive workflow audit & bespoke solution architecture',
      'Legacy software modernization & cloud migration',
      'Hardware, barcode, biometric & accounting (Tally) integrations',
      'Custom approval engines, compliance logs & audit trails',
      'Dedicated engineering squad & priority SLA support',
      '100% source code & IP ownership with zero vendor lock-in',
    ],
    techStack: ['TypeScript', 'Python', '.NET', 'Docker', 'PostgreSQL', 'Redis'],
    idealClient:
      'Organizations with specialized industry workflows that demand a custom-engineered, audit-ready platform built to last.',
  },
];

// Portfolio projects & case studies (dummy data preserved)
export const projects = [
  {
    slug: 'finlytics-saas-analytics-platform',
    title: 'Finlytics — SaaS Analytics Platform',
    category: 'Web Apps',
    categoryKey: 'web',
    cover: images.portfolio[0],
    summary: 'A real-time financial analytics platform for mid-market CFOs, processing 2M+ events daily.',
    outcome: '63% faster reporting',
    clientOverview:
      'Finlytics is a fintech startup serving mid-market finance teams that were drowning in manual spreadsheet reporting across multiple ERPs.',
    challenge:
      'Their prototype could not scale past a handful of users. Data pipelines crashed under load, dashboards took minutes to render, and enterprise prospects failed security reviews due to weak role-based access.',
    solution:
      'We rebuilt the platform on a modern event-driven architecture: a React front end with virtualized dashboards, a Node.js ingestion service on Kubernetes, and columnar storage for sub-second queries. We added SSO, granular roles and a full audit trail for enterprise compliance.',
    techStack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'ClickHouse', 'AWS', 'Kubernetes'],
    keyMetrics: [
      { value: '2M+', label: 'Events processed daily' },
      { value: '63%', label: 'Faster report generation' },
      { value: '40+', label: 'Enterprise clients onboarded' },
    ],
  },
  {
    slug: 'medicare-plus-patient-app',
    title: 'Medicare+ — Patient Care Mobile App',
    category: 'Mobile Apps',
    categoryKey: 'mobile',
    cover: images.portfolio[1],
    summary: 'Cross-platform telemedicine and medication-reminder app serving 50,000+ patients.',
    outcome: '4.8★ store rating',
    clientOverview:
      'Medicare+ is a healthcare provider network that wanted to cut no-show rates and give patients a simple way to manage prescriptions and consultations.',
    challenge:
      'They needed HIPAA-style privacy, offline-first behavior for users with poor connectivity, and one codebase shipping simultaneously to iOS and Android with a tight budget.',
    solution:
      'We delivered a React Native app with encrypted local storage, background sync and video consultations. Smart reminders and one-tap rescheduling reduced missed appointments dramatically in the first quarter.',
    techStack: ['React Native', 'TypeScript', 'Firebase', 'WebRTC', 'Node.js', 'Fastify'],
    keyMetrics: [
      { value: '50K+', label: 'Active patients' },
      { value: '41%', label: 'Fewer no-shows' },
      { value: '4.8', label: 'Average store rating' },
    ],
  },
  {
    slug: 'vantage-erp-manufacturing-suite',
    title: 'Vantage — Manufacturing ERP Suite',
    category: 'Enterprise ERP',
    categoryKey: 'erp',
    cover: images.portfolio[2],
    summary: 'A unified ERP covering procurement, production, inventory and finance across 4 plants.',
    outcome: 'Zero spreadsheet ops',
    clientOverview:
      'Vantage Industries is an auto-components manufacturer with four plants running on disconnected legacy tools, printed reports and manual reconciliation.',
    challenge:
      'Stock-outs and over-production were constant. Management had no real-time view of work-in-progress, and month-end closing took up to three weeks.',
    solution:
      'We implemented a custom ERP suite with plant-floor data capture, automated reorder levels, barcode inventory and a management command center. Finance closes now in two days with a full audit trail.',
    techStack: ['Laravel', 'Vue.js', 'MySQL', 'Redis', 'Power BI', 'Azure'],
    keyMetrics: [
      { value: '4', label: 'Plants unified' },
      { value: '2 days', label: 'Month-end close (was 21)' },
      { value: '28%', label: 'Lower inventory carrying cost' },
    ],
  },
  {
    slug: 'urban-basket-d2c-storefront',
    title: 'Urban Basket — D2C E-Commerce Store',
    category: 'E-Commerce',
    categoryKey: 'ecommerce',
    cover: images.portfolio[3],
    summary: 'A headless commerce storefront for a home-goods brand, with 3PL and marketplace sync.',
    outcome: '+92% conversion lift',
    clientOverview:
      'Urban Basket sells premium homeware direct-to-consumer and was losing sales to slow page loads and a clunky checkout.',
    challenge:
      'Their hosted theme capped customization, mobile checkout abandonment was above 80%, and inventory lived separately across their website and marketplaces.',
    solution:
      'We built a headless React storefront with edge-rendered pages, a one-page wallet-ready checkout, and a sync engine keeping Amazon, Flipkart and warehouse stock consistent in real time.',
    techStack: ['Next.js', 'Shopify Headless', 'Razorpay', 'Node.js', 'Vercel', 'Segment'],
    keyMetrics: [
      { value: '+92%', label: 'Mobile conversion lift' },
      { value: '0.9s', label: 'Average page load' },
      { value: '3', label: 'Sales channels synced' },
    ],
  },
  {
    slug: 'atlas-logistics-fleet-portal',
    title: 'Atlas — Logistics Fleet Portal',
    category: 'Web Apps',
    categoryKey: 'web',
    cover: images.portfolio[4],
    summary: 'A fleet-management web portal with live GPS tracking, trip costing and driver payouts.',
    outcome: '18% lower fleet cost',
    clientOverview:
      'Atlas Movers runs 300+ trucks across western India and managed trips, fuel and driver settlements on paper and phone calls.',
    challenge:
      'Manual trip entries caused billing leaks, fuel theft was invisible, and customers had no way to track their consignments.',
    solution:
      'We delivered a web portal with GPS-based trip tracking, automated mileage and fuel analytics, digital proof-of-delivery and a customer-facing tracking page — plus weekly driver payout automation.',
    techStack: ['React', 'Node.js', 'PostgreSQL', 'Google Maps API', 'Docker', 'GCP'],
    keyMetrics: [
      { value: '18%', label: 'Lower cost per km' },
      { value: '300+', label: 'Vehicles tracked live' },
      { value: '99.9%', label: 'Billing accuracy' },
    ],
  },
  {
    slug: 'skillbridge-lms-platform',
    title: 'SkillBridge — EdTech LMS Platform',
    category: 'Web Apps',
    categoryKey: 'web',
    cover: images.portfolio[5],
    summary: 'A learning management system with live classes, adaptive quizzes and certification for 200+ institutes.',
    outcome: '120K learners onboarded',
    clientOverview:
      'SkillBridge is an ed-tech company that licenses its platform to coaching institutes and independent educators across India.',
    challenge:
      'Their legacy PHP portal crashed during exam-season peaks, video hosting costs were ballooning, and institutes demanded white-labeled branding.',
    solution:
      'We re-architected the platform into a multi-tenant LMS with adaptive quiz engines, adaptive-bitrate video on a CDN, per-institute branding and usage-based billing — handling exam-week traffic spikes effortlessly.',
    techStack: ['Next.js', 'Node.js', 'MongoDB', 'Mux', 'RabbitMQ', 'AWS'],
    keyMetrics: [
      { value: '120K+', label: 'Learners onboarded' },
      { value: '200+', label: 'Institute tenants' },
      { value: '60%', label: 'Lower video costs' },
    ],
  },
];

export const projectCategories = [
  { label: 'All', key: 'all' },
  { label: 'Web Apps', key: 'web' },
  { label: 'Mobile Apps', key: 'mobile' },
  { label: 'Enterprise ERP', key: 'erp' },
  { label: 'E-Commerce', key: 'ecommerce' },
];

// Delivery process steps
export const processSteps = [
  {
    number: '01',
    title: 'Discovery & Strategy',
    description:
      'We dig into your business goals, users and constraints, then define scope, success metrics and a concrete roadmap.',
  },
  {
    number: '02',
    title: 'UI/UX & Architecture',
    description:
      'Designers prototype the experience while architects select the stack and design scalable, secure system blueprints.',
  },
  {
    number: '03',
    title: 'Agile Development',
    description:
      'Weekly sprint demos, automated testing and code reviews keep quality high and progress visible from day one.',
  },
  {
    number: '04',
    title: 'Launch & Support',
    description:
      'Zero-downtime deployment, monitoring and a structured handover — followed by ongoing SLA-backed support and iteration.',
  },
];

// Client testimonials (dummy data preserved)
export const testimonials = [
  {
    quote:
      'indiWAY rebuilt our analytics platform in four months and it has been flawless since launch. Their sprint demos kept our stakeholders confident the entire way through.',
    name: 'Rohit Deshmukh',
    role: 'Co-Founder & CTO',
    company: 'Finlytics',
    avatar: images.portraits[0],
    rating: 5,
  },
  {
    quote:
      'The customized ERP rollout changed how we run every plant. What used to take weeks of reconciliation now takes minutes, and their team trained our staff patiently until adoption was complete.',
    name: 'Ananya Kulkarni',
    role: 'Managing Director',
    company: 'Vantage Industries',
    avatar: images.portraits[1],
    rating: 5,
  },
  {
    quote:
      'From design to store launch, the team owned the mobile app end to end. Communication was transparent, timelines were honored, and our patients genuinely love the app.',
    name: 'Dr. Sameer Rane',
    role: 'Director of Operations',
    company: 'Medicare+',
    avatar: images.portraits[2],
    rating: 5,
  },
];

// About page: story, mission, vision, differentiators
export const about = {
  story:
    'Headquartered in Ahilyanagar with branches in Pune and Ch. Sambhajinagar, indiWAY (The Software Company) was founded with one conviction: great software should be measured by the business outcomes it creates, not the lines of code it contains. Today we specialize in customized software, web and mobile applications, and full-cycle software and website development for growing businesses across India and beyond.',
  mission:
    'To engineer reliable, customized software that turns our clients’ boldest ideas into measurable business growth — delivered on time, on budget and with complete transparency.',
  vision:
    'To be the most trusted technology partner and specialist in customized software for growing businesses, known for quality craftsmanship, honest communication and long-term relationships.',
  differentiators: [
    {
      icon: 'Target',
      title: 'Outcome-Driven Engineering',
      description:
        'Every project starts with a measurable business goal — faster reporting, higher conversion, lower cost — and we report against it.',
    },
    {
      icon: 'Users',
      title: 'Senior, Stable Teams',
      description:
        'Your product is built by experienced engineers with low attrition — the people who start your project are the people who finish it.',
    },
    {
      icon: 'MessageSquare',
      title: 'Radical Transparency',
      description:
        'Weekly demos, shared boards and honest pricing. You always know exactly where your project stands and what it costs.',
    },
    {
      icon: 'ShieldCheck',
      title: 'Quality You Can Audit',
      description:
        'Automated tests, security reviews and documented code mean you own a product you can verify — and extend — for years.',
    },
  ],
};

// Leadership & core team (dummy portraits preserved)
export const team = [
  {
    name: 'Abhijit Chintamani',
    role: 'Founder & Lead Consultant',
    bio: 'Leads client partnerships, customized software architecture, and strategic delivery across Ahilyanagar, Pune & Ch. Sambhajinagar.',
    avatar: images.portraits[0],
    linkedin: 'https://www.linkedin.com/',
  },
  {
    name: 'Priya Nair',
    role: 'Chief Technology Officer',
    bio: 'Architect of 100+ production systems; owns engineering standards, security and technical hiring.',
    avatar: images.portraits[1],
    linkedin: 'https://www.linkedin.com/',
  },
  {
    name: 'Vikram Shah',
    role: 'Head of Delivery',
    bio: 'Certified agile coach keeping every sprint on schedule, on budget and fully visible to clients.',
    avatar: images.portraits[2],
    linkedin: 'https://www.linkedin.com/',
  },
  {
    name: 'Meghana Joshi',
    role: 'Design Director',
    bio: 'Leads research and product design; turns complex workflows into interfaces people actually enjoy.',
    avatar: images.portraits[3],
    linkedin: 'https://www.linkedin.com/',
  },
];

// Engagement models
export const engagementModels = [
  {
    icon: 'FileCheck',
    title: 'Fixed-Scope Project',
    description:
      'A clearly defined scope, timeline and price agreed up front. Ideal for MVPs, websites and well-specified builds where requirements are stable.',
    bestFor: ['MVPs & prototypes', 'Corporate websites', 'Well-defined builds'],
  },
  {
    icon: 'Users',
    title: 'Dedicated Development Team',
    description:
      'A full-time cross-functional team that works exclusively on your product and scales up or down monthly. Ideal for evolving products.',
    bestFor: ['SaaS platforms', 'Long-term roadmaps', 'Product teams needing depth'],
  },
  {
    icon: 'Wrench',
    title: 'Maintenance & AMC',
    description:
      'SLA-backed support, security patches, monitoring and continuous improvements for software we build — or take over — after launch.',
    bestFor: ['Live products', 'Uptime commitments', 'Ongoing enhancement'],
  },
];

// FAQ (services page accordion)
export const faqs = [
  {
    question: 'How long does a typical project take?',
    answer:
      'A corporate website or MVP usually ships in 4–8 weeks. Customized software and full-scale web or mobile products typically run 2–6 months depending on complexity. After a free discovery call we give you a detailed, milestone-based timeline in writing — and we hit it.',
  },
  {
    question: 'How is pricing structured?',
    answer:
      'Fixed-scope projects are quoted as a single price after scoping. Dedicated teams are billed monthly per team size. Maintenance agreements use simple annual contracts with agreed response times. Every quote lists exactly what is included — no hidden line items.',
  },
  {
    question: 'How many revisions do we get during design?',
    answer:
      'Our design phase includes structured revision rounds at wireframe and UI stages — typically two to three per milestone. Because we validate prototypes with you before development begins, late-stage rework is rare and included rounds have always been sufficient.',
  },
  {
    question: 'Who owns the source code and IP?',
    answer:
      'You do — 100%. Full source code, designs, documentation and infrastructure access are handed over at project completion, with our work-for-hire terms stated clearly in the contract. There is no vendor lock-in with indiWAY.',
  },
  {
    question: 'Do you provide support after launch?',
    answer:
      'Yes. Every project includes a free warranty window for bug fixes, and most clients continue with an SLA-backed maintenance plan covering monitoring, security patches, backups and feature enhancements.',
  },
  {
    question: 'Can you customize or modernize our existing software?',
    answer:
      'Absolutely. As a specialist in customized software, we start with a technical audit of your existing codebase and workflows, share a findings report with estimated costs, and then either enhance the current system or build a phased upgrade.',
  },
];

// Official Visiting Card Contact details, form options & office info
export const contact = {
  contactPerson: CONTACT_PERSON,
  email: CONTACT_EMAIL,
  phone: CONTACT_PHONE,
  salesPhone: SALES_PHONE,
  website: WEBSITE_URL,
  websiteDisplay: WEBSITE_DISPLAY,
  address: {
    label: 'Head Office',
    line1: 'A/75, Near Noble Hospital Parking, Premdan Chowk',
    line2: 'Savedi, Ahilyanagar - 414003',
  },
  branches: ['Pune', 'Ch. Sambhajinagar'],
  branchesDisplay: 'Pune | Ch. Sambhajinagar',
  hours: [
    { days: 'Monday – Saturday', time: '9:30 AM – 6:30 PM IST' },
    { days: 'Sunday', time: 'Closed' },
  ],
  serviceOptions: [
    'Software Development',
    'Website Development',
    'Web / Mobile Application',
    'Customized Software',
    'Specialist in Customized Software',
    'Not sure yet — need a consultation',
  ],
  budgetOptions: [
    'Under ₹1 Lakh / $1.5K',
    '₹1 – 5 Lakh / $1.5K – 6K',
    '₹5 – 15 Lakh / $6K – 18K',
    '₹15 – 40 Lakh / $18K – 48K',
    '₹40 Lakh+ / $48K+',
  ],
};

// Footer quick links
export const footerLinks = {
  quickLinks: [
    { label: 'Home', path: '/' },
    { label: 'Services', path: '/services' },
    { label: 'Portfolio', path: '/work' },
    { label: 'About Us', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ],
  services: services.map((s) => ({ label: s.title, path: '/services' })),
  legal: [
    { label: 'Privacy Policy', path: '/privacy-policy' },
    { label: 'Terms of Service', path: '/terms' },
  ],
};
