import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
  Noto_Sans_Devanagari,
} from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import GsapRevealProvider from "@/components/GsapRevealProvider";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-devanagari",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://drajaykumar.in";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  icons: {
    icon: "/favicon-circle.png",
    apple: "/favicon-circle.png",
  },
  title: {
    default: "Dr. Ajay Kumar | Surgical Oncologist (MBBS, MS, M.Ch. - BHU)",
    template: "%s | Dr. Ajay Kumar – Surgical Oncology",
  },
  description:
    "Official professional portfolio of Dr. Ajay Kumar (MBBS, MS, M.Ch. Surgical Oncology, BHU Varanasi). Dedicated to surgical oncology care, cancer awareness, and accessible healthcare.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Dr. Ajay Kumar – Surgical Oncology",
    title: "Dr. Ajay Kumar | Surgical Oncologist (MBBS, MS, M.Ch. - BHU)",
    description:
      "Surgical Oncology specialist from Banaras Hindu University (BHU), Varanasi. Cancer Aware Bharat mission and hospital affiliations.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${serif.variable} ${sans.variable} ${devanagari.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-white text-slate-800">
        <Navbar />
        <GsapRevealProvider />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
