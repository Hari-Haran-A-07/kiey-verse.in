import type { ServiceItem, LeaderProfile, IndustryItem, RecruitmentStep, StrategicStep, LearningStep, MetricItem, InsightItem, FAQItem } from '@/types';

export const COMPANY_INFO = {
  name: "KIEY VERSE",
  legalName: "KIEY VERSE HQ",
  tagline: "Manpower & Digital Growth Partner",
  headline: "Empowering Business. Enabling People. Creating Growth.",
  subheadline: "Connecting the right people with the right opportunities, while helping businesses scale online through strategic, result-oriented solutions.",
  mission: "Empower companies with the right talent and digital solutions to thrive.",
  drive: "Passion, expertise, and commitment to impactful results.",
  narrativeLeft: "People. Digital. Growth.",
  narrativeRight: "KIEY VERSE is a dynamic and fast-growing company offering Skilled Manpower Resourcing and Digital Marketing Services to businesses across India. Built on a strong foundation of passion, expertise, and commitment, we deliver transformative results.",
  narrativeStory: "Founded by two passionate women entrepreneurs from different states of India who united as former colleagues with a shared vision, KIEY VERSE bridges the gap between top-tier human capital and modern digital acceleration. Together, our leadership brings close to 10 years of combined multi-disciplinary expertise across Social Media Marketing, SEO, HR Management, and Corporate Law.",
  location: "Madurai, Tamil Nadu, South India & Pan-India Operations",
  expansionVision: "Our vision is to grow beyond the industries we currently serve and extend our services globally.",
  email: "kieyverse@gmail.com",
  socials: {
    linkedin: "https://www.linkedin.com/company/kiey-verse/",
    instagram: "https://www.instagram.com/kieyverse.hq/",
    linkedinHandle: "KIEY VERSE HQ",
    instagramHandle: "@kieyverse.hq"
  },
  yearFounded: "2024",
  copyrightYear: 2026,
};

export const COLOR_SYSTEM = {
  recruitment: {
    name: "Electric Purple",
    primary: "#A100FF",
    glow: "rgba(161, 0, 255, 0.25)",
    border: "rgba(161, 0, 255, 0.4)",
    bgSubtle: "rgba(161, 0, 255, 0.06)",
    gradient: "from-purple-500/20 via-purple-600/10 to-transparent",
  },
  digitalMarketing: {
    name: "Cyan",
    primary: "#06B6D4",
    glow: "rgba(6, 182, 212, 0.25)",
    border: "rgba(6, 182, 212, 0.4)",
    bgSubtle: "rgba(6, 182, 212, 0.06)",
    gradient: "from-cyan-500/20 via-cyan-600/10 to-transparent",
  },
  webDev: {
    name: "Electric Blue",
    primary: "#2563EB",
    glow: "rgba(37, 99, 235, 0.25)",
    border: "rgba(37, 99, 235, 0.4)",
    bgSubtle: "rgba(37, 99, 235, 0.06)",
    gradient: "from-blue-500/20 via-blue-600/10 to-transparent",
  },
  skillDev: {
    name: "Lime",
    primary: "#A3E635",
    glow: "rgba(163, 230, 53, 0.25)",
    border: "rgba(163, 230, 53, 0.4)",
    bgSubtle: "rgba(163, 230, 53, 0.06)",
    gradient: "from-lime-500/20 via-lime-600/10 to-transparent",
  },
  consulting: {
    name: "Orange",
    primary: "#FF6B35",
    glow: "rgba(255, 107, 53, 0.25)",
    border: "rgba(255, 107, 53, 0.4)",
    bgSubtle: "rgba(255, 107, 53, 0.06)",
    gradient: "from-orange-500/20 via-orange-600/10 to-transparent",
  },
  technology: {
    name: "Violet",
    primary: "#7C3AED",
    glow: "rgba(124, 58, 237, 0.25)",
    border: "rgba(124, 58, 237, 0.4)",
    bgSubtle: "rgba(124, 58, 237, 0.06)",
    gradient: "from-violet-500/20 via-violet-600/10 to-transparent",
  },
  leadership: {
    name: "Magenta",
    primary: "#EC4899",
    glow: "rgba(236, 72, 153, 0.25)",
    border: "rgba(236, 72, 153, 0.4)",
    bgSubtle: "rgba(236, 72, 153, 0.06)",
    gradient: "from-pink-500/20 via-pink-600/10 to-transparent",
  }
};

