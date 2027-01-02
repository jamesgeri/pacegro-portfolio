import type { Metadata } from "next";
import { approachSteps, principlesData } from "@/data/content";
import Image from "next/image";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
import { ArrowUpRight, Check } from "lucide-react";
import { siteConfig } from "@/config/site";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "About",
  description:
    "More than accounting. Pacegro brings finance, technology, and business strategy together to help companies operate smarter and grow with confidence.",
};

export default function AboutPage() {
  return (
    <>
      <section className="relative border-b border-[#E5E5E5] bg-white py-16 sm:py-24">
        <div
          aria-hidden="true"
          className="bg-pg-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,white_60%,transparent)]"
        />
        <div className="relative mx-auto max-w-6xl px-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#047857]">
            PACEGRO {"//"} ABOUT
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-[-0.035em] text-[#0A0A0A] sm:text-5xl">
            More than accounting. A partner in progress.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#525252] sm:text-lg">
            Pacegro brings finance, technology and business strategy together to
            help companies operate smarter and grow with confidence.
          </p>
        </div>
      </section>

      {/* Firm thesis */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#047857]">
                01 {"//"} THESIS
              </p>
              <h2 className="mt-3 font-display text-2xl font-semibold text-[#0A0A0A] sm:text-3xl">
                Why we built Pacegro.
              </h2>
            </div>
            <div className="space-y-5 text-base leading-relaxed text-[#525252] lg:col-span-7">
              <p>
                Ambitious businesses routinely face a frustrating divide:
                traditional accounting firms record history without modernizing
                how the business actually runs, while technology consultants
                deploy tools without deep fluency in financial statements,
                margins, and capital strategy.
              </p>
              <p>
                Pacegro was founded to close that gap. We operate at the
                intersection of{" "}
                <strong className="text-[#0A0A0A]">Finance</strong>,{" "}
                <strong className="text-[#0A0A0A]">Technology</strong>, and{" "}
                <strong className="text-[#0A0A0A]">Growth</strong>—giving
                founders and executives clean financial operations, connected
                modern systems, practical AI workflows, and executive strategic
                guidance under one roof.
              </p>
            </div>
          </div>

          {/* Operating Principles — Swiss hairline grid */}
          <div className="mt-20">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#047857]">
              02 {"//"} OPERATING PRINCIPLES
            </p>
            <h2 className="mt-3 font-display text-2xl font-semibold text-[#0A0A0A] sm:text-3xl">
              How we work with leadership teams.
            </h2>

            <div className="mt-10 grid gap-px border border-[#E5E5E5] bg-[#E5E5E5] sm:grid-cols-2">
              {principlesData.map((principle, idx) => (
                <div key={principle.title} className="bg-white p-8">
                  <span className="font-mono text-xs font-medium text-[#047857] tabular-nums">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-semibold text-[#0A0A0A]">
                    {principle.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#525252]">
                    {principle.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Leadership slot */}
          <div className="mt-20 border border-[#0A0A0A] border-t-[3px] border-t-[#047857] bg-[#0A0A0A] p-8 text-white sm:p-12">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <div className="overflow-hidden border border-white/15 border-t-2 border-t-[#047857] bg-[#141414]">
                  <Image
                    src={`${basePath}/brand/james-geri.jpg`}
                    alt="James Geri — Pacegro Leadership"
                    width={800}
                    height={800}
                    unoptimized
                    priority
                    className="aspect-square w-full object-cover object-top"
                  />
                  <div className="border-t border-white/12 px-4 py-3">
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white">
                      James Geri
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#34D399]">
                      Finance & Operations Leadership
                    </p>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#34D399]">
                  03 {"//"} LEADERSHIP
                </p>
                <h2 className="mt-3 font-display text-2xl font-semibold text-white sm:text-3xl">
                  Leadership expertise, directly on your team.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-white/75 sm:text-base">
                  Every Pacegro engagement is led directly by{" "}
                  <strong className="font-semibold text-white">James Geri</strong>{" "}
                  and experienced finance and systems advisors—never handed off
                  to junior generalists. We partner closely with founders and
                  leadership teams to bring clear financial reporting, modern
                  systems, and practical automation under one roof.
                </p>
                <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-white/80">
                  {[
                    { label: "9+ years in finance & operations", detail: "partnering directly with founders on growth, profitability, and strategic decisions." },
                    { label: "Hands-on operating leadership", detail: "led finance and ops for a $10M+ luxury consumer brand—helping drive 30% YoY e-commerce growth while cutting operating expenses by 30%." },
                    { label: "Public accounting foundation", detail: "audits and financial reviews at Moss Adams ($10M–$1B+ companies) and Szabo Accountancy across reporting and internal controls." },
                    { label: "Education & exams", detail: "UC Santa Cruz, Business Management Economics (Finance) · Passed FINRA SIE & Series 63." },
                  ].map((item) => (
                    <li key={item.label} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#34D399]" aria-hidden="true" />
                      <span>
                        <strong className="font-semibold text-white">{item.label}</strong> — {item.detail}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 border-t border-white/12 pt-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
                    Core Systems &amp; Analytics
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {["Excel", "SQL", "Tableau", "QuickBooks", "Shopify", "Amazon Seller Central", "ADP"].map((tool) => (
                      <span
                        key={tool}
                        className="border border-white/15 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.06em] text-white/75"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-6">
                  <a
                    href={siteConfig.social.founderLinkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-white/25 px-4 py-2 font-mono text-xs uppercase tracking-[0.1em] text-white transition-colors hover:border-[#34D399] hover:text-[#34D399]"
                  >
                    Connect with James on LinkedIn
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Approach summary */}
      <section className="border-t border-[#D4E4DD] bg-[#F2F7F5] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#047857]">
            04 {"//"} METHODOLOGY
          </p>
          <h2 className="mt-3 font-display text-2xl font-semibold text-[#0A0A0A] sm:text-3xl">
            Clarity today. Growth tomorrow.
          </h2>
          <div className="mt-8 grid gap-px border border-[#D4E4DD] bg-[#D4E4DD] sm:grid-cols-2 lg:grid-cols-4">
            {approachSteps.map((step) => (
              <div key={step.number} className="bg-white p-6">
                <span className="font-mono text-xs font-medium text-[#047857] tabular-nums">
                  {step.number}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-[#0A0A0A]">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#525252]">
                  {step.shortDescription}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
