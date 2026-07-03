import type { Metadata } from "next";
import { Archivo, Space_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  axes: ["wdth"],
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
});

export const metadata: Metadata = {
  title: "Signal Visuals — Creative Media Production, Abuja",
  description:
    "Creative media production company in Abuja, Nigeria — video production, editing, post-production and livestream broadcast that turn ideas into visual experiences.",
  keywords: [
    "video production Abuja",
    "livestream Nigeria",
    "video editing",
    "post-production",
    "social media content",
    "Signal Visuals",
  ],
  openGraph: {
    title: "Signal Visuals — Capturing Vision. Amplifying Stories.",
    description:
      "Creative media production — video, editing and live broadcast — turning ideas into visual experiences that engage, inform and inspire.",
    locale: "en_NG",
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
      <body className={`${archivo.variable} ${spaceMono.variable} bg-ink text-paper antialiased`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