export const LEADERS: LeaderProfile[] = [
  {
    id: "vijayalakshmi",
    name: "Vijayalakshmi",
    role: "Cofounder & CEO",
    title: "Executive Leadership & Strategic Growth",
    quote: "Empowering businesses requires a seamless bridge between elite human talent and visionary digital execution.",
    bio: "As Cofounder and CEO of KIEY VERSE, Vijayalakshmi champions strategic client partnerships, executive recruitment architectures, and comprehensive brand transformation. With extensive cross-domain leadership experience in Digital Marketing, SEO, and Human Resource Sourcing, she directs the enterprise vision to deliver high-impact growth for partners across India and beyond.",
    experienceHighlight: "10+ Years Combined Domain Mastery in SEO, Growth Marketing & Talent Systems",
    image: "/vijay.png",
    specializations: [
      "Executive Talent Resourcing",
      "Digital Transformation Strategy",
      "SEO & Organic Growth Frameworks",
      "Enterprise Client Partnerships",
      "Strategic Business Vision"
    ],
    linkedin: "https://www.linkedin.com/company/kiey-verse/",
    accentColor: "#A100FF"
  },
  {
    id: "easwary",
    name: "Easwary",
    role: "Cofounder & COO",
    title: "Operations, People & Governance",
    quote: "Sustainable business scale is engineered on operational discipline, legal compliance, and human empathy.",
    bio: "As Cofounder and COO of KIEY VERSE, Easwary spearheads operational governance, legal compliance, workflow optimization, and talent placement operations. Her multidisciplinary background combining HR management, legal frameworks, and digital operations ensures every placement and campaign executes with precision, agility, and trust.",
    experienceHighlight: "Multi-State Operational Excellence, Corporate Compliance & Talent Logistics",
    image: "/easwar.png",
    specializations: [
      "Operational Architecture & Governance",
      "Talent Screening & Vetting Workflows",
      "HR Compliance & Legal Expertise",
      "Cross-Regional Team Logistics",
      "Execution Quality Control"
    ],
    linkedin: "https://www.linkedin.com/company/kiey-verse/",
    accentColor: "#EC4899"
  }
];

