"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useToast } from "@/components/ui/Toast";
import type { Category, Content } from "@/lib/nexora/types";

export function MaterialEditor({
  initialContents,
  categories,
}: {
  initialContents: Content[];
  categories: Category[];
}) {
  const [items, setItems] = useState<Content[]>(initialContents);
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [categoryId, setCategoryId] = useState(categories[0]?.id ?? "");
  const [bodyHtml, setBodyHtml] = useState("<h2>Новий матеріал</h2><p>Текст гайду...</p>");
  const [promptText, setPromptText] = useState("");
  const [isFree, setIsFree] = useState(false);
  const { pushToast } = useToast();

  function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !slug.trim()) {
      pushToast("Заповніть назву та slug", "error");
      return;
    }

    const newItem: Content = {
      id: `draft-${Date.now()}`,
      category_id: categoryId,
      subcategory_id: null,
      slug: slug.trim(),
      title: title.trim(),
      summary: "Створено в адмін-редакторі",
      body_html: bodyHtml,
      prompt_text: promptText || null,
      checklist_items: [],
      format: "guide",
      is_free: isFree,
      is_published: true,
      reading_time_min: 5,
      cover_url: null,
      published_at: new Date().toISOString(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    setItems((prev) => [newItem, ...prev]);
    setTitle("");
    setSlug("");
    setPromptText("");
    pushToast("Матеріал додано до списку (підключіть Supabase для збереження в БД)", "success");
  }

  return (
    <div className="space-y-8">
      <form
        onSubmit={handleAdd}
        className="space-y-4 rounded-2xl border border-white/10 bg-[#19192E] p-6"
      >
        <h2 className="text-lg font-bold">Новий матеріал (HTML / Промпт)</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Input
            label="Назва"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Напр. Промпт-інженерія для маркетингу"
          />
          <Input
            label="Slug"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            placeholder="marketing-prompt-engineering"
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium uppercase tracking-wider opacity-80">
              Категорія
            </label>
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="rounded-xl border border-white/10 bg-[#111124] px-3.5 py-2.5 text-sm text-[#F5F4FA]"
            >
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <label className="flex items-center gap-2.5 self-end pb-2.5 text-sm">
            <input
              type="checkbox"
              checked={isFree}
              onChange={(e) => setIsFree(e.target.checked)}
              className="h-4 w-4 accent-[#B8F36A]"
            />
            Безкоштовний матеріал
          </label>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium uppercase tracking-wider opacity-80">
            HTML-контент
          </label>
          <textarea
            rows={5}
            value={bodyHtml}
            onChange={(e) => setBodyHtml(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#111124] p-3.5 font-mono text-xs text-[#F5F4FA] outline-none focus:border-[#8065FF]"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium uppercase tracking-wider opacity-80">
            Блок промпту (опціонально)
          </label>
          <textarea
            rows={3}
            value={promptText}
            onChange={(e) => setPromptText(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#111124] p-3.5 font-mono text-xs text-[#F5F4FA] outline-none focus:border-[#8065FF]"
            placeholder="Системний промпт для копіювання..."
          />
        </div>

        <Button type="submit" variant="lime">
          Зберегти матеріал
        </Button>
      </form>

      <div className="rounded-2xl border border-white/10 bg-[#19192E] p-6">
        <h3 className="mb-4 text-base font-bold">
          Усі матеріали ({items.length})
        </h3>
        <div className="divide-y divide-white/10">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm"
            >
              <div>
                <p className="font-semibold text-white">{item.title}</p>
                <p className="text-xs text-[#9B9BC2]">/{item.slug}</p>
              </div>
              <span className="rounded-full bg-white/10 px-2.5 py-1 text-xs">
                {item.is_free ? "Free" : "Pro"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
