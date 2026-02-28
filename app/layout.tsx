import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ReactNode } from "react";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Calvary Coaching | Online Coaching for Endurance, Strength & Hyrox",
  description:
    "Transform your fitness with Calvary Coaching. Expert online coaching for endurance running, strength training, and Hyrox — led by Cole Besterfield.",
  keywords: [
    "online coaching",
    "endurance running",
    "strength training",
    "Hyrox",
    "fitness coaching",
    "Calvary Coaching",
    "Cole Besterfield",
  ],
  openGraph: {
    title: "Calvary Coaching",
    description: "Train with purpose. Live with strength.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Bebas Neue — display font */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={`${inter.variable} antialiased`}>{children}</body>
    </html>
  );
}
