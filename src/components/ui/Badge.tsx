import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  tone?: "primary" | "lime" | "info" | "coral" | "amber" | "neutral";
  className?: string;
}

const TONE_CLASSES: Record<NonNullable<BadgeProps["tone"]>, string> = {
  primary: "bg-[#8065FF]/15 text-[#8065FF] border-[#8065FF]/30",
  lime: "bg-[#B8F36A]/15 text-[#B8F36A] border-[#B8F36A]/30",
  info: "bg-[#3C9EFF]/15 text-[#3C9EFF] border-[#3C9EFF]/30",
  coral: "bg-[#FF795C]/15 text-[#FF795C] border-[#FF795C]/30",
  amber: "bg-[#FF9B54]/15 text-[#FF9B54] border-[#FF9B54]/30",
  neutral: "bg-white/10 text-[#F5F4FA] border-white/15",
};

export function Badge({
  children,
  tone = "primary",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium ${TONE_CLASSES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
