import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Roots — Colossians 2:6–7",
  description:
    "A hub for believers to grow, pray, and share their faith — rooted and built up in Him.",
  openGraph: {
    title: "Roots — Colossians 2:6–7",
    description:
      "A hub for believers to grow, pray, and share their faith — rooted and built up in Him.",
    url: "https://rootsmovement.org",
    siteName: "Roots",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
