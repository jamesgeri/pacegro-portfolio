"use client";

import React, { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers / restricted clipboard contexts
      const input = document.createElement("input");
      input.value = email;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? "Email copied" : `Copy ${email}`}
      className="ml-auto inline-flex cursor-pointer items-center gap-1 rounded-[2px] border border-[#E5E5E5] bg-[#FAFAFA] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[#525252] transition-colors hover:border-[#047857] hover:text-[#047857]"
    >
      {copied ? (
        <>
          <Check className="h-3 w-3 text-[#047857]" aria-hidden="true" />
          Copied
        </>
      ) : (
        <>
          <Copy className="h-3 w-3" aria-hidden="true" />
          Copy
        </>
      )}
    </button>
  );
}
