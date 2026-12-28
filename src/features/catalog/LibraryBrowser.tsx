"use client";

import React, { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { Category, Content } from "@/lib/nexora/types";
import { MaterialCard } from "@/components/materials/MaterialCard";

export function LibraryBrowser({
  contents,
  categories,
  accessibleIds,
}: {
  contents: Content[];
  categories: Category[];
  accessibleIds: string[];
}) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [accessFilter, setAccessFilter] = useState<"all" | "free" | "pro">("all");
  const [sortBy, setSortBy] = useState<"newest" | "shortest">("newest");

  const accessibleSet = useMemo(() => new Set(accessibleIds), [accessibleIds]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = contents.filter((item) => {
      if (selectedCategory !== "all" && item.category_id !== selectedCategory) {
        return false;
      }
      if (accessFilter === "free" && !item.is_free) return false;
      if (accessFilter === "pro" && item.is_free) return false;
      if (q) {
        const hay = `${item.title} ${item.summary ?? ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === "shortest") {
      return [...list].sort((a, b) => a.reading_time_min - b.reading_time_min);
    }
    return list;
  }, [contents, query, selectedCategory, accessFilter, sortBy]);

  return (
    <div className="space-y-6">
      <div className="grid gap-3 rounded-2xl border border-[#111124]/10 bg-white p-4 shadow-sm md:grid-cols-4">
        <div className="relative md:col-span-2">
          <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#525270]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Пошук гайдів, промптів, чеклистів..."
            className="w-full rounded-xl border border-[#111124]/15 bg-[#F5F4FA] py-2.5 pl-10 pr-4 text-sm text-[#111124] outline-none focus:border-[#8065FF]"
          />
        </div>

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="rounded-xl border border-[#111124]/15 bg-[#F5F4FA] px-3 py-2.5 text-sm text-[#111124] outline-none focus:border-[#8065FF]"
        >
          <option value="all">Усі категорії</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>

        <div className="flex gap-2">
          <select
            value={accessFilter}
            onChange={(e) =>
              setAccessFilter(e.target.value as "all" | "free" | "pro")
            }
            className="w-1/2 rounded-xl border border-[#111124]/15 bg-[#F5F4FA] px-3 py-2.5 text-sm text-[#111124] outline-none focus:border-[#8065FF]"
          >
            <option value="all">Весь доступ</option>
            <option value="free">Безкоштовні</option>
            <option value="pro">Pro</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) =>
              setSortBy(e.target.value as "newest" | "shortest")
            }
            className="w-1/2 rounded-xl border border-[#111124]/15 bg-[#F5F4FA] px-3 py-2.5 text-sm text-[#111124] outline-none focus:border-[#8065FF]"
          >
            <option value="newest">Новіші</option>
            <option value="shortest">Коротші</option>
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#111124]/20 bg-white p-12 text-center text-sm text-[#525270]">
          За вашим запитом матеріалів не знайдено.
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((content) => (
            <MaterialCard
              key={content.id}
              content={content}
              hasAccess={accessibleSet.has(content.id)}
              surface="light"
            />
          ))}
        </div>
      )}
    </div>
  );
}
