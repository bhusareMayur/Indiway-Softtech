// ============================================================================
// Indiway Softtech — Centralized Site Data
// Every piece of dummy text, every metric, link, service, project, team member,
// testimonial, FAQ and image URL lives in THIS file. Update it here and the
// whole website updates automatically. No React component changes required.
// ============================================================================

export const APP_NAME = import.meta.env.VITE_APP_NAME || 'Indiway Softtech';
export const CONTACT_EMAIL = import.meta.env.VITE_CONTACT_EMAIL || 'contact@indiwaysofttech.com';
export const CONTACT_PHONE = import.meta.env.VITE_CONTACT_PHONE || '+91 98765 43210';
export const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || '919876543210';
export const FORM_ACCESS_KEY = import.meta.env.VITE_FORM_ACCESS_KEY || '';
export const GOOGLE_MAPS_EMBED_URL = import.meta.env.VITE_GOOGLE_MAPS_EMBED_URL || '';

export const whatsappLink = (message = "Hi Indiway Softtech! I'd like to discuss a project.") =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

// TODO: REPLACE WITH CLIENT DATA — Brand identity
export const brand = {
  name: APP_NAME,
  tagline: 'Engineering Software. Delivering Growth.',
  description:
    'Indiway Softtech is a full-service IT and software development company helping startups and enterprises design, build and scale world-class digital products — from custom web platforms and mobile apps to ERP systems and cloud infrastructure.',
};

// TODO: REPLACE WITH CLIENT DATA — Navigation links
export const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'Portfolio', path: '/work' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

// TODO: REPLACE WITH CLIENT DATA — Social links
export const socialLinks = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/indiway-softtech' },
  { label: 'Twitter', href: 'https://twitter.com/indiwaysofttech' },
  { label: 'Instagram', href: 'https://instagram.com/indiwaysofttech' },
  { label: 'GitHub', href: 'https://github.com/indiwaysofttech' },
];

// TODO: REPLACE WITH CLIENT DATA — Headline metrics strip
export const metrics = [
  { value: '150+', label: 'Projects Delivered' },
  { value: '8+', label: 'Years Experience' },
  { value: '98%', label: 'Client Retention' },
  { value: '40+', label: 'Global Clients' },
];

// TODO: REPLACE WITH CLIENT DATA — Image URLs (Unsplash dummies)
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

