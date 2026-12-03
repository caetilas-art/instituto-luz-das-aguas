"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function PixCopy({ pix }: { pix: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(pix);
    } catch {
      const el = document.createElement("textarea");
      el.value = pix;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      el.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <code className="rounded-xl border border-dashed border-ouro/60 bg-creme px-5 py-3 whitespace-nowrap font-sans text-lg font-semibold tracking-wide text-terra sm:text-xl">
        {pix}
      </code>
      <button
        type="button"
        onClick={copy}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-ouro-escuro px-6 py-3 font-semibold text-creme transition-colors hover:bg-terra"
      >
        {copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
        {copied ? "Chave copiada!" : "Copiar chave PIX"}
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? "Chave PIX copiada para a área de transferência" : ""}
      </span>
    </div>
  );
}
