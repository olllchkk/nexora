import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  surface?: "dark" | "light";
}

export function Input({
  label,
  error,
  surface = "dark",
  className = "",
  id,
  ...props
}: InputProps) {
  const inputId = id || props.name;
  const surfaceClass =
    surface === "light"
      ? "bg-white text-[#111124] border-[#111124]/15 placeholder:text-[#525270]"
      : "bg-[#19192E] text-[#F5F4FA] border-white/10 placeholder:text-[#9B9BC2]";

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="text-xs font-medium uppercase tracking-wider opacity-80"
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition focus:border-[#8065FF] focus:ring-2 focus:ring-[#8065FF]/25 ${surfaceClass} ${className}`}
        {...props}
      />
      {error && <p className="text-xs text-[#FF795C]">{error}</p>}
    </div>
  );
}
