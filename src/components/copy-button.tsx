"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

/** Botón redondo que copia un texto al portapapeles y lo confirma. */
export function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* el portapapeles puede no estar disponible */
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={label}
      title={copied ? "¡Copiado!" : label}
      className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-cobalt/8 text-cobalt transition hover:bg-cobalt/15 focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
    >
      {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
      <span className="sr-only" aria-live="polite">
        {copied ? "Copiado" : ""}
      </span>
    </button>
  );
}
