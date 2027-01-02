import type { Metadata } from "next";
import { ArrowUpRight, Calendar, Check, Mail, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ContactForm } from "@/components/ContactForm";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { ConsultationButton } from "@/components/ConsultationButton";

export const metadata: Metadata = {
  title: "Contact",
  alternates: {
    canonical: "/contact/",
  },
  description:
    "Schedule a consultation or send a message to Pacegro to discuss financial advisory, systems implementation, or business automation.",
};

export default function ContactPage() {
  return (
    <>
      <section className="relative border-b border-[#E5E5E5] bg-white py-10 sm:py-14">
        <div
          aria-hidden="true"
          className="bg-pg-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,white_60%,transparent)]"
        />
        <div className="relative mx-auto max-w-6xl px-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#047857]">
            PACEGRO {"//"} CONTACT
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-3xl font-semibold tracking-[-0.035em] text-[#0A0A0A] sm:text-4xl">
            Let’s build a stronger, smarter and more scalable business.
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#525252] sm:text-lg">
            Schedule a 30-minute consultation with James Geri directly, or send us a
            note with a bit of context on your company and goals.
          </p>
        </div>
      </section>

      <section className="bg-[#F2F7F5] py-10 sm:py-14">
        <div className="mx-auto mb-6 max-w-6xl px-6">
          <div className="grid gap-px border border-[#D4E4DD] bg-[#D4E4DD] sm:grid-cols-3">
            {[
              { step: "01", title: "Book or send a note", text: "Choose a time directly or share quick context below." },
              { step: "02", title: "30-min consultation", text: "Speak directly with James—no sales handoffs." },
              { step: "03", title: "Clear scope & next steps", text: "Leave with practical priorities and transparent options." },
            ].map((item) => (
              <div key={item.step} className="bg-white px-5 py-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#047857] tabular-nums">
                  {item.step} {"//"} {item.title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#525252]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Left column: Consultation Card + Direct Contact */}
            <div className="space-y-6 lg:col-span-5">
              <div className="border border-[#0A0A0A] border-t-[3px] border-t-[#047857] bg-[#0A0A0A] p-8 text-white">
                <div className="inline-flex h-10 w-10 items-center justify-center border border-[#34D399]/30 bg-[#047857]/25 text-white">
                  <Calendar className="h-4 w-4 text-[#34D399]" aria-hidden="true" />
                </div>
                <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-[#34D399]">
                  EXECUTIVE DISCOVERY
                </p>
                <h2 className="mt-2 font-display text-xl font-semibold">
                  {siteConfig.booking.sessionTitle}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  The fastest way to see if Pacegro is the right partner for
                  your business.
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-white/12 pt-5">
                  {siteConfig.booking.sessionDetails.map((detail) => (
                    <li
                      key={detail}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-white/75"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#047857]"
                        aria-hidden="true"
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7">
                  <ConsultationButton variant="inverted" className="w-full">
                    Schedule a Consultation
                  </ConsultationButton>
                </div>
              </div>

              <div className="border border-[#E5E5E5] bg-white p-6">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#737373]">
                  Direct Details
                </h3>
                <ul className="mt-4 space-y-3.5 text-sm text-[#525252]">
                  <li className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-[#047857]" aria-hidden="true" />
                    <a
                      href={`mailto:${siteConfig.contactEmail}`}
                      className="font-medium text-[#0A0A0A] underline-offset-4 hover:underline"
                    >
                      {siteConfig.contactEmail}
                    </a>
                    <CopyEmailButton email={siteConfig.contactEmail} />
                  </li>
                  <li className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 text-[#737373]" aria-hidden="true" />
                    <span>{siteConfig.location}</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <ArrowUpRight className="h-4 w-4 text-[#047857]" aria-hidden="true" />
                    <a
                      href={siteConfig.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#0A0A0A] underline-offset-4 hover:underline"
                    >
                      linkedin.com/company/pacegro
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right column: Native-validated Web3Forms Contact Form */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
