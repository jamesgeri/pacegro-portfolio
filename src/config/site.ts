export const siteConfig = {
  name: "Pacegro",
  wordmark: "PACEGRO",
  tagline: "Move your business forward.",
  pillars: ["Finance", "Technology", "Growth"] as const,
  description:
    "Pacegro is a forward-thinking financial advisory and technology consulting firm that helps businesses improve financial performance, streamline operations, implement technology, and achieve sustainable growth.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://pacegro.com",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@pacegro.com",
  location: "United States · Serving Growth-Minded Businesses Nationwide",

  // Third-party zero-backend integrations (swap via env vars or directly here)
  booking: {
    provider: "Cal.com" as const,
    /**
     * Set NEXT_PUBLIC_CAL_URL (e.g. "https://cal.com/pacegro/consultation")
     * or replace the empty string below once your Cal.com or Calendly link is live.
     */
    url: process.env.NEXT_PUBLIC_CAL_URL || "https://cal.com/pacegro/30min",
    embedEnabled: true,
    fallbackCalExample: "https://cal.com/pacegro/consultation",
    sessionTitle: "30-Minute Consultation with James Geri",
    sessionDetails: [
      "Review your current financial stack, reporting cadence, and operational bottlenecks",
      "Identify high-leverage opportunities across advisory, ERP, and AI automation",
      "Leave with a clear, no-obligation outline of next steps and engagement options",
    ],
  },

  contactForm: {
    provider: "Web3Forms" as const,
    /**
     * Free key from https://web3forms.com — set NEXT_PUBLIC_WEB3FORMS_KEY
     * or paste your public access key below.
     */
    accessKey: process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "",
    endpoint: "https://api.web3forms.com/submit",
  },

  analytics: {
    gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "",
    googleSiteVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "",
  },

  social: {
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || "https://www.linkedin.com/company/pacegro",
    founderLinkedin: "https://www.linkedin.com/in/jamesgeri/",
  },

  nav: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Industries", href: "/industries" },
    { label: "Insights", href: "/insights" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
} as const;
