import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Prem Mule — Senior Software Engineer & Martech Developer | AbTrax",
  description:
    "Portfolio of Prem Mule (AbTrax), Adobe Certified Expert – Adobe Journey Optimizer Developer Expert and Senior Software Engineer specializing in AJO, AEP, RTCDP, SFMC migration, and AI-powered marketing systems.",
  keywords: [
    "Prem Mule",
    "AbTrax",
    "Adobe Martech Engineer",
    "Adobe Journey Optimizer",
    "Adobe Experience Platform",
    "SFMC to AJO Migration",
    "RTCDP",
    "Adobe Campaign Standard",
    "Martech Developer",
  ],
  authors: [{ name: "Prem Mule" }],
  openGraph: {
    title: "Prem Mule — Senior Software Engineer | Martech Developer",
    description:
      "Building connected customer journeys through Adobe Experience Platform, Journey Optimizer, enterprise marketing automation, and intelligent engineering.",
    type: "website",
    locale: "en_IN",
  },
};

export const viewport: Viewport = {
  themeColor: "#080B1A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-navy-deep text-ivory antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-ivory focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-navy-deep"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
