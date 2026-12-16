"use client";

import { useState } from "react";
import { Check, Copy } from "@phosphor-icons/react";

interface CopyContactButtonProps {
  value: string;
  label: string;
}

export function CopyContactButton({ value, label }: CopyContactButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex h-11 items-center gap-2 rounded-[2px] border border-slate-mist bg-wood px-4 text-xs font-semibold uppercase tracking-[0.08em] text-washi transition-colors hover:border-ember hover:text-ember-bright"
      aria-label={`Copiar ${label}`}
    >
      {copied ? (
        <>
          <Check
            size={16}
            weight="regular"
            className="text-ember-bright"
            aria-hidden="true"
          />
          <span>Copiado: {value}</span>
        </>
      ) : (
        <>
          <Copy size={16} weight="regular" aria-hidden="true" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
