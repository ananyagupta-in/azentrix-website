export interface NavItem {
  label: string;
  href: string;
}

export interface BrandTheme {
  number: string;
  title: string;
  caption: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: string;
  summary: string;
  highlights: string[];
  image?: string;
  imageAlt?: string;
  mockup?: "ai" | "cybersecurity";
  isExpandedDirection?: boolean;
}

export interface PortfolioPreview {
  id: string;
  category: string;
  label: string;
  title: string;
  summary: string;
  image?: string;
  imageAlt?: string;
  mockup?: "consent" | "ai" | "cybersecurity";
  highlights: string[];
}

export interface ExpertiseDomain {
  number: string;
  title: string;
  caption: string;
  image?: string;
  imageAlt?: string;
  focus: string[];
}

export interface WhyItem {
  index: string;
  title: string;
  statement: string;
}

export interface InsightItem {
  id: string;
  category: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  keyPoints: string[];
}

export const NAV_ITEMS: NavItem[] = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Technology", href: "/technology" },
  { label: "Insights", href: "/insights" },
];

export const BRAND_THEMES: BrandTheme[] = [
  {
    number: "01",
    title: "Digital Architecture",
    caption: "We don't just build platforms; we design digital ecosystems.",
  },
  {
    number: "02",
    title: "The Soul of Identity",
    caption: "Distinctive software experiences aligned with real organizational purpose.",
  },
  {
    number: "03",
    title: "Intelligence Visualized",
    caption: "Complexity distilled into clarity.",
  },
];

/**
 * Six verified core service areas from azentrix.app, plus
 * Privacy Technology & DPDP Compliance Support (explicitly confirmed direction).
 */
export const SERVICES: ServiceItem[] = [
  {
    id: "ai-machine-learning",
    number: "01",
    title: "AI & Machine Learning",
    category: "Core Capability",
    summary:
      "Predictive models and intelligent systems designed to modernize workflows and support operational decisions.",
    highlights: ["Predictive modelling", "Intelligent systems", "Workflow integration"],
    mockup: "ai",
  },
  {
    id: "custom-software",
    number: "02",
    title: "Custom Software Development",
    category: "Core Capability",
    summary:
      "Scalable web and enterprise applications tailored to specific business workflows and long-term growth.",
    highlights: ["Web applications", "Enterprise platforms", "Tailored system architecture"],
    image: "/images/services/software-development.jpg",
    imageAlt: "Minimalist engineering desk showing laptop wireframe sketches and navy notebook",
  },
  {
    id: "ai-automation",
    number: "03",
    title: "AI-Powered Automation",
    category: "Core Capability",
    summary:
      "Automated processes that reduce repetitive manual work and connect routine operational steps cleanly.",
    highlights: ["Workflow automation", "Process streamlining", "Connected operations"],
    image: "/images/services/ai-automation.jpg",
    imageAlt: "Precision aluminum and navy curved tracks guiding white spheres in alignment",
  },
  {
    id: "ai-analytics",
    number: "04",
    title: "AI-Powered Analytics",
    category: "Core Capability",
    summary:
      "Transforming raw organizational data into clear, structured visibility for informed decision-making.",
    highlights: ["Structured reporting", "Actionable visibility", "Complexity distilled into clarity"],
    image: "/images/services/ai-analytics.jpg",
    imageAlt: "Ascending matte white and slate-blue architectural columns on a grid",
  },
  {
    id: "cloud-solutions",
    number: "05",
    title: "Cloud Solutions",
    category: "Core Capability",
    summary:
      "Scalable cloud foundations and infrastructure optimization built for dependable enterprise operations.",
    highlights: ["Cloud foundations", "Infrastructure scaling", "Operational stability"],
    image: "/images/services/cloud-infrastructure.jpg",
    imageAlt: "Bright minimalist white and deep navy data infrastructure hall",
  },
  {
    id: "cybersecurity",
    number: "06",
    title: "Cybersecurity Services",
    category: "Core Capability",
    summary:
      "Proactive defense and AI-driven threat detection approaches focused on safeguarding digital assets.",
    highlights: ["Threat detection", "Asset protection", "Security-aware design"],
    mockup: "cybersecurity",
  },
  {
    id: "privacy-dpdp",
    number: "07",
    title: "Privacy Technology & DPDP Support",
    category: "Expanded Direction",
    summary:
      "High-level technology direction supporting privacy-focused workflows, transparency, and DPDP readiness.",
    highlights: [
      "Privacy-focused engineering support",
      "Consent & transparency concepts",
      "No legal advice or certification claims",
    ],
    image: "/images/services/privacy-governance.jpg",
    imageAlt: "Overlapping translucent frosted glass sheets with deep navy accent bar",
    isExpandedDirection: true,
  },
];

/**
 * All portfolio items are explicitly labeled as Conceptual Previews.
 * No invented clients, testimonials, or completed client outcomes.
 */
