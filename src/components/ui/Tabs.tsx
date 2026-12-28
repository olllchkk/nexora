"use client";

import React, { useState } from "react";

export interface TabItem {
  id: string;
  label: string;
  content: React.ReactNode;
}

export function Tabs({ items }: { items: TabItem[] }) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");
  const active = items.find((i) => i.id === activeId) ?? items[0];

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2 border-b border-white/10 pb-2">
        {items.map((item) => {
          const isActive = item.id === active?.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveId(item.id)}
              className={`rounded-lg px-3.5 py-1.5 text-sm font-medium transition ${
                isActive
                  ? "bg-[#8065FF] text-white"
                  : "text-[#9B9BC2] hover:bg-white/5 hover:text-white"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      <div>{active?.content}</div>
    </div>
  );
}
