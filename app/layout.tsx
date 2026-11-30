import type { Metadata } from "next";
import { DM_Mono, Geist, Inter } from "next/font/google";
import "./globals.css";
import "../components/arc/foundation.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rizki Fadillah — Pipeline Integrity, Machine Learning & Product Design",
  description:
    "Portfolio of M Nur Rizki Fadillah, working across pipeline integrity engineering, machine learning, software, and product design.",
  openGraph: {
    title: "Rizki Fadillah — Engineering, AI & Product Design",
    description: "Building reliable systems from field inspection to intelligent digital products.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" data-accent="green" data-arc-density="comfortable">
      <body className={`${geist.variable} ${inter.variable} ${dmMono.variable}`}>{children}</body>
    </html>
  );
}