export const SERVICES: ServiceItem[] = [
  {
    id: "recruitment",
    number: "01",
    title: "Recruitment & Talent Resourcing",
    tagline: "Connecting Exceptional Human Potential With Enterprise Ambition",
    description: "End-to-end recruitment infrastructure delivering pre-screened, ready-to-work professionals across technical, executive, and non-technical domains.",
    colorName: "purple",
    color: "#A100FF",
    glowColor: "rgba(161, 0, 255, 0.25)",
    borderColor: "rgba(161, 0, 255, 0.4)",
    bgSubtle: "rgba(161, 0, 255, 0.06)",
    icon: "Users",
    capabilities: [
      "Fast Hiring for IT & Non-IT Roles",
      "Pre-screened & Ready-to-Work Candidates",
      "Cost-Effective Hiring Solutions",
      "Bulk Hiring & Scale Staffing Support",
      "Executive & Specialized Headhunting"
    ],
    deliverables: [
      "Vetted Candidate Profiles",
      "Skills Verification & Background Checks",
      "Structured Interview Scheduling",
      "Onboarding Support & Guarantee"
    ],
    businessValue: "Reduces recruitment turnaround time by up to 60% while matching verified domain specialists to your exact culture."
  },
  {
    id: "digital-marketing",
    number: "02",
    title: "Digital Marketing & Performance",
    tagline: "Data-Driven Omnichannel Engines For Measurable Market Domination",
    description: "High-ROI digital growth strategies engineered to capture high-intent leads, amplify brand authority, and maximize conversions.",
    colorName: "cyan",
    color: "#06B6D4",
    glowColor: "rgba(6, 182, 212, 0.25)",
    borderColor: "rgba(6, 182, 212, 0.4)",
    bgSubtle: "rgba(6, 182, 212, 0.06)",
    icon: "TrendingUp",
    capabilities: [
      "High-Intent Lead Generation Campaigns",
      "Social Media Marketing (SMM)",
      "Performance Ads (Meta, Google, LinkedIn)",
      "Technical & On-Page SEO Optimization",
      "Full-Funnel Content Marketing & Copywriting"
    ],
    deliverables: [
      "Qualified Lead Pipeline",
      "Custom Campaign Creative & Copy",
      "Real-Time Attribution Dashboard",
      "Organic Search Visibility Growth"
    ],
    businessValue: "Transforms marketing spend into predictable, pipeline-ready customer acquisitions with full attribution clarity."
  },
  {
    id: "skill-development",
    number: "03",
    title: "Skill Development & Upskilling",
    tagline: "Empowering Modern Workforce Capabilities For The Future Of Work",
    description: "Industry-aligned, placement-oriented learning programs designed to equip professionals and teams with high-demand contemporary skills.",
    colorName: "lime",
    color: "#A3E635",
    glowColor: "rgba(163, 230, 53, 0.25)",
    borderColor: "rgba(163, 230, 53, 0.4)",
    bgSubtle: "rgba(163, 230, 53, 0.06)",
    icon: "GraduationCap",
    capabilities: [
      "Industry-Ready Training Curricula",
      "Placement-Focused Bootcamps",
      "Practical Hands-On Learning Approach",
      "Corporate Team Upskilling Tracks",
      "Modern Digital & Tech Mastery"
    ],
    deliverables: [
      "Curated Hands-On Projects",
      "Real-World Scenario Assessments",
      "Placement Readiness Certifications",
      "Direct Interview Placements"
    ],
    businessValue: "Bridges the employability divide with practical rigor, turning learners into day-one productive assets."
  },
  {
    id: "business-consultation",
    number: "04",
    title: "Business Consultation & Advisory",
    tagline: "Strategic Roadmap Engineering For Sustainable Enterprise Scale",
    description: "Hands-on strategic advisory helping founders, startups, and growing enterprises solve operational bottlenecks, optimize hiring, and unlock revenue.",
    colorName: "orange",
    color: "#FF6B35",
    glowColor: "rgba(255, 107, 53, 0.25)",
    borderColor: "rgba(255, 107, 53, 0.4)",
    bgSubtle: "rgba(255, 107, 53, 0.06)",
    icon: "Compass",
    capabilities: [
      "Step-by-Step Business Growth Blueprints",
      "Holistic Hiring & Marketing Alignment",
      "Actionable Sales & Lead Optimization",
      "Startup Mentorship & Venture Scaling",
      "Process Optimization & Governance"
    ],
    deliverables: [
      "Strategic Growth Roadmap",
      "Funnel & Unit Economics Audit",
      "Execution Milestone Tracker",
      "Executive Advisory Reviews"
    ],
    businessValue: "Cuts through trial-and-error by providing proven playbooks for market entry, hiring logistics, and revenue scaling."
  },
  {
    id: "web-development",
    number: "05",
    title: "High-Performance Web Development",
    tagline: "Architecting Ultra-Fast, Immersive & Conversion-Driven Digital Flagships",
    description: "Modern, bespoke web platforms engineered with cutting-edge frontends, lightning-fast performance, responsive UX, and enterprise-grade security.",
    colorName: "blue",
    color: "#2563EB",
    glowColor: "rgba(37, 99, 235, 0.25)",
    borderColor: "rgba(37, 99, 235, 0.4)",
    bgSubtle: "rgba(37, 99, 235, 0.06)",
    icon: "Code2",
    capabilities: [
      "Bespoke Enterprise Web Architecture",
      "Conversion-Optimized Landing Platforms",
      "Modern Next.js & React Applications",
      "Mobile-First Responsive Engineering",
      "SEO, Core Web Vitals & Speed Tuning"
    ],
    deliverables: [
      "Production-Ready Web Applications",
      "Interactive UI/UX Design Systems",
      "CMS & API Integrations",
      "High Lighthouse Score Guarantees"
    ],
    businessValue: "Gives your brand a digital presence that commands authority, captivates visitors, and turns clicks into loyal enterprise clients."
  },
  {
    id: "brand-strategy",
    number: "06",
    title: "Brand Strategy & Creative Direction",
    tagline: "Forging Iconic Brand Identities That Command Market Authority",
    description: "Comprehensive brand positioning, messaging frameworks, and visual identity systems that separate your enterprise from competitors.",
    colorName: "violet",
    color: "#7C3AED",
    glowColor: "rgba(124, 58, 237, 0.25)",
    borderColor: "rgba(124, 58, 237, 0.4)",
    bgSubtle: "rgba(124, 58, 237, 0.06)",
    icon: "Sparkles",
    capabilities: [
      "Brand Positioning & Narrative Crafting",
      "Visual Identity & Design Guidelines",
      "High-Impact Copywriting & Tone of Voice",
      "Omnichannel Campaign Creative Direction",
      "Reputation & Market Moat Advisory"
    ],
    deliverables: [
      "Comprehensive Brand Styleguide",
      "Core Messaging Framework",
      "Multi-Channel Creative Collateral",
      "Pitch Deck & Presentation Assets"
    ],
    businessValue: "Instills immediate trust and elevates brand perception to justify premium enterprise pricing."
  }
];

