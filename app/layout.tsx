import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const brandFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-brand",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Yoga Teacher Training in Bali | Bali Yoga Institute", template: "%s | Bali Yoga Institute" },
  description: "Explore 100, 200, 300 and 500 hour yoga teacher training courses in Bali with Bali Yoga Institute.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#173b2e" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={brandFont.variable}><Header />{children}<Footer /></body></html>;
}
