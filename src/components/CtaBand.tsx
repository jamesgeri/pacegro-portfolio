"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useBooking } from "./BookingProvider";

interface CtaBandProps {
  heading?: string;
  description?: string;
  buttonLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}

export function CtaBand({
  heading = "Your next stage starts here.",
  description = "Let’s build a stronger, smarter and more scalable business.",
  buttonLabel = "Schedule a Consultation",
  secondaryHref = "/contact#inquiry-form",
  secondaryLabel = "Send a Message",
}: CtaBandProps) {
  const { openBooking } = useBooking();

  return (
    <section className="border-t border-[#E5E5E5] bg-white px-6 py-20 sm:py-24">
      <div className="relative mx-auto max-w-6xl overflow-hidden border border-[#0A0A0A] border-t-[3px] border-t-[#047857] bg-[#0A0A0A] px-8 py-14 text-white sm:px-14 sm:py-20">
        {/* Crisp architectural hairline grid on obsidian */}
        <div
          aria-hidden="true"
          className="bg-pg-grid-dark pointer-events-none absolute inset-0"
        />

        {/* Deep architectural emerald ambient wash */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#047857]/30 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-[#047857]/15 blur-3xl"
        />

        {/* Isometric hex linework accent */}
        <svg
          aria-hidden="true"
          viewBox="0 0 280 280"
          className="pointer-events-none absolute -bottom-16 -right-12 h-72 w-72 opacity-25"
        >
          <polygon
            points="140,16 248,78 248,202 140,264 32,202 32,78"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.5"
          />
          <polygon
            points="140,54 214,97 214,183 140,226 66,183 66,97"
            fill="none"
            stroke="#34D399"
            strokeWidth="1.2"
          />
          <line x1="32" y1="202" x2="248" y2="78" stroke="#34D399" strokeWidth="2.2" />
        </svg>

        <div className="relative flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#34D399]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" aria-hidden="true" />
              Finance · Technology · Growth
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[3rem] lg:leading-[1.06]">
              {heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/75 sm:text-lg">
              {description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={openBooking}
              className="inline-flex cursor-pointer items-center gap-2.5 rounded-[2px] bg-[#047857] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#059669] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {buttonLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            {secondaryHref && secondaryLabel && (
              <Link
                href={secondaryHref}
                className="inline-flex items-center gap-2 rounded-[2px] border border-white/25 px-5 py-3.5 text-sm font-medium text-white transition-colors hover:border-[#34D399] hover:text-[#34D399]"
              >
                {secondaryLabel}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
