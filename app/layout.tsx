import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";
import "./Home.css";
import BackToTop from "@/components/BackToTop";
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
    default: "Affinity International",
    template: "%s | Affinity International",
  },

  description:
    "Affinity International is a trusted engineering sourcing and manufacturing partner specializing in precision components, OEM manufacturing, CNC machining, castings, forgings, fabrication, and global export solutions.",

  keywords: [
    "Affinity International",
    "Engineering Manufacturing",
    "OEM Manufacturing",
    "Industrial Components",
    "Precision Machining",
    "Castings",
    "Forgings",
    "Fabrication",
    "Export",
    "India",
  ],

  authors: [
    {
      name: "Affinity International",
    },
  ],

  creator: "Affinity International",

  icons: {
    icon: "/favicon/favicon.ico",
    shortcut: "/favicon/favicon.ico",
    apple: "/favicon/apple-touch-icon.png",
  },

};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (

    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >

      <body className="min-h-full flex flex-col">

        {children}
      <BackToTop />
      </body>

    </html>

  );

}