export const RECRUITMENT_WORKFLOW: RecruitmentStep[] = [
  {
    step: "01",
    title: "Business Requirement Analysis",
    description: "Deep-dive intake into role criteria, technical stack, culture fit, and organizational milestones.",
    detail: "Custom job profiling & timeline calibration",
    color: "#A100FF",
    icon: "FileCheck"
  },
  {
    step: "02",
    title: "Precision Talent Search",
    description: "Multichannel sourcing across proprietary databases, enterprise networks, and proactive headhunting.",
    detail: "Access to active and passive high-caliber talent",
    color: "#7C3AED",
    icon: "Search"
  },
  {
    step: "03",
    title: "Rigorous Pre-Screening",
    description: "Multi-tier evaluation encompassing technical competency, communication skills, and credential verification.",
    detail: "Only top 5% candidates advance to client review",
    color: "#2563EB",
    icon: "ShieldCheck"
  },
  {
    step: "04",
    title: "Strategic Client Selection",
    description: "Streamlined interview scheduling, transparent candidate scorecards, and calibrated feedback loops.",
    detail: "Frictionless interview logistics & coordination",
    color: "#06B6D4",
    icon: "UserCheck"
  },
  {
    step: "05",
    title: "Seamless Placement & Offer",
    description: "Offer mediation, compensation alignment, notice period tracking, and compliance checks.",
    detail: "High offer-to-join ratio and zero dropout focus",
    color: "#A3E635",
    icon: "Award"
  },
  {
    step: "06",
    title: "Continuous Growth & Retention",
    description: "Post-joining check-ins and performance alignment to ensure long-term value creation.",
    detail: "30-60-90 day feedback monitoring",
    color: "#EC4899",
    icon: "TrendingUp"
  }
];

