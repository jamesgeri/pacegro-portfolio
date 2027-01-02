"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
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

type CalArgs = unknown[];

interface CalApi {
  (...args: CalArgs): void;
  loaded?: boolean;
  q?: CalArgs[];
  ns?: Record<string, CalApi>;
  config?: {
    forwardQueryParams?: boolean;
  };
}

declare global {
  interface Window {
    Cal?: CalApi;
  }
}

const CAL_EMBED_SCRIPT_SRC = "https://app.cal.com/embed/embed.js";
const CAL_NAMESPACE = "30min";
const CAL_CONTAINER_ID = "my-cal-inline-30min";

function getCalLink(bookingUrl: string): string {
  try {
    const parsed = new URL(bookingUrl);
    return parsed.pathname.replace(/^\/+|\/+$/g, "") || "pacegro/30min";
  } catch {
    return bookingUrl.replace(/^\/+|\/+$/g, "") || "pacegro/30min";
  }
}

function initCalInline(bookingUrl: string, onReady: () => void) {
  if (typeof window === "undefined") return;

  const calLink = getCalLink(bookingUrl);

  const enqueue = (api: CalApi, ar: CalArgs) => {
    if (!api.q) api.q = [];
    api.q.push(ar);
  };

  if (!window.Cal) {
    const calFn = function (...args: CalArgs) {
      const cal = window.Cal;
      if (!cal) return;

      if (!cal.loaded) {
        cal.ns = {};
        cal.q = cal.q || [];
        const script = document.createElement("script");
        script.src = CAL_EMBED_SCRIPT_SRC;
        script.async = true;
        document.head.appendChild(script);
        cal.loaded = true;
      }

      if (args[0] === "init") {
        const namespace = args[1];
        const nsApi = function (...nsArgs: CalArgs) {
          enqueue(nsApi, nsArgs);
        } as CalApi;
        nsApi.q = [];

        if (typeof namespace === "string") {
          cal.ns = cal.ns || {};
          cal.ns[namespace] = cal.ns[namespace] || nsApi;
          enqueue(cal.ns[namespace], args);
          enqueue(cal, ["initNamespace", namespace]);
        } else {
          enqueue(cal, args);
        }
        return;
      }

      enqueue(cal, args);
    } as CalApi;

    window.Cal = calFn;
  }

  const Cal = window.Cal;
  Cal("init", CAL_NAMESPACE, { origin: "https://app.cal.com" });
  Cal.config = Cal.config || {};
  Cal.config.forwardQueryParams = true;

  const ns = Cal.ns?.[CAL_NAMESPACE];
  if (!ns) return;

  ns("on", {
    action: "linkReady",
    callback: onReady,
  });

  ns("inline", {
    elementOrSelector: `#${CAL_CONTAINER_ID}`,
    config: { layout: "month_view", useSlotsViewOnSmallScreen: "true" },
    calLink,
  });

  ns("ui", {
    cssVarsPerTheme: {
      light: { "cal-brand": "#047857" },
      dark: { "cal-brand": "#e3e3e3" },
    },
    hideEventTypeDetails: false,
    layout: "month_view",
  });

  // Fallback: detect iframe load in case linkReady doesn't fire
  const container = document.getElementById(CAL_CONTAINER_ID);
  if (container) {
    const observer = new MutationObserver(() => {
      const iframe = container.querySelector("iframe");
      if (iframe) {
        iframe.addEventListener("load", () => {
          onReady();
          observer.disconnect();
        });
      }
    });
    observer.observe(container, { childList: true, subtree: true });
    setTimeout(() => {
      observer.disconnect();
      onReady();
    }, 8000);
  }
}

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
  const calInitializedRef = useRef(false);
  const [calReady, setCalReady] = useState(false);

  const bookingUrl = siteConfig.booking.url;
  const hasLiveBooking = Boolean(bookingUrl);

  const openBooking = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();

    if (hasLiveBooking && !calInitializedRef.current) {
      calInitializedRef.current = true;
      requestAnimationFrame(() => {
        initCalInline(bookingUrl, () => setCalReady(true));
      });
    }
  }, [bookingUrl, hasLiveBooking]);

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

  return (
    <BookingContext.Provider value={{ openBooking, closeBooking }}>
      {children}

      {/* Native modal <dialog>: no role="dialog" or aria-modal per modern-web-guidance */}
      <dialog
        ref={dialogRef}
        id="consultation-dialog"
        aria-labelledby="booking-dialog-title"
        closedby="any"
        data-cal-embed={hasLiveBooking ? "true" : undefined}
        className="overflow-hidden"
      >
        <div className="flex items-start justify-between border-b border-[#D4E4DD] bg-[#F2F7F5] px-6 py-5">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#047857]">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#047857]"
                aria-hidden="true"
              />
              PACEGRO {"//"} CONSULTATION
            </p>
            <h2
              id="booking-dialog-title"
              className="mt-1.5 font-display text-xl font-semibold text-[#0A0A0A]"
            >
              {siteConfig.booking.sessionTitle}
            </h2>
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

        <div
          className={
            hasLiveBooking
              ? "max-h-[calc(92vh-96px)] overflow-y-auto p-4 sm:p-6"
              : "p-6"
          }
        >
          {hasLiveBooking ? (
            <div className="space-y-4">
              <div className="relative min-h-[540px] w-full overflow-hidden border border-[#E5E5E5] bg-white">
                {!calReady && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-white px-6 text-center"
                  >
                    <span
                      aria-hidden="true"
                      className="h-8 w-8 animate-spin rounded-full border-2 border-[#D4E4DD] border-t-[#047857]"
                    />
                    <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#525252]">
                      Loading available times…
                    </p>
                    <p className="max-w-xs text-xs text-[#737373]">
                      Connecting to the live calendar. If it takes more than a
                      moment, use the direct link below.
                    </p>
                  </div>
                )}
                <div
                  id={CAL_CONTAINER_ID}
                  style={{ width: "100%", height: "100%", overflow: "scroll" }}
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-[#525252]">
                <span>Prefer to open the scheduler directly?</span>
                <a
                  href={bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[#0A0A0A] underline underline-offset-4 hover:text-[#047857]"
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
                  <Clock className="h-4 w-4 text-[#047857]" aria-hidden="true" />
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
                        className="mt-1 h-4 w-4 shrink-0 text-[#047857]"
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
            </div>
          )}
        </div>
      </dialog>
    </BookingContext.Provider>
  );
}
