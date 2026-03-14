import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/providers/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Background3D from "@/components/ui/Background3D";
import CustomCursor from "@/components/ui/CustomCursor";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hatemoğlu İnşaat | Premium Tikinti & Memarlıq",
  description:
    "Premium tikinti, memarlıq və dizayn həlləri ilə gələcəyin məkanlarını bu gün inşa edirik. 25+ illik təcrübə.",
  keywords: [
    "tikinti",
    "memarlıq",
    "Bakı",
    "Azərbaycan",
    "villa",
    "dizayn",
    "inşaat",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="az">
      <body className={`${inter.variable} antialiased`}>
        <CustomCursor />
        <Background3D />
        <SmoothScroll>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