export const STRATEGIC_FRAMEWORK: StrategicStep[] = [
  {
    step: "Phase 1",
    title: "Discover & Audit",
    description: "Deep-dive diagnostic into current marketing funnels, hiring bottlenecks, market positioning, and tech stacks.",
    deliverable: "Holistic Health & Opportunity Matrix",
    icon: "Search"
  },
  {
    step: "Phase 2",
    title: "Strategize & Architect",
    description: "Formulating custom roadmaps, staffing targets, paid ad budgets, and organic growth pillars.",
    deliverable: "Actionable 90-Day Execution Blueprint",
    icon: "Compass"
  },
  {
    step: "Phase 3",
    title: "Execute & Deploy",
    description: "Rapid deployment of targeted campaigns, candidate pipelines, creative assets, and digital infrastructure.",
    deliverable: "Live Campaigns & Sourcing Operations",
    icon: "Rocket"
  },
  {
    step: "Phase 4",
    title: "Measure & Optimize",
    description: "Real-time analytics monitoring, conversion rate optimization, candidate quality tracking, and budget re-allocation.",
    deliverable: "Weekly Performance & Attribution Reports",
    icon: "Activity"
  },
  {
    step: "Phase 5",
    title: "Scale & Dominate",
    description: "Doubling down on winning channels, bulk staffing expansion, and sustained market footprint growth.",
    deliverable: "Long-Term Value Compounding Engine",
    icon: "Maximize2"
  }
];

export const LEARNING_PATHWAY: LearningStep[] = [
  {
    step: "01",
    title: "Foundational Immersion",
    description: "Deep-dive masterclasses covering modern tools, frameworks, and commercial standard workflows.",
    badge: "Learn",
    icon: "BookOpen"
  },
  {
    step: "02",
    title: "Applied Project Labs",
    description: "Tackling real client briefs, live ad budgets, and simulated enterprise production environments.",
    badge: "Practice",
    icon: "Terminal"
  },
  {
    step: "03",
    title: "Portfolio & Artifact Creation",
    description: "Constructing verified proof-of-work repositories, case studies, and live web deployments.",
    badge: "Build",
    icon: "Layers"
  },
  {
    step: "04",
    title: "Mentorship & Calibration",
    description: "1-on-1 code and campaign reviews by industry veterans with actionable feedback.",
    badge: "Grow",
    icon: "UserCheck"
  },
  {
    step: "05",
    title: "Placement Readiness & Launch",
    description: "Mock interviews, resume refinement, salary negotiation, and direct hiring partner referrals.",
    badge: "Get Ready",
    icon: "Award"
  }
];

