export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  icon: "layers" | "compass" | "cpu" | "sparkles" | "barChart" | "trendingUp";
  category: "Finance" | "Technology" | "Growth";
  overview: string;
  deliverables: string[];
  outcomes: string[];
  idealFor: string;
}

export interface ApproachStep {
  number: string;
  title: string;
  shortDescription: string;
  detail: string;
}

export interface IndustryItem {
  id: string;
  title: string;
  tag: string;
  summary: string;
  challenges: string[];
  howWeHelp: string;
  focusMetrics: string[];
}

export const servicesData: ServiceItem[] = [
  {
    id: "finance",
    title: "Accounting & CFO Advisory",
    shortDescription:
      "Accounting operations, financial reporting, forecasting and fractional CFO leadership.",
    icon: "compass",
    category: "Finance",
    overview:
      "Accurate financials and strategic leadership are the operating system of every durable company. We modernize monthly close workflows and partner directly with founders on cash management, forecasting, capital allocation, and board reporting—without full-time executive overhead.",
    deliverables: [
      "Monthly close management, GAAP-aligned reporting, and multi-entity consolidation",
      "Chart of accounts architecture, AP/AR workflows, and automated reconciliations",
      "Rolling 13-week cash flow forecasts, annual budgets, and scenario planning",
      "Board decks, investor updates, debt/equity readiness, and margin advisory",
    ],
    outcomes: [
      "Faster, predictable close cycles and audit-ready financials",
      "Confident hiring, pricing, and capital allocation decisions",
      "Clear runway visibility and an institutional-grade financial narrative",
    ],
    idealFor: "Growing businesses outgrowing ad-hoc bookkeeping or navigating expansion, inflection points, or capital planning.",
  },
  {
    id: "technology",
    title: "Financial Systems & AI Automation",
    shortDescription:
      "ERP systems, financial tech integration, intelligent workflows and automation.",
    icon: "cpu",
    category: "Technology",
    overview:
      "Disconnected tools and manual tasks create silent operational drag. We architect and integrate modern finance stacks—connecting ERP, billing, spend, payroll, and banking—while applying practical AI and automation to eliminate repetitive back-office work.",
    deliverables: [
      "ERP and accounting platform selection, migration, and system configuration",
      "Spend management, corporate card, billing, CRM, and payroll integrations",
      "Automated invoice processing, categorization, and exception routing",
      "AI-assisted variance commentary and cross-functional reporting workflows",
    ],
    outcomes: [
      "Real-time visibility across revenue, spend, and cash with zero duplicate entry",
      "Reclaimed hours every week and lower error rates in high-volume processes",
      "Scalable infrastructure that supports 3x–5x transaction volume",
    ],
    idealFor: "Companies migrating off legacy tools or buried in manual processes who want connected, measurable automation.",
  },
  {
    id: "growth",
    title: "FP&A & Growth Strategy",
    shortDescription:
      "Performance dashboards, profitability modeling, and scalable growth strategy.",
    icon: "trendingUp",
    category: "Growth",
    overview:
      "Numbers create value when they drive action. We turn raw ledger and operational data into clear executive dashboards, profitability analyses, and driver-based models—aligning financial discipline with commercial execution to scale sustainably.",
    deliverables: [
      "Executive KPI dashboards with live variance tracking and monthly BvA reviews",
      "Customer, product, channel, and SKU-level profitability analysis",
      "Driver-based three-statement models and growth initiative ROI scenarios",
      "M&A readiness, operating cadence design, and margin expansion roadmaps",
    ],
    outcomes: [
      "Instant clarity on which products, clients, or channels generate margin",
      "Disciplined expansion backed by rigorous unit economics",
      "Stronger EBITDA, shared leadership metrics, and higher enterprise value",
    ],
    idealFor: "Leadership teams ready to move from backward-looking reports to forward-looking decisions and major growth milestones.",
  },
];

export const approachSteps: ApproachStep[] = [
  {
    number: "01",
    title: "Assess",
    shortDescription: "Understand the business and identify opportunities.",
    detail:
      "We audit your financial operations, tech stack, data quality, and strategic goals to uncover hidden friction and highest-leverage wins.",
  },
  {
    number: "02",
    title: "Strategize",
    shortDescription: "Develop a tailored financial and operational roadmap.",
    detail:
      "We design a pragmatic, sequenced plan aligning accounting structure, systems architecture, automation, and executive KPIs with your growth targets.",
  },
  {
    number: "03",
    title: "Implement",
    shortDescription: "Build better systems, processes and workflows.",
    detail:
      "We execute alongside your team—configuring platforms, establishing clean reporting cadences, and deploying reliable automated workflows.",
  },
  {
    number: "04",
    title: "Optimize",
    shortDescription: "Continuously improve performance and scalability.",
    detail:
      "As your business evolves, we refine forecasts, sharpen unit economics, and expand your financial infrastructure ahead of new complexity.",
  },
];

