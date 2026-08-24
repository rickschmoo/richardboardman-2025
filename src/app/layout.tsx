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
  title: "Richard Boardman | AI Product Platform Engineering Leader",
  description:
    "Senior engineering leader focused on AI product platforms, UI platform, admin experience, developer experience, accessibility, and product quality.",
  openGraph: {
    title: "Richard Boardman | AI Product Platform Engineering Leader",
    description:
      "Senior engineering leader focused on AI product platforms, UI platform, admin experience, developer experience, accessibility, and product quality.",
    url: "https://www.richardboardman.com",
    siteName: "Richard Boardman",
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
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
