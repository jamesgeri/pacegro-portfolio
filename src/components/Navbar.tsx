"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Logo } from "./Logo";
import { useBooking } from "./BookingProvider";

export function Navbar() {
  const pathname = usePathname();
  const { openBooking } = useBooking();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    const cleanPath = pathname.replace(/\/$/, "") || "/";
    const cleanHref = href.replace(/\/$/, "") || "/";
    if (cleanHref === "/") return cleanPath === "/";
    return cleanPath === cleanHref || cleanPath.startsWith(`${cleanHref}/`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5E5E5] bg-white/92 backdrop-blur-md">
      <div className="mx-auto flex h-[74px] max-w-6xl items-center justify-between px-6">
        <Link
          href="/"
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A]"
          aria-label="PACEGRO Home"
        >
          <Logo animated />
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden h-full items-center gap-1 md:flex">
          {siteConfig.nav.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative flex h-full items-center px-3.5 text-sm font-medium transition-colors ${
                  active
                    ? "text-[#0A0A0A]"
                    : "text-[#525252] hover:text-[#0A0A0A]"
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-3.5 right-3.5 h-[2px] bg-[#047857]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center md:flex">
          <button
            type="button"
            onClick={openBooking}
            className="inline-flex cursor-pointer items-center gap-2 rounded-[2px] bg-[#047857] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#065F46] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#047857]"
          >
            Let’s Talk
            <ArrowUpRight className="h-4 w-4 text-white/85" aria-hidden="true" />
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-[#E5E5E5] bg-white text-[#0A0A0A] md:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[#E5E5E5] bg-white px-6 pb-6 pt-4 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#E5E5E5]">
            {siteConfig.nav.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`py-3 text-base font-medium transition-colors ${
                    active ? "text-[#0A0A0A]" : "text-[#525252] hover:text-[#0A0A0A]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-5">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openBooking();
              }}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-[2px] bg-[#047857] px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-[#065F46]"
            >
              Let’s Talk
              <ArrowUpRight className="h-4 w-4 text-white/85" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
