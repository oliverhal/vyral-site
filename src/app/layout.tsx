import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VYRAL Labs | We Engineer Virality That Drives Installs at Scale",
  description:
    "VYRAL Labs engineers virality that drives installs at scale. We build systems to make short-form content go viral daily on TikTok, Reels, and Shorts.",
  keywords: [
    "viral marketing",
    "TikTok marketing",
    "short-form content",
    "growth hacking",
    "app installs",
    "viral content",
    "Gen Z marketing",
  ],
  openGraph: {
    title: "VYRAL Labs | We Engineer Virality",
    description:
      "We engineer virality that drives installs at scale. Virality isn't luck — it's math.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <div className="noise-overlay" />
        {children}
      </body>
    </html>
  );
}
