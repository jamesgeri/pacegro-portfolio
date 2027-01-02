import React from "react";

export type PlatformCategory =
  | "Accounting & ERP"
  | "Payments & Spend"
  | "Commerce & Payroll"
  | "Analytics & Automation";

interface PlatformItem {
  name: string;
  category: PlatformCategory;
  note: string;
  badgeBg: string;
  badgeFg: string;
  icon: React.ReactNode;
}

const PLATFORMS: PlatformItem[] = [
  // Accounting & ERP
  {
    name: "QuickBooks",
    category: "Accounting & ERP",
    note: "Bookkeeping & GL",
    badgeBg: "#2CA01C",
    badgeFg: "#FFFFFF",
    icon: (
      <svg viewBox="0 0 36 36" className="h-5 w-5" aria-hidden="true">
        <text
          x="18"
          y="23"
          textAnchor="middle"
          fill="currentColor"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
          fontSize="16"
          fontWeight="800"
          letterSpacing="-0.5"
        >
          qb
        </text>
      </svg>
    ),
  },
  {
    name: "Xero",
    category: "Accounting & ERP",
    note: "Cloud Accounting",
    badgeBg: "#13B5EA",
    badgeFg: "#FFFFFF",
    icon: (
      <svg viewBox="0 0 36 36" className="h-5 w-5" aria-hidden="true">
        <text
          x="18"
          y="22.5"
          textAnchor="middle"
          fill="currentColor"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
          fontSize="11.5"
          fontWeight="700"
          letterSpacing="-0.2"
        >
          xero
        </text>
      </svg>
    ),
  },
  {
    name: "NetSuite",
    category: "Accounting & ERP",
    note: "Enterprise ERP",
    badgeBg: "#1D3B5B",
    badgeFg: "#FFFFFF",
    icon: (
      <svg viewBox="0 0 36 36" className="h-5 w-5" aria-hidden="true">
        <path
          d="M10 26V10h4.5l7.5 11V10H26v16h-4.5L14 15v11H10Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  // Payments & Spend
  {
    name: "Stripe",
    category: "Payments & Spend",
    note: "Billing & Revenue",
    badgeBg: "#635BFF",
    badgeFg: "#FFFFFF",
    icon: (
      <svg viewBox="0 0 36 36" className="h-5 w-5" aria-hidden="true">
        <path d="M11 24l2-12h12l-2 12H11Z" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: "Ramp",
    category: "Payments & Spend",
    note: "Cards & Spend",
    badgeBg: "#E6FB4B",
    badgeFg: "#141414",
    icon: (
      <svg viewBox="0 0 36 36" className="h-5 w-5" aria-hidden="true">
        <path
          d="M23 9c-1.5 6.5-5.5 11.5-12.5 14.5l1.8 3c6.2-2.8 10.6-7.2 13.4-13.5V26h3V9H23Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    name: "BILL",
    category: "Payments & Spend",
    note: "AP & AR Automation",
    badgeBg: "#FF5A00",
    badgeFg: "#FFFFFF",
    icon: (
      <svg viewBox="0 0 36 36" className="h-5 w-5" aria-hidden="true">
        <text
          x="18"
          y="24"
          textAnchor="middle"
          fill="currentColor"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
          fontSize="19"
          fontWeight="800"
        >
          b
        </text>
      </svg>
    ),
  },
  // Commerce & Payroll
  {
    name: "Shopify",
    category: "Commerce & Payroll",
    note: "E-Commerce",
    badgeBg: "#95BF47",
    badgeFg: "#FFFFFF",
    icon: (
      <svg viewBox="0 0 36 36" className="h-5 w-5" aria-hidden="true">
        <path
          d="M11 13h14l1.5 14h-17L11 13Z"
          fill="currentColor"
          fillOpacity="0.22"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M14.5 13a3.5 3.5 0 0 1 7 0"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <text
          x="18"
          y="24"
          textAnchor="middle"
          fill="currentColor"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
          fontSize="11.5"
          fontWeight="800"
        >
          S
        </text>
      </svg>
    ),
  },
  {
    name: "Gusto",
    category: "Commerce & Payroll",
    note: "Payroll & HR",
    badgeBg: "#F45D48",
    badgeFg: "#FFFFFF",
    icon: (
      <svg viewBox="0 0 36 36" className="h-5 w-5" aria-hidden="true">
        <text
          x="18"
          y="23.5"
          textAnchor="middle"
          fill="currentColor"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
          fontSize="19"
          fontWeight="800"
        >
          g
        </text>
      </svg>
    ),
  },
  {
    name: "ADP",
    category: "Commerce & Payroll",
    note: "Workforce & Payroll",
    badgeBg: "#D0271D",
    badgeFg: "#FFFFFF",
    icon: (
      <svg viewBox="0 0 36 36" className="h-5 w-5" aria-hidden="true">
        <text
          x="18"
          y="21.5"
          textAnchor="middle"
          fill="currentColor"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
          fontSize="11"
          fontWeight="800"
          letterSpacing="-0.3"
        >
          ADP
        </text>
      </svg>
    ),
  },
  // Analytics & Automation
  {
    name: "Microsoft Excel",
    category: "Analytics & Automation",
    note: "Financial Modeling",
    badgeBg: "#107C41",
    badgeFg: "#FFFFFF",
    icon: (
      <svg viewBox="0 0 36 36" className="h-5 w-5" aria-hidden="true">
        <path
          d="M12 11h4l2 5 2-5h4l-3.8 7 4 7h-4l-2.2-5-2.2 5H12l4-7-4-7Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    name: "Power BI",
    category: "Analytics & Automation",
    note: "Executive Dashboards",
    badgeBg: "#F2C811",
    badgeFg: "#141414",
    icon: (
      <svg viewBox="0 0 36 36" className="h-5 w-5" aria-hidden="true">
        <rect x="9" y="19" width="4.5" height="8" rx="1" fill="currentColor" />
        <rect x="15.75" y="14" width="4.5" height="13" rx="1" fill="currentColor" />
        <rect x="22.5" y="9" width="4.5" height="18" rx="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: "Tableau",
    category: "Analytics & Automation",
    note: "Data Visualization",
    badgeBg: "#E97627",
    badgeFg: "#FFFFFF",
    icon: (
      <svg viewBox="0 0 36 36" className="h-5 w-5" aria-hidden="true">
        <path
          d="M18 8v20M8 18h20M11 11v5M8.5 13.5h5M25 20v5M22.5 22.5h5"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: "SQL",
    category: "Analytics & Automation",
    note: "Data Pipelines",
    badgeBg: "#336791",
    badgeFg: "#FFFFFF",
    icon: (
      <svg viewBox="0 0 36 36" className="h-5 w-5" aria-hidden="true">
        <ellipse cx="18" cy="12" rx="8" ry="3" fill="none" stroke="currentColor" strokeWidth="2" />
        <path
          d="M10 12v12c0 1.66 3.58 3 8 3s8-1.34 8-3V12M10 18c0 1.66 3.58 3 8 3s8-1.34 8-3"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>
    ),
  },
  {
    name: "Zapier",
    category: "Analytics & Automation",
    note: "Workflow Automation",
    badgeBg: "#FF4F00",
    badgeFg: "#FFFFFF",
    icon: (
      <svg viewBox="0 0 36 36" className="h-5 w-5" aria-hidden="true">
        <path
          d="M18 8v20M8 18h20M11 11l14 14M25 11L11 25"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

interface PlatformEcosystemProps {
  id?: string;
  heading?: string;
  description?: string;
  variant?: "featured" | "surface" | "dark";
  categories?: PlatformCategory[];
}

export function PlatformEcosystem({
  id = "platforms",
  heading = "Modern tools. Better financial operations.",
  description = "We help businesses select, implement, and connect the right financial and operational platforms.",
  variant = "surface",
  categories,
}: PlatformEcosystemProps) {
  const filtered = categories
    ? PLATFORMS.filter((item) => categories.includes(item.category))
    : PLATFORMS;

  if (variant === "dark") {
    return (
      <div className="mt-5 border-t border-white/12 pt-5">
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
          Platforms &amp; Stack
        </p>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
          {filtered.map((platform) => (
            <div
              key={platform.name}
              className="flex items-center gap-2.5 border border-white/12 bg-white/[0.04] px-2.5 py-2"
            >
              <span
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full"
                style={{
                  backgroundColor: platform.badgeBg,
                  color: platform.badgeFg,
                }}
              >
                {platform.icon}
              </span>
              <span className="truncate text-xs font-medium text-white/90">
                {platform.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const featuredPlatforms =
    variant === "featured"
      ? PLATFORMS.filter((p) =>
          [
            "QuickBooks",
            "Ramp",
            "Shopify",
            "Microsoft Excel",
            "Stripe",
            "BILL",
          ].includes(p.name)
        )
      : filtered;

  return (
    <section
      id={id}
      className="scroll-mt-24 border-y border-[#E5E5E5] bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#047857]">
            ECOSYSTEM {"//"} PLATFORMS
          </p>
          <h2 className="mt-3 font-display text-2xl font-semibold tracking-[-0.03em] text-[#0A0A0A] sm:text-3xl">
            {heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#525252] sm:text-base">
            {description}
          </p>
        </div>

        {variant === "featured" ? (
          <div className="mx-auto mt-10 max-w-4xl border border-[#E5E5E5] bg-[#FAFAFA] p-6 sm:p-10">
            <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3">
              {featuredPlatforms.map((platform) => (
                <div
                  key={platform.name}
                  className="flex flex-col items-center text-center"
                >
                  <span
                    className="inline-flex h-12 w-12 items-center justify-center rounded-full shadow-sm"
                    style={{
                      backgroundColor: platform.badgeBg,
                      color: platform.badgeFg,
                    }}
                  >
                    {platform.icon}
                  </span>
                  <span className="mt-3 font-display text-sm font-semibold text-[#0A0A0A]">
                    {platform.name === "Microsoft Excel"
                      ? "Microsoft"
                      : platform.name}
                  </span>
                  <span className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[#737373]">
                    {platform.note}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-8 border-t border-[#E5E5E5] pt-5 text-center font-mono text-[11px] text-[#737373]">
              Plus Xero, NetSuite, Gusto, ADP, Power BI, Tableau, SQL, and Zapier.
            </p>
          </div>
        ) : (
          <div className="mt-12 grid gap-px border border-[#E5E5E5] bg-[#E5E5E5] sm:grid-cols-2 lg:grid-cols-4">
            {(
              categories || [
                "Accounting & ERP",
                "Payments & Spend",
                "Commerce & Payroll",
                "Analytics & Automation",
              ]
            ).map((category) => (
              <div key={category} className="bg-white p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#047857]">
                  {category}
                </p>
                <ul className="mt-5 space-y-4">
                  {filtered
                    .filter((item) => item.category === category)
                    .map((platform) => (
                      <li
                        key={platform.name}
                        className="flex items-center gap-3"
                      >
                        <span
                          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
                          style={{
                            backgroundColor: platform.badgeBg,
                            color: platform.badgeFg,
                          }}
                        >
                          {platform.icon}
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-[#0A0A0A]">
                            {platform.name}
                          </p>
                          <p className="text-xs text-[#737373]">
                            {platform.note}
                          </p>
                        </div>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
