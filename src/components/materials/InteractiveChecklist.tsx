"use client";

import React, { useState } from "react";
import { CheckSquare, Square } from "lucide-react";
import type { ContentChecklistItem } from "@/lib/nexora/types";

export function InteractiveChecklist({
  items,
  initialCompleted = [],
}: {
  items: ContentChecklistItem[];
  initialCompleted?: string[];
}) {
  const [completed, setCompleted] = useState<string[]>(initialCompleted);

  if (!items || items.length === 0) return null;

  function toggle(id: string) {
    setCompleted((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  const percent = Math.round((completed.length / items.length) * 100);

  return (
    <div className="rounded-2xl border border-[#111124]/10 bg-white p-6 text-[#111124] shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-base font-bold">Інтерактивний чеклист</h3>
        <span className="rounded-full bg-[#8065FF]/15 px-3 py-1 text-xs font-bold text-[#8065FF]">
          {percent}% виконано
        </span>
      </div>

      <div className="mb-4 h-2 w-full overflow-hidden rounded-full bg-[#F5F4FA]">
        <div
          className="h-full bg-[#8065FF] transition-all"
          style={{ width: `${percent}%` }}
        />
      </div>

      <ul className="space-y-2.5">
        {items.map((item) => {
          const checked = completed.includes(item.id);
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => toggle(item.id)}
                className="flex w-full items-start gap-3 rounded-xl border border-[#111124]/10 p-3 text-left text-sm transition hover:bg-[#F5F4FA]"
              >
                {checked ? (
                  <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-[#8065FF]" />
                ) : (
                  <Square className="mt-0.5 h-4 w-4 shrink-0 text-[#525270]" />
                )}
                <span className={checked ? "line-through opacity-60" : ""}>
                  {item.label}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
