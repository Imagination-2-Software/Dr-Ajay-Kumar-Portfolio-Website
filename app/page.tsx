import type { Metadata } from "next";
import Link from "next/link";
import { Phone, Mail, Calendar } from "lucide-react";
import HomeHero from "@/components/HomeHero";
import StatsBar from "@/components/StatsBar";
import FacebookReelsGallery from "@/components/FacebookReelsGallery";
import CancerAwareBharatSection from "@/components/CancerAwareBharatSection";
import GooglePatientReviews from "@/components/GooglePatientReviews";
import NewsCoverageSection from "@/components/NewsCoverageSection";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Home | Dr. Ajay Kumar – Surgical Oncologist (BHU, Varanasi)",
  description:
    "Cancer Aware Bharat — Official portfolio of Dr. Ajay Kumar (MBBS, MS, M.Ch. Surgical Oncology, BHU Varanasi). Dedicated surgical oncology care and hospital affiliations.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <ScrollReveal><StatsBar /></ScrollReveal>
      <ScrollReveal><FacebookReelsGallery /></ScrollReveal>
      <ScrollReveal><CancerAwareBharatSection /></ScrollReveal>
      <ScrollReveal><GooglePatientReviews /></ScrollReveal>
      <ScrollReveal><NewsCoverageSection /></ScrollReveal>

      {/* Medical Enquiry Section (Just Above Footer) */}
      <section className="bg-gradient-to-r from-[#0a2240] via-[#14468c] to-[#0d7a72] py-14 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div>
            <p className="text-xs font-semibold tracking-[2px] text-[#facc15] uppercase">
              Direct Consultation &amp; Support
            </p>
            <h2 className="font-serif-display mt-1.5 text-3xl font-bold sm:text-4xl">
              Have a Medical Enquiry?
            </h2>
            <p className="mt-2 max-w-xl text-sm text-blue-100 sm:text-base">
              Reach out directly via phone, WhatsApp, or our online enquiry
              form for surgical oncology guidance.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3.5">
            <a
              href="tel:+918860688606"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#0a2240] shadow-xs transition-colors hover:bg-blue-50"
            >
              <Phone className="h-4 w-4 text-[#0d7a72]" />
              +91 88606 88606
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/50 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              <Mail className="h-4 w-4" />
              Send Enquiry
            </Link>
            <Link
              href="/appointment"
              className="inline-flex items-center gap-2 rounded-full bg-[#facc15] px-5 py-2.5 text-sm font-bold text-[#0a2240] transition-colors hover:bg-[#fde047]"
            >
              <Calendar className="h-4 w-4" />
              Book an Appointment
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
