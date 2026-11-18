
import type { Metadata } from "next";
import type { ReactNode } from "react";

import "@fontsource/vazirmatn/400.css";
import "@fontsource/vazirmatn/500.css";
import "@fontsource/vazirmatn/600.css";
import "@fontsource/vazirmatn/700.css";

import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Hamix | تجربه‌ای متفاوت از طعم",
    template: "%s | Hamix",
  },
  description:
    "همیکس؛ جایی برای کشف طعم‌های تازه، غذاهای باکیفیت و تجربه یک سفارش متفاوت.",
  applicationName: "Hamix",
  keywords: [
    "Hamix",
    "همیکس",
    "سفارش غذا",
    "فست فود",
    "برگر",
    "پیتزا",
    "غذای آنلاین",
  ],
  openGraph: {
    title: "Hamix | تجربه‌ای متفاوت از طعم",
    description:
      "به دنیای طعم‌های متفاوت همیکس خوش آمدید.",
    siteName: "Hamix",
    locale: "fa_IR",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#252321] antialiased">
        {children}
      </body>
    </html>
  );
}
