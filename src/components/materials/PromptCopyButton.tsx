"use client";

import React, { useState } from "react";
import { Check, Copy } from "lucide-react";
import { useToast } from "@/components/ui/Toast";

export function PromptCopyButton({ promptText }: { promptText: string }) {
  const [copied, setCopied] = useState(false);
  const { pushToast } = useToast();

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(promptText);
      setCopied(true);
      pushToast("Промпт скопійовано в буфер обміну", "success");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      pushToast("Не вдалося скопіювати промпт", "error");
    }
  }

  return (
    <div className="rounded-2xl border border-[#8065FF]/30 bg-[#19192E] p-5 text-[#F5F4FA]">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#B8F36A]">
          Готовий промпт
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#8065FF] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#6E52F5]"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" />
              Скопійовано
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              Копіювати промпт
            </>
          )}
        </button>
      </div>
      <pre className="whitespace-pre-wrap rounded-xl bg-[#111124] p-4 text-sm leading-relaxed text-[#F5F4FA]">
        {promptText}
      </pre>
    </div>
  );
}
