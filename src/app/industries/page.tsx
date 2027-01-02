import type { Metadata } from "next";
import { Check } from "lucide-react";
import { industriesData } from "@/data/content";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Industries",
  alternates: {
    canonical: "/industries/",
  },
  description:
    "Financial advisory, systems implementation, and automation tailored for e-commerce, SaaS, startups, professional services, and SMBs.",
};

export default function IndustriesPage() {
  return (
    <>
      <section className="relative border-b border-[#E5E5E5] bg-white py-16 sm:py-24">
        <div
          aria-hidden="true"
          className="bg-pg-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,white_60%,transparent)]"
        />
        <div className="relative mx-auto max-w-6xl px-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#047857]">
            PACEGRO {"//"} INDUSTRIES
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-[-0.035em] text-[#0A0A0A] sm:text-5xl">
            Deep operating context across modern business models.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#525252] sm:text-lg">
            Every business model has its own financial mechanics—from inventory
            working capital in e-commerce to deferred revenue in SaaS and
            utilization margins in professional services.
          </p>
        </div>
      </section>

      <section className="bg-[#F2F7F5] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl space-y-6 px-6">
          {industriesData.map((industry, index) => (
            <article
              key={industry.id}
              id={industry.id}
              className="scroll-mt-24 border border-[#D4E4DD] bg-white p-7 sm:p-10"
            >
              <div className="grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#047857]">
                    <span className="font-semibold tabular-nums">
                      0{index + 1}
                    </span>
                    <span className="text-[#047857]/40">/</span>
                    <span>{industry.tag}</span>
                  </div>
                  <h2 className="mt-4 font-display text-2xl font-semibold text-[#0A0A0A]">
                    {industry.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#525252] sm:text-base">
                    {industry.summary}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {industry.focusMetrics.map((metric) => (
                      <span
                        key={metric}
                        className="border border-[#D4E4DD] bg-[#F2F7F5] px-2.5 py-1 font-mono text-[11px] text-[#047857]"
                      >
                        {metric}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid gap-px border border-[#E5E5E5] bg-[#E5E5E5] sm:grid-cols-2 lg:col-span-7">
                  <div className="bg-[#FAFAFA] p-6">
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0A0A0A]">
                      Common Challenges
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {industry.challenges.map((challenge) => (
                        <li
                          key={challenge}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#525252]"
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#737373]"
                            aria-hidden="true"
                          />
                          <span>{challenge}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-[#FAFAFA] p-6">
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0A0A0A]">
                      How Pacegro Helps
                    </h3>
                    <p className="mt-4 flex items-start gap-2.5 text-sm leading-relaxed text-[#525252]">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#057A55]"
                        aria-hidden="true"
                      />
                      <span>{industry.howWeHelp}</span>
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
