"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
} from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Check,
  Clock,
  ExternalLink,
  Mail,
  X,
} from "lucide-react";
import { siteConfig } from "@/config/site";

interface BookingContextValue {
  openBooking: () => void;
  closeBooking: () => void;
}

const BookingContext = createContext<BookingContextValue>({
  openBooking: () => {},
  closeBooking: () => {},
});

export function useBooking() {
  return useContext(BookingContext);
}

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const openBooking = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
  }, []);

  const closeBooking = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || !dialog.open) return;
    dialog.close();
  }, []);

  // Light-dismiss fallback for browsers without native <dialog closedby="any">
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
    };
    dialog.addEventListener("close", handleClose);

    if ("closedBy" in HTMLDialogElement.prototype) {
      return () => {
        dialog.removeEventListener("close", handleClose);
      };
    }

    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);

    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  const bookingUrl = siteConfig.booking.url;
  const hasLiveBooking = Boolean(bookingUrl);

  return (
    <BookingContext.Provider value={{ openBooking, closeBooking }}>
      {children}

      {/* Native modal <dialog>: no role="dialog" or aria-modal per modern-web-guidance */}
      <dialog
        ref={dialogRef}
        id="consultation-dialog"
        aria-labelledby="booking-dialog-title"
        closedby="any"
        className="overflow-hidden"
      >
        <div className="flex items-start justify-between border-b border-[#D4E4DD] bg-[#F2F7F5] px-6 py-5">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#047857]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#047857]" aria-hidden="true" />
              PACEGRO {"//"} CONSULTATION
            </p>
            <h1
              id="booking-dialog-title"
              className="mt-1.5 font-display text-xl font-semibold text-[#0A0A0A]"
            >
              {siteConfig.booking.sessionTitle}
            </h1>
          </div>
          <button
            type="button"
            onClick={closeBooking}
            aria-label="Close consultation dialog"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[2px] border border-transparent text-[#525252] transition-colors hover:border-[#E5E5E5] hover:bg-white hover:text-[#0A0A0A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6">
          {hasLiveBooking ? (
            <div className="space-y-4">
              <div className="overflow-hidden border border-[#E5E5E5] bg-[#FAFAFA]">
                <iframe
                  src={`${bookingUrl}?embed=true&layout=month_view`}
                  title="Schedule a Consultation with Pacegro"
                  className="h-[460px] w-full border-0"
                  loading="lazy"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-[#525252]">
                <span>Prefer to open the scheduler directly?</span>
                <a
                  href={bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[#0A0A0A] underline underline-offset-4 hover:text-[#057A55]"
                >
                  Open in {siteConfig.booking.provider}
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-4 border border-[#E5E5E5] bg-[#FAFAFA] px-4 py-3.5 text-sm text-[#525252]">
                <span className="inline-flex items-center gap-2 font-medium text-[#0A0A0A]">
                  <Clock className="h-4 w-4 text-[#057A55]" aria-hidden="true" />
                  30 minutes · Video call
                </span>
                <span className="text-[#D4D4D4]" aria-hidden="true">
                  /
                </span>
                <span className="inline-flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-[#525252]" aria-hidden="true" />
                  No obligation · Leadership advisory partner
                </span>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#737373]">
                  Agenda
                </p>
                <ul className="mt-3 space-y-2.5">
                  {siteConfig.booking.sessionDetails.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#525252]"
                    >
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-[#057A55]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-3 border-t border-[#E5E5E5] pt-5 sm:flex-row">
                <Link
                  href="/contact#inquiry-form"
                  onClick={closeBooking}
                  autoFocus
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-[2px] bg-[#047857] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#065F46] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#047857]"
                >
                  Request a Time via Inquiry Form
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={`mailto:${siteConfig.contactEmail}?subject=Consultation%20Request%20%E2%80%94%20PACEGRO`}
                  className="inline-flex items-center justify-center gap-2 rounded-[2px] border border-[#0A0A0A]/20 bg-white px-4 py-3 text-sm font-medium text-[#0A0A0A] transition-colors hover:border-[#0A0A0A] hover:bg-[#FAFAFA]"
                >
                  <Mail className="h-4 w-4 text-[#525252]" aria-hidden="true" />
                  Email Directly
                </a>
              </div>

              <p className="font-mono text-[11px] leading-relaxed text-[#737373]">
                Live scheduler ready: set{" "}
                <code className="bg-[#F6F6F7] px-1.5 py-0.5 text-[#0A0A0A]">
                  NEXT_PUBLIC_CAL_URL
                </code>{" "}
                with your Cal.com or Calendly link to embed instant booking here.
              </p>
            </div>
          )}
        </div>
      </dialog>
    </BookingContext.Provider>
  );
}
