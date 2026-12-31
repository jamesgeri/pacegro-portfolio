"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { useBooking } from "./BookingProvider";

export function ConsultationButton({
  children = "Schedule a Consultation",
  variant = "primary",
  className = "",
}: {
  children?: React.ReactNode;
  variant?: "primary" | "inverted" | "outline";
  className?: string;
}) {
  const { openBooking } = useBooking();

  const variantClasses =
    variant === "inverted"
      ? "bg-[#047857] text-white hover:bg-[#059669] focus-visible:outline-white"
      : variant === "outline"
        ? "border border-[#0A0A0A]/20 bg-white text-[#0A0A0A] hover:border-[#047857] hover:bg-[#F2F7F5] hover:text-[#047857] focus-visible:outline-[#047857]"
        : "bg-[#047857] text-white hover:bg-[#065F46] focus-visible:outline-[#047857]";

  return (
    <button
      type="button"
      onClick={openBooking}
      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-[2px] px-5 py-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${variantClasses} ${className}`}
    >
      {children}
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}
