import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { profile } from "@/constants/profile";

const instrumentSans = localFont({
  src: "./assets/fonts/instrument-sans-latin.woff2",
  weight: "400 700",
  display: "swap",
  variable: "--font-instrument-sans",
});

export const metadata: Metadata = {
  title: `${profile.name} | ${profile.role}`,
  description: `${profile.name} is a software engineer focused on full-stack web applications, workflow automation, and production reliability.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={instrumentSans.variable}>
      <body id="top">
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
