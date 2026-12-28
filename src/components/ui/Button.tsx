import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "lime" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
}

const VARIANT_CLASSES: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-[#8065FF] text-white hover:bg-[#6E52F5] shadow-[0_0_24px_rgba(128,101,255,0.35)]",
  secondary:
    "bg-[#222237] text-[#F5F4FA] border border-white/10 hover:bg-[#2C2C47]",
  lime: "bg-[#B8F36A] text-[#111124] hover:bg-[#A6E656] font-semibold",
  ghost: "bg-transparent text-current hover:bg-white/10",
  danger: "bg-[#FF795C] text-[#111124] hover:bg-[#FF6342] font-semibold",
};

const SIZE_CLASSES: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "px-3 py-1.5 text-xs rounded-lg",
  md: "px-4 py-2.5 text-sm rounded-xl",
  lg: "px-6 py-3.5 text-base rounded-xl",
};

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