// TODO: REPLACE WITH CLIENT DATA — Core services (6)
export const services = [
  {
    slug: 'custom-web-application-development',
    icon: 'Globe',
    title: 'Custom Web Application Development',
    short: 'Scalable, secure and lightning-fast web applications built on modern frameworks — from customer portals to complex SaaS platforms.',
    overview:
      'We architect and build tailor-made web applications that fit your business processes exactly. Our teams work in agile sprints, ship in weekly increments and back every release with automated testing, so your platform grows as fast as your ambition.',
    deliverables: [
      'Discovery workshops & technical scoping',
      'Responsive web app development (React, Next.js, Node.js, Laravel)',
      'REST & GraphQL API design and integration',
      'Admin dashboards, analytics & reporting modules',
      'Automated testing, CI/CD pipelines & deployment',
      'Post-launch monitoring and 24/7 support',
    ],
    techStack: ['React', 'Next.js', 'Node.js', 'Python', 'PostgreSQL', 'AWS'],
    idealClient:
      'Startups and enterprises that have outgrown off-the-shelf tools and need a platform engineered around their exact workflows.',
  },
  {
    slug: 'mobile-app-development',
    icon: 'Smartphone',
    title: 'Mobile App Development (iOS & Android)',
    short: 'Native-quality iOS and Android apps — built once with React Native or Flutter, or fully native with Swift and Kotlin.',
    overview:
      'From concept to App Store and Play Store launch, we design and build mobile experiences users love. We obsess over performance, offline resilience and smooth animations, and we handle the entire release pipeline including store approvals.',
    deliverables: [
      'Product strategy, wireframes & interactive prototypes',
      'Cross-platform apps with React Native / Flutter',
      'Fully native Swift (iOS) and Kotlin (Android) builds',
      'Push notifications, payments & offline sync',
      'App Store & Google Play submission and optimization',
      'Crash analytics and version upgrade management',
    ],
    techStack: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase', 'GraphQL'],
    idealClient:
      'Product companies and consumer brands that need a polished mobile presence with fast release cycles and measurable engagement.',
  },
  {
    slug: 'enterprise-erp-crm-solutions',
    icon: 'Building2',
    title: 'Enterprise ERP & CRM Solutions',
    short: 'Unified ERP and CRM systems that connect sales, inventory, HR and finance — eliminating spreadsheets and siloed data.',
    overview:
      'We implement and customize ERP and CRM platforms that give leadership a single source of truth. Whether extending a platform like Odoo, Zoho or Dynamics, or building a bespoke system, we map your processes first and configure the software second.',
    deliverables: [
      'Business process mapping & system blueprinting',
      'ERP modules: inventory, procurement, HR, payroll, finance',
      'CRM setup: lead pipelines, automation & sales analytics',
      'Data migration from legacy systems and spreadsheets',
      'Role-based dashboards for management reporting',
      'On-site and remote user training with SOP documentation',
    ],
    techStack: ['Odoo', 'Zoho', 'Dynamics 365', 'MySQL', 'Redis', 'Power BI'],
    idealClient:
      'Manufacturers, distributors and service companies with growing teams that need standardized, auditable operations.',
  },
  {
    slug: 'e-commerce-platform-development',
    icon: 'ShoppingCart',
    title: 'E-Commerce Platform Development',
    short: 'High-conversion online stores and B2B ordering portals with secure payments, live inventory and 3PL integrations.',
    overview:
      'We build e-commerce experiences engineered for conversion and scale. From Shopify and WooCommerce storefronts to fully custom headless commerce, we optimize every step of the funnel — page speed, product discovery, checkout and retention.',
    deliverables: [
      'Storefront design focused on conversion rate optimization',
      'Shopify, WooCommerce or headless (MERN) builds',
      'Payment gateway, GST invoicing & tax integrations',
      'Inventory sync across warehouse, marketplace and store',
      'Shipping, 3PL and courier aggregation integrations',
      'Abandoned-cart automation, coupons and loyalty modules',
    ],
    techStack: ['Shopify', 'WooCommerce', 'React', 'Node.js', 'Stripe', 'Razorpay'],
    idealClient:
      'Retail and D2C brands scaling online sales, and B2B wholesalers digitizing repeat ordering.',
  },
  {
    slug: 'ui-ux-product-design',
    icon: 'PenTool',
    title: 'UI/UX Product Design',
    short: 'Research-driven interface design that turns complex flows into intuitive journeys — wireframes to pixel-perfect design systems.',
    overview:
      'Great software starts with understanding users. Our design team runs discovery interviews, maps journeys, prototypes in Figma and validates with real users before a single line of code is written — reducing rework and increasing adoption.',
    deliverables: [
      'User research, personas & journey mapping',
      'Information architecture and low/high-fidelity wireframes',
      'Interactive Figma prototypes for stakeholder sign-off',
      'Complete UI kit, design system & style guide',
      'Usability testing and iteration reports',
      'Developer handoff with tokens and specifications',
    ],
    techStack: ['Figma', 'Adobe XD', 'Framer', 'Maze', 'Zeplin', 'Storybook'],
    idealClient:
      'Founders and product owners who want to de-risk development investment by validating design before building.',
  },
  {
    slug: 'cloud-devops-digital-growth',
    icon: 'Cloud',
    title: 'Cloud DevOps & Digital Growth',
    short: 'Cloud migration, CI/CD automation, infrastructure as code, and technical SEO/ASO that keeps products fast and findable.',
    overview:
      'We keep your product online, fast and evolving. Our DevOps engineers containerize workloads, automate deployments and monitor everything, while our growth team improves search rankings, page speed and conversion analytics.',
    deliverables: [
      'Cloud architecture & migration (AWS, Azure, GCP)',
      'Docker/Kubernetes containerization & orchestration',
      'CI/CD pipelines with zero-downtime deployments',
      'Infrastructure as code with Terraform',
      'Monitoring, logging & alerting (24/7 uptime)',
      'Technical SEO, Core Web Vitals & analytics setup',
    ],
    techStack: ['AWS', 'Azure', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions'],
    idealClient:
      'Teams with live products that need reliability, faster release cycles and predictable cloud costs.',
  },
];

// TODO: REPLACE WITH CLIENT DATA — Portfolio projects & case studies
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

// TODO: REPLACE WITH CLIENT DATA — Delivery process steps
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

// TODO: REPLACE WITH CLIENT DATA — Client testimonials
export const testimonials = [
  {
    quote:
      'Indiway Softtech rebuilt our analytics platform in four months and it has been flawless since launch. Their sprint demos kept our stakeholders confident the entire way through.',
    name: 'Rohit Deshmukh',
    role: 'Co-Founder & CTO',
    company: 'Finlytics',
    avatar: images.portraits[0],
    rating: 5,
  },
  {
    quote:
      'The ERP rollout changed how we run every plant. What used to take weeks of reconciliation now takes minutes, and their team trained our staff patiently until adoption was complete.',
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

// TODO: REPLACE WITH CLIENT DATA — About page: story, mission, vision, differentiators
export const about = {
  story:
    'Founded in Pune in 2018, Indiway Softtech began as a three-person team with one conviction: great software should be measured by the business outcomes it creates, not the lines of code it contains. Today we are a 45-person company delivering web platforms, mobile apps, ERP systems and cloud solutions for clients across India, the Middle East, Europe and North America.',
  mission:
    'To engineer reliable, scalable software that turns our clients’ boldest ideas into measurable business growth — delivered on time, on budget and with complete transparency.',
  vision:
    'To be the most trusted technology partner for growing businesses worldwide, known for quality craftsmanship, honest communication and long-term relationships.',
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

// TODO: REPLACE WITH CLIENT DATA — Leadership & core team
export const team = [
  {
    name: 'Sagar Indi',
    role: 'Founder & CEO',
    bio: 'Two decades across product engineering and IT services; leads strategy and key client partnerships.',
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

// TODO: REPLACE WITH CLIENT DATA — Engagement models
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

// TODO: REPLACE WITH CLIENT DATA — FAQ (services page accordion)
export const faqs = [
  {
    question: 'How long does a typical project take?',
    answer:
      'A corporate website or MVP usually ships in 4–8 weeks. Full-scale web or mobile products typically run 3–6 months depending on complexity. After a free discovery call we give you a detailed, milestone-based timeline in writing — and we hit it.',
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
      'You do — 100%. Full source code, designs, documentation and infrastructure access are handed over at project completion, with our work-for-hire terms stated clearly in the contract. There is no vendor lock-in with Indiway Softtech.',
  },
  {
    question: 'Do you provide support after launch?',
    answer:
      'Yes. Every project includes a free warranty window for bug fixes, and most clients continue with an SLA-backed maintenance plan covering monitoring, security patches, backups and feature enhancements.',
  },
  {
    question: 'Can you take over an existing project from another vendor?',
    answer:
      'Absolutely. We start with a technical audit of your existing codebase and infrastructure, share a findings report with estimated costs, and then either improve the current system or propose a phased migration.',
  },
];

// TODO: REPLACE WITH CLIENT DATA — Contact details, form options & office info
export const contact = {
  email: CONTACT_EMAIL,
  phone: CONTACT_PHONE,
  address: {
    line1: 'Office 504, Amar Tech Park, Balewadi',
    line2: 'Pune, Maharashtra 411045, India',
  },
  hours: [
    { days: 'Monday – Friday', time: '9:30 AM – 6:30 PM IST' },
    { days: 'Saturday', time: '10:00 AM – 2:00 PM IST' },
    { days: 'Sunday', time: 'Closed' },
  ],
  serviceOptions: [
    'Custom Web Application Development',
    'Mobile App Development (iOS & Android)',
    'Enterprise ERP & CRM Solutions',
    'E-Commerce Platform Development',
    'UI/UX Product Design',
    'Cloud DevOps & Digital Growth',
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

// TODO: REPLACE WITH CLIENT DATA — Footer quick links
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