export const PORTFOLIO_PREVIEWS: PortfolioPreview[] = [
  {
    id: "intelligence-analytics-concept",
    category: "AI-Powered Analytics",
    label: "Conceptual Demonstration",
    title: "Intelligence Visualized Workspace",
    summary:
      "A conceptual interface pattern exploring how complex operational data can be structured into calm, readable views.",
    image: "/images/services/ai-analytics.jpg",
    imageAlt: "Minimalist stepped white and navy columns representing structured analytics",
    highlights: ["Structured visual hierarchy", "Zero clutter presentation"],
  },
  {
    id: "privacy-consent-concept",
    category: "Privacy Technology & DPDP",
    label: "Conceptual Demonstration",
    title: "Consent & Transparency Interface",
    summary:
      "An illustrative preference-management UI concept demonstrating clear user notices and optional toggles.",
    mockup: "consent",
    highlights: ["Clear user controls", "High-level DPDP alignment concept"],
  },
  {
    id: "custom-platform-concept",
    category: "Custom Software & Cloud",
    label: "Conceptual Demonstration",
    title: "Digital Ecosystem Architecture",
    summary:
      "A conceptual blueprint illustrating cohesive platform layers across custom web applications and cloud foundations.",
    image: "/images/services/cloud-infrastructure.jpg",
    imageAlt: "Daylight minimalist white and navy server architecture corridor",
    highlights: ["Modular system structure", "Scalable foundation"],
  },
];

export const EXPERTISE_DOMAINS: ExpertiseDomain[] = [
  {
    number: "01",
    title: "AI, Automation & Analytics",
    caption: "Applied intelligence that simplifies complex workflows.",
    image: "/images/services/ai-automation.jpg",
    imageAlt: "Minimalist precision tracks representing automated systems",
    focus: ["Machine Learning", "AI-Powered Automation", "Analytics Visualization"],
  },
  {
    number: "02",
    title: "Software & Cloud Systems",
    caption: "Dependable platforms designed as connected digital ecosystems.",
    image: "/images/services/software-development.jpg",
    imageAlt: "Clean engineering studio workspace with laptop wireframes",
    focus: ["Web Applications", "Custom Platforms", "Cloud Infrastructure"],
  },
  {
    number: "03",
    title: "Security & Privacy Direction",
    caption: "Protection and transparency built into modern digital architecture.",
    image: "/images/services/privacy-governance.jpg",
    imageAlt: "Frosted translucent glass planes symbolizing privacy and transparency",
    focus: ["Cybersecurity Services", "Threat Detection", "DPDP Readiness Direction"],
  },
];

export const WHY_ITEMS: WhyItem[] = [
  {
    index: "01",
    title: "Intelligence, Engineered.",
    statement: "Practical systems shaped around real business workflows.",
  },
  {
    index: "02",
    title: "Digital Ecosystems",
    statement: "We don't just build platforms; we design digital ecosystems.",
  },
  {
    index: "03",
    title: "Clarity Over Noise",
    statement: "Complexity distilled into clarity across software and data.",
  },
  {
    index: "04",
    title: "Privacy-Aware Future",
    statement: "Expanding into DPDP-aligned technology with transparent scope.",
  },
];

export const INSIGHTS: InsightItem[] = [
  {
    id: "digital-ecosystems",
    category: "Digital Architecture",
    title: "Why Connected Ecosystems Outlast Isolated Platforms",
    summary:
      "Approaching custom software, cloud, and automation as a unified system reduces friction as organizations scale.",
    image: "/images/editorial/digital-architecture.jpg",
    imageAlt: "Bright architectural corporate studio representing digital architecture",
    keyPoints: [
      "Design clear interfaces between core applications and automated workflows.",
      "Plan cloud foundations alongside application architecture from day one.",
    ],
  },
  {
    id: "clarity-in-analytics",
    category: "Intelligence Visualized",
    title: "Distilling Complex Data into Calm Operational Views",
    summary:
      "How disciplined visual hierarchy helps teams interpret AI-powered analytics without dashboard fatigue.",
    image: "/images/services/ai-analytics.jpg",
    imageAlt: "Minimalist graduated blue and white columns",
    keyPoints: [
      "Surface only signals tied to real decisions.",
      "Pair visual structure with concise contextual labels.",
    ],
  },
  {
    id: "privacy-transparency-dpdp",
    category: "Privacy Technology",
    title: "Approaching DPDP Readiness Through Clear Interface Design",
    summary:
      "High-level perspectives on presenting transparent notices and preference controls in modern digital products.",
    image: "/images/services/privacy-governance.jpg",
    imageAlt: "Translucent layered glass sheets with navy bar",
    keyPoints: [
      "Keep consent language plain, direct, and easy to revisit.",
      "Treat privacy engineering as technical support alongside legal counsel.",
    ],
  },
];
