import type { Metadata } from "next";
import { Check } from "lucide-react";
import { servicesData } from "@/data/content";
import { ServiceIcon } from "@/components/ServiceIcon";
import { ConsultationButton } from "@/components/ConsultationButton";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PlatformEcosystem } from "@/components/PlatformEcosystem";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Fractional CFO, ERP Systems & AI Automation Services",
  alternates: {
    canonical: "/services/",
  },
  description:
    "Accounting & fractional CFO advisory, financial systems & AI automation, and FP&A growth strategy for growing US businesses.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="relative border-b border-[#E5E5E5] bg-white py-16 sm:py-24">
        <div
          aria-hidden="true"
          className="bg-pg-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,white_60%,transparent)]"
        />
        <div className="relative mx-auto max-w-6xl px-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#047857]">
            PACEGRO {"//"} SERVICES
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-[-0.035em] text-[#0A0A0A] sm:text-5xl">
            Built for the next stage of your business.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#525252] sm:text-lg">
            Whether you need rock-solid monthly accounting, CFO
            leadership, a modernized ERP stack, or practical AI automation, our
            modular engagements adapt to your stage of growth.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {servicesData.map((service, idx) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="border border-[#D4E4DD] bg-[#F2F7F5] px-3.5 py-1.5 font-mono text-[11px] text-[#0A0A0A] transition-colors hover:border-[#047857] hover:bg-[#047857] hover:text-white"
              >
                0{idx + 1} · {service.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F2F7F5] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl space-y-6 px-6">
          {servicesData.map((service, index) => (
            <article
              key={service.id}
              id={service.id}
              className="scroll-mt-24 border border-[#D4E4DD] bg-white p-7 sm:p-10"
            >
              <div className="grid gap-10 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-3">
                    <div className="inline-flex h-10 w-10 items-center justify-center border border-[#047857] bg-[#047857] text-white">
                      <ServiceIcon name={service.icon} className="h-4 w-4" />
                    </div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#047857]">
                      0{index + 1} {"//"} {service.category}
                    </span>
                  </div>

                  <h2 className="mt-6 font-display text-2xl font-semibold text-[#0A0A0A] sm:text-[1.75rem]">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#525252] sm:text-base">
                    {service.overview}
                  </p>

                  <div className="mt-6 border-l-2 border-[#047857] bg-[#F2F7F5] px-4 py-3.5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#047857]">
                      Ideal For
                    </p>
                    <p className="mt-1 text-sm text-[#0A0A0A]">
                      {service.idealFor}
                    </p>
                  </div>

                  <div className="mt-6">
                    <ConsultationButton variant="outline">
                      Discuss {service.category} Needs
                    </ConsultationButton>
                    <Link
                      href={`/services/${service.id}`}
                      className="mt-3 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#047857] underline-offset-4 hover:underline"
                    >
                      Open dedicated page
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                <div className="grid gap-px border border-[#E5E5E5] bg-[#E5E5E5] sm:grid-cols-2 lg:col-span-7">
                  <div className="bg-[#FAFAFA] p-6">
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0A0A0A]">
                      Core Deliverables
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#525252]"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#047857]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-[#FAFAFA] p-6">
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0A0A0A]">
                      Business Outcomes
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {service.outcomes.map((outcome) => (
                        <li
                          key={outcome}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#525252]"
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#0A0A0A]"
                            aria-hidden="true"
                          />
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <PlatformEcosystem variant="surface" />

      <CtaBand
        heading="Not sure which engagement fits best?"
        description="Start with a focused 30-minute conversation. We’ll help you pinpoint the highest-leverage financial and technology priorities for your next quarter."
      />
    </>
  );
}
