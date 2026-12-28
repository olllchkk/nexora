"use client";

import React, { createContext, useCallback, useContext, useState } from "react";

interface ToastItem {
  id: number;
  message: string;
  tone?: "success" | "error" | "info";
}

interface ToastContextValue {
  pushToast: (message: string, tone?: ToastItem["tone"]) => void;
}

const ToastContext = createContext<ToastContextValue>({
  pushToast: () => {},
});

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const pushToast = useCallback(
    (message: string, tone: ToastItem["tone"] = "info") => {
      const id = Date.now() + Math.random();
      setToasts((prev) => [...prev, { id, message, tone }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3200);
    },
    []
  );

  return (
    <ToastContext.Provider value={{ pushToast }}>
      {children}
      <div className="fixed bottom-20 right-4 z-50 flex flex-col gap-2 md:bottom-6">
        {toasts.map((toast) => {
          const border =
            toast.tone === "success"
              ? "border-[#B8F36A]/50"
              : toast.tone === "error"
                ? "border-[#FF795C]/50"
                : "border-[#8065FF]/50";
          return (
            <div
              key={toast.id}
              className={`rounded-xl border ${border} bg-[#19192E] px-4 py-2.5 text-sm text-[#F5F4FA] shadow-xl`}
            >
              {toast.message}
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}
