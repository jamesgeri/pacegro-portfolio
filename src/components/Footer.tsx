"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Logo } from "./Logo";
import { useBooking } from "./BookingProvider";

export function Footer() {
  const { openBooking } = useBooking();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t-2 border-[#047857] bg-[#0A0A0A] text-white">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand column */}
          <div className="md:col-span-5">
            <Link href="/" aria-label="PACEGRO Home" className="inline-block">
              <Logo inverted />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/65">
              Financial advisory and technology consulting built to help modern
              businesses strengthen financial performance, streamline
              operations, and achieve sustainable growth.
            </p>
            <div className="mt-6 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-white/55">
              <span>Finance</span>
              <span className="h-1 w-1 rounded-full bg-[#057A55]" aria-hidden="true" />
              <span>Technology</span>
              <span className="h-1 w-1 rounded-full bg-[#057A55]" aria-hidden="true" />
              <span>Growth</span>
            </div>
          </div>

          {/* Navigation column */}
          <div className="md:col-span-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/45">
              Firm
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services column */}
          <div className="md:col-span-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/45">
              Capabilities
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li>
                <Link
                  href="/services#accounting-financial-operations"
                  className="transition-colors hover:text-white"
                >
                  Accounting & Financial Ops
                </Link>
              </li>
              <li>
                <Link
                  href="/services#fractional-cfo-advisory"
                  className="transition-colors hover:text-white"
                >
                  Fractional CFO & Advisory
                </Link>
              </li>
              <li>
                <Link
                  href="/services#financial-systems-implementation"
                  className="transition-colors hover:text-white"
                >
                  Financial Systems & ERP
                </Link>
              </li>
              <li>
                <Link
                  href="/services#ai-business-automation"
                  className="transition-colors hover:text-white"
                >
                  AI & Business Automation
                </Link>
              </li>
              <li>
                <Link
                  href="/services#financial-planning-analysis"
                  className="transition-colors hover:text-white"
                >
                  FP&A & Performance Dashboards
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect column */}
          <div className="md:col-span-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/45">
              Connect
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li>
                <button
                  type="button"
                  onClick={openBooking}
                  className="inline-flex cursor-pointer items-center gap-1 font-medium text-[#34D399] transition-colors hover:text-white"
                >
                  Schedule a Call
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  className="transition-colors hover:text-white"
                >
                  {siteConfig.contactEmail}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 font-mono text-[11px] tracking-[0.06em] text-white/45 sm:flex-row sm:items-center">
          <p>© {currentYear} {siteConfig.wordmark}. ALL RIGHTS RESERVED.</p>
          <p>{siteConfig.location}</p>
        </div>
      </div>
    </footer>
  );
}
