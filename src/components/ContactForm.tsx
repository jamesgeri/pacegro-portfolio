"use client";

import React, { useEffect, useRef, useState } from "react";
import { AlertCircle, ArrowRight, Check, Mail } from "lucide-react";
import { siteConfig } from "@/config/site";

type SubmitState = "idle" | "submitting" | "success" | "demo-ready" | "error";

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const announcerRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<SubmitState>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [mailtoHref, setMailtoHref] = useState("");

  // Sync aria-invalid, aria-describedby, and polite live region with :user-invalid
  // per modern-web-guidance (validate-input-after-interaction)
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const flagged = new WeakSet<Element>();
    const announced = new WeakSet<Element>();
    let announceTimer: ReturnType<typeof setTimeout> | undefined;
    let announcedField: Element | undefined;

    const linkError = (el: HTMLElement, shown: boolean) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute("aria-describedby") || "")
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
      else el.removeAttribute("aria-describedby");
    };

    const announceError = (el: HTMLElement) => {
      const errorId = el.dataset.error;
      const announcer = announcerRef.current;
      if (!errorId || !announcer) return;
      const errorEl = document.getElementById(errorId);
      if (!errorEl) return;
      const labelEl = form.querySelector(`label[for="${el.id}"]`);
      const labelText = labelEl ? `${labelEl.textContent?.trim()}: ` : "";
      clearTimeout(announceTimer);
      announcer.textContent = "";
      announcedField = el;
      announceTimer = setTimeout(() => {
        announcer.textContent = labelText + (errorEl.textContent?.trim() || "");
      }, 450);
    };

    const supportsUserInvalid =
      typeof CSS !== "undefined" && CSS.supports("selector(:user-invalid)");

    const syncAria = (target: EventTarget | null, announce = false) => {
      if (!(target instanceof HTMLElement)) return;
      if (!target.matches("input, select, textarea")) return;
      const control = target as
        | HTMLInputElement
        | HTMLSelectElement
        | HTMLTextAreaElement;

      const invalid = supportsUserInvalid
        ? control.matches(":user-invalid")
        : control.classList.contains("user-invalid-fallback");

      if (invalid) {
        if (announce && !announced.has(control)) {
          announceError(control);
          announced.add(control);
        }
        control.setAttribute("aria-invalid", "true");
        linkError(control, true);
        flagged.add(control);
      } else if (flagged.has(control) || control.getAttribute("aria-invalid") !== "true") {
        control.setAttribute("aria-invalid", "false");
        linkError(control, false);
        flagged.delete(control);
        announced.delete(control);
        if (announcedField === control && announcerRef.current) {
          clearTimeout(announceTimer);
          announcerRef.current.textContent = "";
        }
      }
    };

    form.querySelectorAll("input, select, textarea").forEach((el) => {
      if (el.getAttribute("type") !== "hidden") {
        el.setAttribute("aria-invalid", "false");
      }
    });

    const onBlur = (e: Event) => {
      if (!supportsUserInvalid && e.target instanceof HTMLElement && e.target.matches("input, select, textarea")) {
        const ctrl = e.target as HTMLInputElement;
        if (ctrl.value) {
          ctrl.classList.toggle("user-invalid-fallback", !ctrl.validity.valid);
          ctrl.classList.toggle("user-valid-fallback", ctrl.validity.valid);
        }
      }
      syncAria(e.target, true);
    };

    const onInput = (e: Event) => {
      if (!supportsUserInvalid && e.target instanceof HTMLElement && e.target.classList.contains("user-invalid-fallback")) {
        const ctrl = e.target as HTMLInputElement;
        ctrl.classList.toggle("user-invalid-fallback", !ctrl.validity.valid);
        ctrl.classList.toggle("user-valid-fallback", ctrl.validity.valid);
      }
      syncAria(e.target, false);
    };

    const onInvalid = (e: Event) => {
      if (e.target instanceof HTMLElement) {
        if (!supportsUserInvalid) {
          e.target.classList.add("user-invalid-fallback");
        }
        announced.add(e.target);
        syncAria(e.target, false);
      }
    };

    form.addEventListener("blur", onBlur, true);
    form.addEventListener("input", onInput, true);
    form.addEventListener("change", onBlur, true);
    form.addEventListener("invalid", onInvalid, true);

    return () => {
      clearTimeout(announceTimer);
      form.removeEventListener("blur", onBlur, true);
      form.removeEventListener("input", onInput, true);
      form.removeEventListener("change", onBlur, true);
      form.removeEventListener("invalid", onInvalid, true);
    };
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const company = String(formData.get("company") || "").trim();
    const focusArea = String(formData.get("focus") || "").trim();
    const message = String(formData.get("message") || "").trim();

    const subject = encodeURIComponent(`PACEGRO Inquiry — ${company || name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nCompany: ${company || "—"}\nArea of Interest: ${focusArea || "General Advisory"}\n\nMessage:\n${message}`
    );
    setMailtoHref(`mailto:${siteConfig.contactEmail}?subject=${subject}&body=${body}`);

    if (!siteConfig.contactForm.accessKey) {
      setStatus("demo-ready");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      formData.append("access_key", siteConfig.contactForm.accessKey);
      formData.append("subject", `New PACEGRO Inquiry from ${name}`);
      formData.append("from_name", "PACEGRO Website");

      const response = await fetch(siteConfig.contactForm.endpoint, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });
      const result = await response.json();

      if (response.ok && result.success) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
        setErrorMessage(
          result.message ||
            "We couldn't submit your inquiry right now. Please email us directly."
        );
      }
    } catch {
      setStatus("error");
      setErrorMessage(
        "A network error occurred while sending your message. Please try again or email us directly."
      );
    }
  }

  if (status === "success") {
    return (
      <div className="border border-[#0A0A0A] bg-white p-8">
        <div className="inline-flex h-10 w-10 items-center justify-center border border-[#0A0A0A] bg-[#0A0A0A] text-white">
          <Check className="h-5 w-5 text-[#34D399]" aria-hidden="true" />
        </div>
        <h3 className="mt-5 font-display text-xl font-semibold text-[#0A0A0A]">
          Message received.
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#525252]">
          Thank you for reaching out to Pacegro. A partner will review your note
          and respond within one business day.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-[2px] border border-[#0A0A0A]/25 px-4 py-2.5 text-sm font-medium text-[#0A0A0A] transition-colors hover:border-[#0A0A0A] hover:bg-[#FAFAFA]"
        >
          Send another message
        </button>
      </div>
    );
  }

  if (status === "demo-ready") {
    return (
      <div className="border border-[#0A0A0A] bg-white p-8">
        <div className="inline-flex h-10 w-10 items-center justify-center border border-[#0A0A0A] bg-[#0A0A0A] text-white">
          <Check className="h-5 w-5 text-[#34D399]" aria-hidden="true" />
        </div>
        <h3 className="mt-5 font-display text-xl font-semibold text-[#0A0A0A]">
          Your inquiry is ready to send.
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#525252]">
          Direct inbox delivery activates automatically once you add your free
          Web3Forms key in{" "}
          <code className="bg-[#F6F6F7] px-1.5 py-0.5 font-mono text-xs text-[#0A0A0A]">
            NEXT_PUBLIC_WEB3FORMS_KEY
          </code>
          . Send your pre-filled inquiry right now in one click:
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={mailtoHref}
            className="inline-flex items-center gap-2 rounded-[2px] bg-[#0A0A0A] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#262626]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Open Pre-Filled Email
          </a>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="inline-flex cursor-pointer items-center rounded-[2px] border border-[#0A0A0A]/25 px-4 py-2.5 text-sm font-medium text-[#0A0A0A] transition-colors hover:border-[#0A0A0A] hover:bg-[#FAFAFA]"
          >
            Back to form
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      id="inquiry-form"
      onSubmit={handleSubmit}
      noValidate
      className="border border-[#E5E5E5] bg-white p-6 sm:p-10"
    >
      <div ref={announcerRef} aria-live="polite" className="visually-hidden" />

      <input
        type="checkbox"
        name="botcheck"
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <div className="mb-8 border-b border-[#E5E5E5] pb-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#047857]">
          DIRECT INQUIRY
        </p>
        <h2 className="mt-2 font-display text-2xl font-semibold text-[#0A0A0A]">
          Send us a message
        </h2>
        <p className="mt-1.5 text-sm text-[#525252]">
          Share where your business is headed and how we can help. We reply
          within one business day.
        </p>
      </div>

      {status === "error" && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-2.5 border border-[#B91C1C]/30 bg-[#FEF2F2] px-4 py-3 text-sm text-[#B91C1C]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{errorMessage}</span>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-medium text-[#0A0A0A]"
          >
            Full name <span className="text-[#057A55]">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            minLength={2}
            autoComplete="name"
            placeholder="Jordan Taylor"
            data-error="contact-name-error"
            className="pg-input mt-1.5"
          />
          <div id="contact-name-error" className="pg-error-msg">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Error: Please enter your full name.</span>
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-medium text-[#0A0A0A]"
          >
            Work email <span className="text-[#057A55]">*</span>
          </label>
          <span
            id="contact-email-hint"
            className="mt-0.5 block font-mono text-[11px] text-[#737373]"
          >
            Format: name@company.com
          </span>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="jordan@company.com"
            aria-describedby="contact-email-hint"
            data-error="contact-email-error"
            className="pg-input mt-1.5"
          />
          <div id="contact-email-error" className="pg-error-msg">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Error: Enter a valid email address such as name@company.com.</span>
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-company"
            className="block text-sm font-medium text-[#0A0A0A]"
          >
            Company
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            autoComplete="organization"
            placeholder="Acme Holdings"
            className="pg-input mt-1.5"
          />
        </div>

        <div>
          <label
            htmlFor="contact-focus"
            className="block text-sm font-medium text-[#0A0A0A]"
          >
            Primary focus
          </label>
          <select
            id="contact-focus"
            name="focus"
            defaultValue=""
            className="pg-input mt-1.5"
          >
            <option value="">Select an area…</option>
            <option value="Accounting & Financial Operations">
              Accounting & Financial Operations
            </option>
            <option value="Fractional CFO & Advisory">
              Fractional CFO & Advisory
            </option>
            <option value="Financial Systems Implementation">
              Financial Systems Implementation
            </option>
            <option value="AI & Business Automation">
              AI & Business Automation
            </option>
            <option value="Financial Planning & Analysis">
              Financial Planning & Analysis
            </option>
            <option value="Business Growth & Strategy">
              Business Growth & Strategy
            </option>
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-message"
          className="block text-sm font-medium text-[#0A0A0A]"
        >
          How can we help? <span className="text-[#057A55]">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          minLength={10}
          rows={4}
          placeholder="Share a brief overview of your business, current financial stack, or goals for the next 6–12 months."
          data-error="contact-message-error"
          className="pg-input mt-1.5 resize-y"
        />
        <div id="contact-message-error" className="pg-error-msg">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Error: Please share at least a brief sentence (10+ characters).</span>
        </div>
      </div>

      <div className="mt-7 flex flex-col gap-4 border-t border-[#E5E5E5] pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#737373]">
          Spam protected · Strictly confidential
        </p>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-[2px] bg-[#047857] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#065F46] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting" ? "Sending…" : "Send Message"}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
