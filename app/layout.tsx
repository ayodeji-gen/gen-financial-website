import type { Metadata } from "next";

import "./globals.css";
import { OpenSauceOne, OpenSauceSans } from "@/assets/font";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { Playfair_Display } from "next/font/google";

const playFairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair-display",
});

export const metadata: Metadata = {
  title: "Gen Financial",
  description: "Global Investing, Reimagined.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${OpenSauceSans.variable} ${OpenSauceOne.variable} ${playFairDisplay.variable} relative antialiased`}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
