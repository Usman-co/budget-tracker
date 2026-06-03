import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import Logo from '..//components/logo'
import RootProvider from "@/components/providers/RootProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Budget Tracker App",
  description: "@ Frontend Development | Usman Ali",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
    <html lang="en" className="dark" style={{colorScheme:'dark'}}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Logo/>
        <RootProvider>
        {children}
        </RootProvider>
      </body>
    </html>
    </ClerkProvider>
  );
}