export const industriesData: IndustryItem[] = [
  {
    id: "consumer-brands-ecommerce",
    title: "Consumer brands and e-commerce",
    tag: "Inventory & Margin Clarity",
    summary:
      "Unify multichannel revenue, inventory valuation, fulfillment costs, and marketing spend into true contribution margin visibility.",
    challenges: [
      "Reconciling payouts across Shopify, Amazon, retail, and payment processors",
      "Tracking landed COGS, inventory turnover, and working capital strain",
      "Measuring true contribution margin after ad spend and returns",
    ],
    howWeHelp:
      "We connect commerce, inventory, and accounting systems so founders see real-time SKU profitability and cash flow before placing the next PO.",
    focusMetrics: ["Contribution Margin", "Inventory Days", "Cash Conversion Cycle"],
  },
  {
    id: "technology-saas",
    title: "Technology and SaaS",
    tag: "Recurring Revenue Intelligence",
    summary:
      "Build institutional-grade recurring revenue reporting, cohort retention analytics, and capital-efficient growth models.",
    challenges: [
      "Deferred revenue recognition and billing-to-ledger reconciliation",
      "Aligning ARR, NRR, CAC payback, and burn multiple in one place",
      "Preparing board-ready reporting for Series A/B or strategic investors",
    ],
    howWeHelp:
      "We automate subscription accounting, construct driver-based SaaS models, and deliver crisp monthly executive and board packages.",
    focusMetrics: ["Net Revenue Retention", "CAC Payback", "Burn Multiple"],
  },
  {
    id: "startups-growing-businesses",
    title: "Startups and growing businesses",
    tag: "Scalable Foundations",
    summary:
      "Put clean financial foundations and lightweight automation in place early so rapid growth never turns into back-office chaos.",
    challenges: [
      "Outgrowing founder-managed spreadsheets and basic bookkeeping",
      "Managing runway, hiring plans, and scenario sensitivity",
      "Selecting the right tools without over-engineering or overspending",
    ],
    howWeHelp:
      "We deploy a lean, modular finance stack and fractional CFO cadence that scales smoothly as headcount and revenue accelerate.",
    focusMetrics: ["Cash Runway", "Hiring Capacity", "Close Speed"],
  },
  {
    id: "professional-services",
    title: "Professional services",
    tag: "Utilization & Project Profitability",
    summary:
      "Connect time, billing, project delivery, and financial reporting to protect margins and improve cash collection across engagements.",
    challenges: [
      "Understanding margin by client, practice area, and engagement type",
      "Reducing WIP leakage, billing delays, and accounts receivable aging",
      "Forecasting capacity and hiring ahead of pipeline demand",
    ],
    howWeHelp:
      "We streamline project accounting, automate invoicing workflows, and build partner-level dashboards tying utilization directly to EBITDA.",
    focusMetrics: ["Utilization Rate", "Realization & Margin", "AR Days"],
  },
  {
    id: "small-midsize-businesses",
    title: "Small and midsize businesses",
    tag: "Modern Operating Leverage",
    summary:
      "Modernize established operations with better financial visibility, streamlined systems, and practical automation that drives durable profit.",
    challenges: [
      "Legacy software and manual processes slowing down financial reporting",
      "Limited visibility into cash flow, pricing power, and departmental costs",
      "Planning for expansion, lender covenants, or long-term succession",
    ],
    howWeHelp:
      "We upgrade financial systems without disrupting daily operations and serve as a steady strategic partner for owners and leadership teams.",
    focusMetrics: ["EBITDA Margin", "Operating Cash Flow", "Return on Capital"],
  },
];

export const principlesData = [
  {
    title: "Clarity over complexity",
    description:
      "Financial strategy shouldn't hide behind jargon or 40-tab spreadsheets. We distill data into clear signals leadership can act on immediately.",
  },
  {
    title: "Systems before headcount",
    description:
      "Throwing manual hours at broken processes doesn't scale. We fix the underlying architecture and automate the routine before adding overhead.",
  },
  {
    title: "Partner mindset, not vendor distance",
    description:
      "We integrate into your operating cadence with the accountability of an internal leader—focused on durable enterprise value, not billable busywork.",
  },
  {
    title: "Built for the next stage",
    description:
      "Every chart of accounts, ERP integration, and financial model we design is engineered to support where your company is going—not just where it is today.",
  },
];
