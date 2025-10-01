import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import ScrollProgress from "@/components/scroll-progress";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "QuantumCore LLP — Digital Solutions for Modern Businesses",
  description:
    "We build adaptive, secure, and scalable digital solutions across cloud, web, mobile, and AI.",
  openGraph: {
    title: "QuantumCore LLP",
    description: "Digital Solutions for Modern Businesses",
    images: ["/og-image.png"],
  },
};

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.className}>
      <body className="min-h-dvh bg-white text-slate-900">
        <Navbar />
        <ScrollProgress /> 
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
