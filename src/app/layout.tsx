import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Kodo — среда для технического суждения вокруг кода ИИ",
    template: "%s · Kodo",
  },
  description:
    "Сценарии, промпты, разбор и решения — чтобы лучше читать код ИИ, видеть риски и улучшать итерации.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col overflow-x-clip bg-kodo-bg text-kodo-fg">
        {children}
      </body>
    </html>
  );
}
