import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  alternates: {
    canonical: "/privacy/",
  },
  description:
    "How Pacegro collects, uses, and protects information submitted through pacegro.com.",
};

const sections = [
  {
    number: "01",
    title: "Overview",
    body: [
      `This Privacy Policy explains how ${siteConfig.wordmark} ("Pacegro," "we," "our," or "us") collects, uses, and protects information when you visit ${siteConfig.url}, submit an inquiry, or schedule a consultation.`,
      "By using this website, you agree to the practices described below. We do not sell, rent, or trade your personal information.",
    ],
  },
  {
    number: "02",
    title: "Information We Collect",
    body: [
      "Contact Form Inquiries: When you submit the Direct Inquiry form, we collect the details you enter—such as your name, work email address, company name, selected area of focus, and message.",
      "Consultation Scheduling: When you book a discovery call through our embedded scheduler, you provide your name, email address, selected time slot, and any optional notes you choose to share.",
      "Direct Email & Basic Hosting Data: If you email us directly, we receive your email address and message content. Like most websites, our static hosting provider (GitHub Pages) may automatically log standard technical metadata such as IP address, browser type, and referring page for security and reliability.",
    ],
  },
  {
    number: "03",
    title: "How We Use Information",
    body: [
      "To respond to your inquiries and evaluate how Pacegro can support your business.",
      "To schedule, confirm, and conduct discovery consultations and follow-up communications.",
      "To protect our website from spam, abuse, and security incidents.",
      "To understand overall site usage and improve our content and services (only when analytics are enabled).",
    ],
  },
  {
    number: "04",
    title: "Third-Party Services",
    body: [
      "We rely on trusted third-party providers to operate this website without storing sensitive data in a custom backend database:",
      "Web3Forms — processes and forwards Contact Form submissions directly to our business email inbox and filters automated spam.",
      "Cal.com — powers our embedded consultation booking calendar and sends calendar invitations and meeting confirmations (which may generate a video meeting link such as Google Meet).",
      "GitHub Pages — hosts and delivers this static website over HTTPS.",
      "Analytics (Optional) — if Google Analytics is enabled, it may set cookies or use similar technologies to measure aggregated traffic patterns. You can limit or block cookies through your browser settings.",
      "External Links — our site links to external websites such as LinkedIn. We are not responsible for the privacy practices or content of third-party sites.",
    ],
  },
  {
    number: "05",
    title: "Data Retention & Security",
    body: [
      "We retain inquiry and scheduling information only as long as necessary to respond to your request, maintain active business communications, or comply with applicable legal obligations.",
      "All traffic to this website is transmitted over encrypted HTTPS connections. While no method of online transmission is completely risk-free, we limit the data we collect to what is necessary to communicate with you.",
    ],
  },
  {
    number: "06",
    title: "Your Choices & Contact",
    body: [
      `You may request access to, correction of, or deletion of personal information you have submitted to Pacegro at any time by emailing us at ${siteConfig.contactEmail}.`,
      "If we update this Privacy Policy, we will post the revised version on this page with an updated effective date.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <article className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-[#737373] transition-colors hover:text-[#0A0A0A]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to Home
        </Link>

        <header className="mt-8 border-b border-[#E5E5E5] pb-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#047857]">
            PACEGRO {"//"} LEGAL
          </p>
          <h1 className="mt-4 font-display text-3xl font-semibold tracking-[-0.03em] text-[#0A0A0A] sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-3 font-mono text-xs text-[#737373]">
            EFFECTIVE DATE: <span className="text-[#0A0A0A]">JANUARY 1, 2027</span>
          </p>
        </header>

        <div className="mt-10 space-y-10">
          {sections.map((section) => (
            <section
              key={section.number}
              className="border-b border-[#E5E5E5] pb-8 last:border-b-0 last:pb-0"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#047857] tabular-nums">
                {section.number}
              </p>
              <h2 className="mt-2 font-display text-xl font-semibold text-[#0A0A0A]">
                {section.title}
              </h2>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#525252] sm:text-[0.95rem]">
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-12 border border-[#D4E4DD] bg-[#F2F7F5] p-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#047857]">
            Questions
          </p>
          <p className="mt-2 text-sm leading-relaxed text-[#525252]">
            For any privacy-related questions or requests, contact{" "}
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="font-medium text-[#0A0A0A] underline underline-offset-4 hover:text-[#047857]"
            >
              {siteConfig.contactEmail}
            </a>
            .
          </p>
        </div>
      </div>
    </article>
  );
}