export const INDUSTRIES: IndustryItem[] = [
  {
    id: "startups",
    name: "Startups & Ventures",
    tagline: "Agile Talent & Rapid Customer Acquisition",
    description: "Empowering seed to growth-stage founders with lean hiring pipelines, aggressive performance marketing, and scalable digital foundations.",
    icon: "Rocket",
    color: "#A100FF",
    metrics: "Rapid 48h Hiring Turnaround",
    capabilities: ["Founding Team Hiring", "Growth Hacking & CAC Optimization", "Brand Launch Execution", "Barter Collaboration Models"]
  },
  {
    id: "manufacturing",
    name: "Manufacturing & Industrial",
    tagline: "Workforce Staffing & B2B Inbound Engines",
    description: "Supplying technical personnel, floor supervisors, operational teams, and building high-trust B2B digital catalogs and inquiry funnels.",
    icon: "Factory",
    color: "#FF6B35",
    metrics: "Bulk Workforce Deployment",
    capabilities: ["Skilled & Semi-Skilled Sourcing", "B2B Lead Generation", "Corporate Compliance Audits", "Digital Catalog Architecture"]
  },
  {
    id: "automobile",
    name: "Automobile & Mobility",
    tagline: "Dealership Footfall & Technical Engineering",
    description: "Driving hyper-local test-drive campaigns, showroom sales talent sourcing, and certified automotive service staff placement.",
    icon: "Car",
    color: "#2563EB",
    metrics: "Hyper-Local Lead Acceleration",
    capabilities: ["Automotive Sales Hiring", "Location-Based Paid Ads", "Dealership Web Portals", "Customer Loyalty Systems"]
  },
  {
    id: "edtech",
    name: "EdTech & E-Learning",
    tagline: "Student Enrollment & Academic Talent",
    description: "Scaling student admissions through targeted digital funnels and sourcing domain experts, course creators, and academic advisors.",
    icon: "GraduationCap",
    color: "#A3E635",
    metrics: "Cost-Effective Student Acquisition",
    capabilities: ["Counselor & Instructor Sourcing", "Performance Funnel Optimization", "LMS Integration & UI/UX", "Social Proof Campaigns"]
  },
  {
    id: "retail",
    name: "Retail & E-Commerce",
    tagline: "Omnichannel Traffic & Store Staffing",
    description: "Powering retail frontlines with trained sales staff while maximizing ROAS through e-commerce marketing, SEO, and festive campaigns.",
    icon: "ShoppingBag",
    color: "#06B6D4",
    metrics: "High-ROAS Ad Management",
    capabilities: ["Retail Associate Staffing", "Meta & Google Shopping Ads", "E-Commerce Web Development", "Retention & SMS Marketing"]
  },
  {
    id: "realestate",
    name: "Real Estate & Infrastructure",
    tagline: "High-Ticket Buyer Inquiries & Site Sales Teams",
    description: "Generating verified site-visit inquiries for premium residential and commercial developments while staffing seasoned property consultants.",
    icon: "Building2",
    color: "#EC4899",
    metrics: "Verified High-Intent Inquiries",
    capabilities: ["Property Consultant Recruitment", "High-Ticket Lead Generation", "Project Landing Platforms", "Virtual Tour Production"]
  }
];

export const ENGAGEMENT_MODELS = [
  {
    id: "direct-paid",
    title: "Direct Paid Enterprise Services",
    badge: "Full-Scale Dedicated Solutions",
    tagline: "Tailored, priority delivery for companies demanding bespoke execution and dedicated resources.",
    color: "#A100FF",
    features: [
      "Manpower Supply & Executive Staffing",
      "Full-Stack Digital Marketing & Ads Management",
      "SEO / SEM Campaign Execution",
      "Bespoke Web Application Development",
      "Brand Strategy & Creative Production",
      "Dedicated Account Manager & Weekly Reviews"
    ],
    highlight: "Ideal for established businesses, scale-ups, and enterprises seeking guaranteed deliverables and full-spectrum support."
  },
  {
    id: "barter-model",
    title: "Mutual Growth Barter Model",
    badge: "Service Exchange Partnership",
    tagline: "Collaborative value exchange designed to propel early-stage startups and high-synergy ventures.",
    color: "#06B6D4",
    features: [
      "Strategic Service-for-Service Exchange",
      "Agile Manpower & Talent Support",
      "Targeted Growth & Marketing Collaboration",
      "Shared Ecosystem Resource Pool",
      "Joint Venture Value Compounding",
      "Flexible Milestone Governance"
    ],
    highlight: "Tailored for innovative startups and founders with complementary capabilities looking to grow without heavy cash burn."
  }
];

