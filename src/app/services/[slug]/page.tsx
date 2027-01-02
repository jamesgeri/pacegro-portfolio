import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { servicesData } from "@/data/content";
import { siteConfig } from "@/config/site";
import { ServiceIcon } from "@/components/ServiceIcon";
import { ConsultationButton } from "@/components/ConsultationButton";
import { PlatformEcosystem } from "@/components/PlatformEcosystem";
import { CtaBand } from "@/components/CtaBand";

const SEO_TITLES: Record<string, string> = {
  finance: "Accounting & Fractional CFO Advisory Services",
  technology: "Financial Systems, ERP & AI Automation Services",
  growth: "FP&A, Financial Modeling & Growth Strategy Services",
};

export function generateStaticParams() {
  return servicesData.map((service) => ({ slug: service.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesData.find((item) => item.id === slug);
  if (!service) return { title: "Service Not Found" };

  return {
    title: SEO_TITLES[service.id] || service.title,
    description: service.overview,
    alternates: {
      canonical: `/services/${service.id}/`,
    },
    openGraph: {
      type: "website",
      title: `${SEO_TITLES[service.id] || service.title} | ${siteConfig.wordmark}`,
      description: service.overview,
      images: ["/brand/pacegro-og.png"],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = servicesData.find((item) => item.id === slug);

  if (!service) {
    notFound();
  }

  const otherServices = servicesData.filter((item) => item.id !== service.id);
  const baseUrl = siteConfig.url.replace(/\/$/, "");
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.category,
    description: service.overview,
    provider: {
      "@type": "FinancialService",
      name: siteConfig.wordmark,
      url: baseUrl,
    },
    areaServed: "US",
    url: `${baseUrl}/services/${service.id}/`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      <section className="relative border-b border-[#E5E5E5] bg-white py-14 sm:py-20">
        <div
          aria-hidden="true"
          className="bg-pg-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,white_60%,transparent)]"
        />
        <div className="relative mx-auto max-w-6xl px-6">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-[#737373] transition-colors hover:text-[#0A0A0A]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All Services
          </Link>

          <div className="mt-8 flex items-center gap-3">
            <div className="inline-flex h-10 w-10 items-center justify-center border border-[#047857] bg-[#047857] text-white">
              <ServiceIcon name={service.icon} className="h-4 w-4" />
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#047857]">
              PACEGRO {"//"} {service.category.toUpperCase()}
            </p>
          </div>

          <h1 className="mt-5 max-w-3xl font-display text-4xl font-semibold tracking-[-0.035em] text-[#0A0A0A] sm:text-5xl">
            {service.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#525252] sm:text-lg">
            {service.overview}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <ConsultationButton variant="primary" className="px-6 py-3.5">
              Schedule a Consultation
            </ConsultationButton>
            <Link
              href="/contact#inquiry-form"
              className="inline-flex items-center gap-2 rounded-[2px] border border-[#0A0A0A]/20 bg-white px-5 py-3.5 text-sm font-medium text-[#0A0A0A] transition-colors hover:border-[#0A0A0A] hover:bg-[#FAFAFA]"
            >
              Send a Message
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#F2F7F5] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-px border border-[#D4E4DD] bg-[#D4E4DD] lg:grid-cols-3">
            <div className="bg-white p-7">
              <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#047857]">
                Core Deliverables
              </h2>
              <ul className="mt-5 space-y-3.5">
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

            <div className="bg-white p-7">
              <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#047857]">
                Business Outcomes
              </h2>
              <ul className="mt-5 space-y-3.5">
                {service.outcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#525252]"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#047857]"
                      aria-hidden="true"
                    />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#0A0A0A] p-7 text-white">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#34D399]">
                Ideal For
              </p>
              <p className="mt-4 text-base leading-relaxed text-white/85">
                {service.idealFor}
              </p>
              <div className="mt-8 border-t border-white/12 pt-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/50">
                  Direct Access
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-white/70">
                  Work directly with James Geri and experienced finance &amp;
                  systems advisors—never handed off to junior generalists.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PlatformEcosystem
        variant="surface"
        heading={`Platforms we work with for ${service.category}.`}
        description="Independent guidance across modern accounting, spend, commerce, analytics, and automation tools."
      />

      <section className="bg-[#FAFAFA] py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#047857]">
            EXPLORE OTHER CAPABILITIES
          </p>
          <div className="mt-6 grid gap-px border border-[#E5E5E5] bg-[#E5E5E5] sm:grid-cols-2">
            {otherServices.map((other) => (
              <Link
                key={other.id}
                href={`/services/${other.id}`}
                className="group flex flex-col justify-between bg-white p-7 transition-colors hover:bg-[#FAFAFA]"
              >
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#047857]">
                    {other.category}
                  </span>
                  <h2 className="mt-2 font-display text-xl font-semibold text-[#0A0A0A] group-hover:text-[#047857]">
                    {other.title}
                  </h2>
                  <p className="mt-2 text-sm text-[#525252]">
                    {other.shortDescription}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1 font-mono text-[11px] text-[#0A0A0A] group-hover:text-[#047857]">
                  View capability
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        heading={`Ready to discuss ${service.category.toLowerCase()}?`}
        description="Schedule a 30-minute consultation with James Geri to pinpoint your highest-leverage priorities."
      />
    </>
  );
}
