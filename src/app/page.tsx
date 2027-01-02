import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { approachSteps, industriesData, servicesData } from "@/data/content";
import { getAllInsights } from "@/lib/insights";
import { HeroVisual } from "@/components/HeroVisual";
import { ServiceIcon } from "@/components/ServiceIcon";
import { ConsultationButton } from "@/components/ConsultationButton";
import { PlatformEcosystem } from "@/components/PlatformEcosystem";
import { CtaBand } from "@/components/CtaBand";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  const recentInsights = getAllInsights().slice(0, 3);

  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[#E5E5E5] bg-white">
        <div
          aria-hidden="true"
          className="bg-pg-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,white_65%,transparent)]"
        />
        <div className="relative mx-auto max-w-6xl px-6 pb-20 pt-16 sm:pb-28 sm:pt-24 lg:pt-28">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2.5 border border-[#D4E4DD] bg-[#F2F7F5] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#047857]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#047857]" aria-hidden="true" />
                <span>Finance</span>
                <span className="text-[#047857]/35">/</span>
                <span>Technology</span>
                <span className="text-[#047857]/35">/</span>
                <span>Growth</span>
              </div>

              <h1 className="mt-7 font-display text-4xl font-semibold tracking-[-0.035em] text-[#0A0A0A] sm:text-5xl lg:text-[4rem] lg:leading-[1.02]">
                Move your business forward.
              </h1>

              <p className="mt-6 font-display text-lg font-medium tracking-[-0.015em] text-[#0A0A0A] sm:text-xl">
                Fractional CFO leadership, ERP systems, and AI automation for growing US businesses.
              </p>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#525252] sm:text-[1.0625rem]">
                Pacegro helps businesses build stronger financial foundations,
                modernize their operations and make smarter decisions.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <ConsultationButton variant="primary" className="px-6 py-3.5">
                  Schedule a Consultation
                </ConsultationButton>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-[2px] border border-[#0A0A0A]/20 bg-white px-5 py-3.5 text-sm font-medium text-[#0A0A0A] transition-colors hover:border-[#0A0A0A] hover:bg-[#FAFAFA]"
                >
                  Explore Our Services
                </Link>
              </div>
              <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] tracking-[0.04em] text-[#737373]">
                <span>No obligation · Call directly with leadership</span>
                <span aria-hidden="true" className="text-[#D4D4D4]">/</span>
                <Link
                  href="/contact#inquiry-form"
                  className="text-[#0A0A0A] underline decoration-[#047857]/50 underline-offset-4 transition-colors hover:text-[#047857]"
                >
                  Or send a quick message
                </Link>
              </p>
            </div>

            <div className="lg:col-span-6">
              <HeroVisual />
            </div>
          </div>
        </div>
      </section>

      {/* ARCHITECTURAL PILLAR BAND */}
      <section className="border-t-2 border-t-[#047857] border-b border-b-[#1F1F1F] bg-[#0A0A0A] text-white">
        <div className="mx-auto grid max-w-6xl divide-y divide-white/12 px-6 md:grid-cols-3 md:divide-x md:divide-y-0">
          {[
            {
              index: "01",
              title: "Finance",
              text: "Institutional-grade accounting, fractional CFO leadership, and disciplined cash forecasting.",
            },
            {
              index: "02",
              title: "Technology",
              text: "Modern ERP architecture, financial systems integration, and practical AI automation.",
            },
            {
              index: "03",
              title: "Growth",
              text: "Executive FP&A dashboards, margin intelligence, and scalable infrastructure built to compound.",
            },
          ].map((pillar) => (
            <div key={pillar.index} className="py-7 md:px-8 md:first:pl-0 md:last:pr-0">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#34D399]">
                  CORE PILLAR
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#047857]" aria-hidden="true" />
              </div>
              <h2 className="mt-2.5 font-display text-lg font-semibold text-white">
                {pillar.title}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-white/65">
                {pillar.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. SERVICES SECTION — SWISS 1PX HAIRLINE GRID */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#047857]">
                01 {"//"} SERVICES
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-[#0A0A0A] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.08]">
                Built for the next stage of your business.
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 border-b border-[#0A0A0A] pb-1 text-sm font-medium text-[#0A0A0A] transition-colors hover:border-[#047857] hover:text-[#047857]"
            >
              View full capabilities
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-px border border-[#E5E5E5] bg-[#E5E5E5] md:grid-cols-2 lg:grid-cols-3">
            {servicesData.map((service, idx) => (
              <Link
                key={service.id}
                href={`/services/${service.id}`}
                className="group relative flex flex-col justify-between bg-white p-8 transition-colors hover:bg-[#FAFAFA]"
              >
                {/* Razor emerald top hover rule */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-[#047857] transition-transform duration-200 group-hover:scale-x-100"
                />

                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] tracking-[0.14em] text-[#047857]">
                      0{idx + 1} · {service.category.toUpperCase()}
                    </span>
                    <div className="inline-flex h-9 w-9 items-center justify-center border border-[#D4E4DD] bg-[#F2F7F5] text-[#047857] transition-colors group-hover:border-[#047857] group-hover:bg-[#047857] group-hover:text-white">
                      <ServiceIcon name={service.icon} className="h-4 w-4" />
                    </div>
                  </div>

                  <h3 className="mt-7 font-display text-xl font-semibold text-[#0A0A0A]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#525252]">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-[#E5E5E5] pt-4 text-xs font-medium text-[#0A0A0A]">
                  <span>Explore capability</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#737373] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#0A0A0A]"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <PlatformEcosystem variant="featured" />

      {/* 3. OUR APPROACH SECTION — SUBTLE EMERALD-MIST FEATURE BAND */}
      <section className="border-y border-[#D4E4DD] bg-[#F2F7F5] py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#047857]">
                02 {"//"} OUR APPROACH
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-[#0A0A0A] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.08]">
                Clarity today. Growth tomorrow.
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[#525252] sm:text-base lg:col-span-5">
              A disciplined four-step operating cadence that connects financial
              rigor with modern systems—without disrupting your team.
            </p>
          </div>

          <div className="mt-14 grid gap-px border border-[#D4E4DD] bg-[#D4E4DD] md:grid-cols-2 lg:grid-cols-4">
            {approachSteps.map((step, idx) => (
              <div
                key={step.number}
                className="flex flex-col justify-between bg-white p-7"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-4">
                    <span className="font-display text-3xl font-semibold tracking-tight text-[#047857] tabular-nums">
                      {step.number}
                    </span>
                    <span
                      className={`h-2 w-2 ${
                        idx === 3 ? "rounded-full bg-[#047857]" : "bg-[#047857]/35"
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-6 font-display text-xl font-semibold text-[#0A0A0A]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-[#0A0A0A]/85">
                    {step.shortDescription}
                  </p>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-[#525252]">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. INDUSTRIES SECTION — ARCHITECTURAL EDITORIAL INDEX */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#047857]">
                03 {"//"} INDUSTRIES
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-[#0A0A0A] sm:text-4xl">
                Tailored to how modern businesses operate.
              </h2>
            </div>
            <Link
              href="/industries"
              className="inline-flex items-center gap-2 border-b border-[#0A0A0A] pb-1 text-sm font-medium text-[#0A0A0A] transition-colors hover:border-[#047857] hover:text-[#047857]"
            >
              Explore industry expertise
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 divide-y divide-[#E5E5E5] border-y border-[#E5E5E5]">
            {industriesData.map((industry, index) => (
              <Link
                key={industry.id}
                href={`/industries#${industry.id}`}
                className="group grid items-center gap-4 py-7 transition-colors hover:bg-[#FAFAFA] sm:px-4 md:grid-cols-12"
              >
                <div className="flex items-baseline gap-4 md:col-span-4">
                  <span className="font-mono text-xs font-medium text-[#047857] tabular-nums">
                    0{index + 1}
                  </span>
                  <h3 className="font-display text-xl font-semibold text-[#0A0A0A] transition-colors group-hover:text-[#047857]">
                    {industry.title}
                  </h3>
                </div>

                <p className="text-sm leading-relaxed text-[#525252] md:col-span-5">
                  {industry.summary}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-3 md:col-span-3 md:justify-end">
                  <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#525252]">
                    {industry.tag}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#737373] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#0A0A0A]"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. ABOUT SECTION — HIGH-CONTRAST OBSIDIAN EDITORIAL BAND */}
      <section className="relative overflow-hidden border-y border-[#1F1F1F] bg-[#0A0A0A] py-20 text-white sm:py-28">
        <div
          aria-hidden="true"
          className="bg-pg-grid-dark pointer-events-none absolute inset-0 opacity-60"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 top-1/4 h-96 w-96 rounded-full bg-[#047857]/20 blur-3xl"
        />
        {/* Subtle oversized PG hexagonal monogram watermark */}
        <Image
          src={`${basePath}/brand/pacegro-mark-white.png`}
          alt=""
          aria-hidden="true"
          width={398}
          height={519}
          unoptimized
          className="pointer-events-none absolute -left-24 top-1/2 hidden h-[420px] w-auto -translate-y-1/2 opacity-[0.045] select-none lg:block"
        />

        <div className="relative mx-auto max-w-6xl px-6">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#34D399]">
                04 {"//"} ABOUT PACEGRO
              </p>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]">
                More than accounting. A partner in progress.
              </h2>
              <p className="mt-6 text-base leading-relaxed text-white/80 sm:text-lg">
                Pacegro brings finance, technology and business strategy
                together to help companies operate smarter and grow with
                confidence.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-white/60">
                Traditional firms look in the rearview mirror. Software vendors
                sell tools without financial context. We bridge both—combining
                executive financial judgment with modern systems and practical
                automation.
              </p>

              <div className="mt-8">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 border-b border-white pb-1 text-sm font-medium text-white transition-colors hover:border-[#34D399] hover:text-[#34D399]"
                >
                  Learn more about our firm
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="divide-y divide-white/12 border border-white/12 bg-white/[0.02]">
                {[
                  {
                    pillar: "Finance",
                    subtitle: "Institutional rigor & decision clarity",
                    points: [
                      "Audit-ready operations & clean closes",
                      "Executive forecasting & cash discipline",
                    ],
                  },
                  {
                    pillar: "Technology",
                    subtitle: "Modern stack & pragmatic AI automation",
                    points: [
                      "Connected ERP, billing, and spend platforms",
                      "Automated workflows with clear controls",
                    ],
                  },
                  {
                    pillar: "Growth",
                    subtitle: "Scalable infrastructure built to compound",
                    points: [
                      "Unit economics & profitability intelligence",
                      "Strategic support through key milestones",
                    ],
                  },
                ].map((item, idx) => (
                  <div key={item.pillar} className="p-6 sm:p-7">
                    <div className="flex items-baseline justify-between gap-4">
                      <div>
                        <p className="font-display text-lg font-semibold text-white">
                          {item.pillar}
                        </p>
                        <p className="mt-0.5 text-xs text-white/55">
                          {item.subtitle}
                        </p>
                      </div>
                      <span className="font-mono text-xs text-[#34D399] tabular-nums">
                        0{idx + 1}
                      </span>
                    </div>
                    <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                      {item.points.map((pt) => (
                        <li
                          key={pt}
                          className="flex items-start gap-2 text-xs leading-relaxed text-white/75"
                        >
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#34D399]"
                            aria-hidden="true"
                          />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. LATEST INSIGHTS PREVIEW */}
      {recentInsights.length > 0 && (
        <section className="bg-white pt-20 sm:pt-28">
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#047857]">
                  05 {"//"} INSIGHTS
                </p>
                <h2 className="mt-3 font-display text-2xl font-semibold tracking-[-0.03em] text-[#0A0A0A] sm:text-3xl">
                  Perspectives on modern finance & technology.
                </h2>
              </div>
              <Link
                href="/insights"
                className="inline-flex items-center gap-2 border-b border-[#0A0A0A] pb-1 text-sm font-medium text-[#0A0A0A] transition-colors hover:border-[#047857] hover:text-[#047857]"
              >
                All insights
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-10 grid gap-px border border-[#E5E5E5] bg-[#E5E5E5] md:grid-cols-3">
              {recentInsights.map((post) => (
                <Link
                  key={post.slug}
                  href={`/insights/${post.slug}`}
                  className="group flex flex-col justify-between bg-white p-7 transition-colors hover:bg-[#FAFAFA]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#737373]">
                      <span className="text-[#047857]">{post.category}</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-[#0A0A0A] transition-colors group-hover:text-[#047857]">
                      {post.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#525252]">
                      {post.excerpt}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-[#E5E5E5] pt-4 font-mono text-[11px] text-[#737373]">
                    <span>{post.formattedDate}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-[#0A0A0A]"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. FINAL CALL TO ACTION */}
      <CtaBand />
    </>
  );
}