export const COMPANY_METRICS: MetricItem[] = [
  {
    value: "10+",
    suffix: "Years",
    label: "Combined Leadership Expertise",
    sublabel: "Social Media, SEO, HR & Legal",
    description: "Multidisciplinary executive track record delivering value across industries.",
    color: "#A100FF"
  },
  {
    value: "100%",
    suffix: "Tailored",
    label: "Execution Commitment",
    sublabel: "Custom-Engineered Solutions",
    description: "Zero cookie-cutter templates; every solution is tailored to your business DNA.",
    color: "#06B6D4"
  },
  {
    value: "6+",
    suffix: "Core Domains",
    label: "Integrated Capabilities",
    sublabel: "From Hiring to Digital Dominance",
    description: "Comprehensive ecosystem under one agile enterprise roof.",
    color: "#2563EB"
  },
  {
    value: "Pan-India",
    suffix: "Reach",
    label: "Cross-Regional Operations",
    sublabel: "Expanding to Global Corridors",
    description: "Serving partners across major economic hubs throughout India.",
    color: "#A3E635"
  }
];

export const TRUST_PARTNERS = [
  { name: "Enterprise Tech Partners", category: "Technology" },
  { name: "Fast-Growth D2C Brands", category: "E-Commerce" },
  { name: "Industrial Manufacturing Units", category: "Manufacturing" },
  { name: "Automotive Showrooms & Hubs", category: "Automobile" },
  { name: "Next-Gen EdTech Platforms", category: "EdTech" },
  { name: "Premier Real Estate Developers", category: "Real Estate" },
  { name: "High-Potential Startups", category: "Venture" },
  { name: "Confidential NDA Enterprise Clients", category: "Enterprise" },
];

export const THOUGHT_INSIGHTS: InsightItem[] = [
  {
    id: "insight-1",
    category: "Talent & Resourcing",
    readTime: "4 min read",
    title: "The Shift to Skill-First Hiring: How Startups Cut Time-to-Hire by 50%",
    summary: "Why forward-thinking enterprises in 2026 are abandoning rigid credentialism in favor of pre-vetted competency pipelines.",
    date: "2026 Strategy",
    color: "#A100FF",
    tags: ["Recruitment", "HR Tech", "Startups"],
    highlights: [
      "Pre-screened competency scorecards reduce unnecessary technical interview rounds by half.",
      "Structured role intake prevents scope drift between hiring managers and sourcing teams.",
      "30-60-90 day onboarding check-ins protect early retention and ramp-up velocity."
    ],
    content: [
      "Fast-growing startups and mid-market enterprises lose weeks of momentum when hiring workflows rely solely on keyword-filtered resumes and unstructured multi-round interviews. By shifting to skill-first evaluation criteria, teams measure actual execution readiness upfront.",
      "At KIEY VERSE, our six-stage recruitment workflow pairs deep role calibration with multi-tier pre-screening before a single candidate reaches your calendar. Hiring managers review calibrated profiles backed by practical assessments and verified credentials.",
      "Organizations adopting competency-led pipelines see sharper offer acceptance rates, lower early attrition, and faster time-to-productivity across both IT and non-IT teams."
    ]
  },
  {
    id: "insight-2",
    category: "Digital Growth",
    readTime: "5 min read",
    title: "High-Intent Lead Engines vs. Vanity Metrics: Maximizing Return on Ad Spend",
    summary: "A breakdown of multi-channel attribution frameworks that prioritize qualified pipeline revenue over vanity impressions.",
    date: "2026 Marketing",
    color: "#06B6D4",
    tags: ["Performance Ads", "SEO", "Lead Gen"],
    highlights: [
      "Pair intent-driven search SEO with conversion-focused landing pages to lower blended CAC.",
      "Qualify inbound leads automatically before sales handoff to preserve team bandwidth.",
      "Iterate ad creatives weekly against cost-per-qualified-meeting rather than raw click volume."
    ],
    content: [
      "Impressions and raw click-through rates rarely reflect actual commercial traction. Sustainable digital growth depends on connecting paid media, technical SEO, and conversion-rate optimization directly to qualified pipeline milestones.",
      "By combining high-intent search capture across Google with retargeting funnels on Meta and LinkedIn, businesses create compounding visibility across every stage of buyer evaluation.",
      "When attribution dashboards track qualified inquiries through to closed deals, marketing budgets shift decisively toward the channels and creatives that deliver measurable revenue."
    ]
  },
  {
    id: "insight-3",
    category: "Enterprise Scale",
    readTime: "3 min read",
    title: "Unifying Human Capital & Digital Infrastructure for Sustainable Compounding",
    summary: "Why the highest performing companies align their internal talent acquisition tightly with their external brand and web platforms.",
    date: "2026 Leadership",
    color: "#2563EB",
    tags: ["Consulting", "Operations", "Growth"],
    highlights: [
      "Strong employer branding lowers outbound recruiting friction and attracts top specialists.",
      "High-performing web flagships serve both enterprise buyers and prospective candidates.",
      "Operational governance and legal compliance create durable foundations for pan-India scale."
    ],
    content: [
      "Too many companies treat manpower resourcing and digital marketing as disconnected silos. In reality, your brand presence directly shapes candidate quality, just as internal execution talent determines customer retention.",
      "When leadership synchronizes hiring roadmaps with demand generation and web architecture, every marketing campaign is backed by the operational capacity to deliver.",
      "Whether engaging through dedicated enterprise retainers or strategic barter partnerships, aligning people, systems, and brand authority unlocks predictable multi-quarter growth."
    ]
  }
];

