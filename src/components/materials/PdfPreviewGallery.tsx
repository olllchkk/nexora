"use client";

import React, { useState } from "react";
import { Eye, X } from "lucide-react";

export function PdfPreviewGallery({ images }: { images: string[] }) {
  const [zoomedSrc, setZoomedSrc] = useState<string | null>(null);

  if (!images || images.length === 0) return null;

  return (
    <div className="rounded-3xl border border-[#111124]/10 bg-white p-6 shadow-sm sm:p-8">
      <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8065FF]">
        <Eye className="h-4 w-4" />
        <span>Прев&apos;ю сторінок PDF ({images.length} фрагменти)</span>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {images.map((src, idx) => (
          <button
            key={src}
            type="button"
            onClick={() => setZoomedSrc(src)}
            className="group relative overflow-hidden rounded-2xl border border-[#111124]/10 bg-[#14161D] text-left transition hover:border-[#8065FF] hover:shadow-lg cursor-pointer"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={`Прев'ю сторінки ${idx + 1}`}
              className="aspect-[600/848] w-full object-cover transition duration-300 group-hover:scale-[1.02]"
            />
            <span className="absolute bottom-2.5 right-2.5 rounded-lg bg-black/70 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
              Фрагмент {idx + 1}
            </span>
          </button>
        ))}
      </div>

      {zoomedSrc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setZoomedSrc(null)}
        >
          <div
            className="relative max-h-[90vh] max-w-2xl overflow-auto rounded-2xl border border-white/15 bg-[#14161D] p-2"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setZoomedSrc(null)}
              className="absolute right-4 top-4 z-10 rounded-full bg-black/70 p-2 text-white hover:bg-black"
              aria-label="Закрити"
            >
              <X className="h-5 w-5" />
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={zoomedSrc}
              alt="Збільшене прев'ю сторінки PDF"
              className="h-auto w-full rounded-xl"
            />
          </div>
        </div>
      )}
    </div>
  );
}
