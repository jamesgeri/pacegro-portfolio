import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ArrowUpRight } from "lucide-react";
import { getAllInsights, getInsightBySlug, getInsightSlugs } from "@/lib/insights";
import { CtaBand } from "@/components/CtaBand";

export function generateStaticParams() {
  return getInsightSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getInsightBySlug(slug);
  if (!post) return { title: "Article Not Found" };

  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: `/insights/${slug}/`,
    },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      images: ["/brand/pacegro-og.png"],
    },
  };
}

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getInsightBySlug(slug);

  if (!post) {
    notFound();
  }

  const baseUrl = siteConfig.url.replace(/\/$/, "");
  const relatedPosts = getAllInsights()
    .filter((item) => item.slug !== post.slug)
    .slice(0, 2);
  const articleJsonLd = {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: {
      "@type": "Organization",
      name: post.author,
      url: baseUrl,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.wordmark,
      url: baseUrl,
    },
    image: `${baseUrl}/brand/pacegro-og.png`,
    mainEntityOfPage: `${baseUrl}/insights/${post.slug}/`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <article className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-6">
          <Link
            href="/insights"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-[#737373] transition-colors hover:text-[#0A0A0A]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Insights
          </Link>

          <header className="mt-8 border-b border-[#E5E5E5] pb-8">
            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.12em]">
              <span className="border border-[#D4E4DD] bg-[#F2F7F5] px-2.5 py-0.5 text-[#047857]">
                {post.category}
              </span>
              <span className="text-[#737373]">{post.formattedDate}</span>
              <span className="text-[#D4D4D4]" aria-hidden="true">
                /
              </span>
              <span className="text-[#737373]">{post.readTime}</span>
            </div>

            <h1 className="mt-6 font-display text-3xl font-semibold tracking-[-0.03em] text-[#0A0A0A] sm:text-4xl sm:leading-[1.12]">
              {post.title}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-[#525252] sm:text-lg">
              {post.excerpt}
            </p>

            <p className="mt-5 font-mono text-xs text-[#737373]">
              BY <span className="text-[#0A0A0A]">{post.author.toUpperCase()}</span>
            </p>
          </header>

          <div
            className="pg-prose mt-10"
            dangerouslySetInnerHTML={{ __html: post.contentHtml }}
          />
        </div>
      </article>
      </article>
      {relatedPosts.length > 0 && (
        <section className="border-t border-[#E5E5E5] bg-[#FAFAFA] py-14 sm:py-16">
          <div className="mx-auto max-w-3xl px-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#047857]">
              READ NEXT
            </p>
            <div className="mt-6 grid gap-px border border-[#E5E5E5] bg-[#E5E5E5] sm:grid-cols-2">
              {relatedPosts.map((related) => (
                <Link
                  key={related.slug}
                  href={`/insights/${related.slug}`}
                  className="group flex flex-col justify-between bg-white p-6 transition-colors hover:bg-[#FAFAFA]"
                >
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#047857]">
                      {related.category} · {related.readTime}
                    </span>
                    <h2 className="mt-3 font-display text-lg font-semibold leading-snug text-[#0A0A0A] transition-colors group-hover:text-[#047857]">
                      {related.title}
                    </h2>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1 font-mono text-[11px] text-[#525252] group-hover:text-[#047857]">
                    Read article
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand
        heading="Putting these ideas into practice?"
        description="Schedule a consultation with Pacegro to evaluate your financial systems, reporting cadence, and automation roadmap."
      />
    </>
  );
}