export const FAQS: FAQItem[] = [
  {
    id: "faq-recruitment-turnaround",
    category: "Recruitment",
    question: "How quickly can KIEY VERSE deliver pre-screened candidates for IT and Non-IT roles?",
    answer: "For urgent startup and enterprise requirements, our sourcing pipeline delivers initial pre-vetted candidate shortlists within 48 hours, with structured interview coordination and 30-60-90 day post-placement follow-ups."
  },
  {
    id: "faq-engagement-models",
    category: "Engagement",
    question: "What is the difference between Direct Paid Services and the Mutual Growth Barter Model?",
    answer: "Direct Paid Enterprise Services provide priority, full-scale dedicated staffing, marketing, and web development retainers. Our Mutual Growth Barter Model enables high-synergy startups to exchange complementary capabilities for manpower or marketing support while preserving runway."
  },
  {
    id: "faq-coverage",
    category: "Operations",
    question: "Do you serve businesses outside Madurai and Tamil Nadu?",
    answer: "Yes. While our headquarters is in Madurai, Tamil Nadu, KIEY VERSE operates Pan-India across major startup and industrial hubs and supports global remote and digital expansion engagements."
  },
  {
    id: "faq-digital-roi",
    category: "Digital Growth",
    question: "How do you measure ROI on digital marketing and performance ad campaigns?",
    answer: "We focus on qualified pipeline metrics rather than vanity impressions. Every Meta, Google, LinkedIn, and SEO engagement is tracked against lead quality, cost per acquisition (CAC), conversion velocity, and weekly attribution reporting."
  },
  {
    id: "faq-nda",
    category: "Compliance",
    question: "How do you ensure confidentiality and compliance for enterprise accounts?",
    answer: "Every recruitment mandate and marketing account operates under strict Non-Disclosure Agreements (NDAs), credential verification workflows, and legal compliance led by our executive leadership."
  },
  {
    id: "faq-skill-dev",
    category: "Skill Development",
    question: "Are KIEY VERSE skill development tracks suited for corporate teams as well as job seekers?",
    answer: "Yes. Our 5-step practical learning pathway serves both emerging professionals preparing for placement interviews and corporate teams upskilling in digital marketing, modern web tooling, and execution workflows."
  }
];

export const NAV_LINKS = [
  { label: "What We Do", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Recruitment", href: "#recruitment" },
  { label: "Digital Growth", href: "#digital" },
  { label: "Skills", href: "#skills" },
  { label: "Consulting", href: "#consulting" },
  { label: "Industries", href: "#industries" },
  { label: "Leadership", href: "#leadership" },
  { label: "Vision", href: "#vision" },
  { label: "Contact", href: "#contact" },
];
