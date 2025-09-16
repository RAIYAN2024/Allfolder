import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import AntdProvider from "@/providers/antd-provider";
import { CookiesProvider } from "next-client-cookies/server";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Elight Vendor Center",
  description:
    "Elight Vendor Center - A platform for elight vendors to manage their operations",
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
        suppressHydrationWarning
      >
        <CookiesProvider>
          <AntdProvider>{children}</AntdProvider>
        </CookiesProvider>
      </body>
    </html>
  );
}
