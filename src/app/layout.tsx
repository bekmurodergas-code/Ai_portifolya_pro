import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import AuraCursor from "@/components/AuraCursor";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Bekmurod Ergashev | The AI Architect",
  description: "Minimalist Apple Style Portfolio by Bekmurod Ergashev",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uz" className={`${inter.variable}`}>
      <body className="antialiased overflow-x-hidden bg-white text-black min-h-screen">
        <AuraCursor />
        <SmoothScrollProvider>
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
