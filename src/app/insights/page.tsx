import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getAllInsights } from "@/lib/insights";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Insights",
  alternates: {
    canonical: "/insights/",
  },
  description:
    "Practical frameworks and essays from Pacegro on financial operations, fractional CFO leadership, ERP systems, and AI business automation.",
};

export default function InsightsPage() {
  const posts = getAllInsights();

  return (
    <>
      <section className="relative border-b border-[#E5E5E5] bg-white py-16 sm:py-24">
        <div
          aria-hidden="true"
          className="bg-pg-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,white_60%,transparent)]"
        />
        <div className="relative mx-auto max-w-6xl px-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#047857]">
            PACEGRO {"//"} INSIGHTS
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-[-0.035em] text-[#0A0A0A] sm:text-5xl">
            Perspectives on finance, systems, and sustainable growth.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#525252] sm:text-lg">
            Actionable guides for founders, CEOs, and finance leaders modernizing
            their operations.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-px border border-[#E5E5E5] bg-[#E5E5E5] md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/insights/${post.slug}`}
                className="group relative flex flex-col justify-between bg-white p-8 transition-colors hover:bg-[#FAFAFA] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#047857]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-[#047857] transition-transform duration-200 group-hover:scale-x-100"
                />

                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.1em]">
                    <span className="text-[#047857]">{post.category}</span>
                    <span className="text-[#737373]">{post.readTime}</span>
                  </div>

                  <h2 className="mt-5 font-display text-xl font-semibold leading-snug text-[#0A0A0A] transition-colors group-hover:text-[#047857]">
                    {post.title}
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-[#525252]">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-[#E5E5E5] pt-4 text-xs">
                  <span className="font-mono text-[11px] text-[#737373]">
                    {post.formattedDate}
                  </span>
                  <span className="inline-flex items-center gap-1 font-medium text-[#0A0A0A] transition-colors group-hover:text-[#047857]">
                    Read
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        heading="Want tailored advice for your business?"
        description="Book a 30-minute consultation to discuss how these frameworks apply to your financial operations and growth roadmap."
      />
    </>
  );
}
