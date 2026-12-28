import type { Metadata } from "next";
import "./globals.css";
import { ToastProvider } from "@/components/ui/Toast";

export const metadata: Metadata = {
  title: "NEXORA — KNOW MORE. CREATE BETTER.",
  description:
    "Цифрова платформа знань, системних промптів, шаблонів та інструментів для креаторів, дизайнерів і продукт-команд.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uk">
      <body className="min-h-screen antialiased">
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
