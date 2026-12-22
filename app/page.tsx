import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, GraduationCap, MapPin, Phone, Mail } from "lucide-react";
import HomeHero from "@/components/HomeHero";
import StatsBar from "@/components/StatsBar";
import FacebookReelsGallery from "@/components/FacebookReelsGallery";
import Testimonials from "@/components/Testimonials";

export const metadata: Metadata = {
  title: "Home | Dr. Ajay Kumar – Surgical Oncologist (BHU, Varanasi)",
  description:
    "Cancer Aware Bharat — Official portfolio of Dr. Ajay Kumar (MBBS, MS, M.Ch. Surgical Oncology, BHU Varanasi). Dedicated surgical oncology care and hospital affiliations.",
  alternates: { canonical: "/" },
};

const HOSPITALS = [
  {
    name: "Chakrapadi Cancer & Multispeciality Hospital Pvt. Ltd.",
    days: "Monday, Tuesday, Friday & Saturday",
  },
  {
    name: "Saraswati Hospital and Cancer Centre",
    days: "Sunday & Wednesday",
  },
  {
    name: "Chandrawati Devi Chikitsalay & Cancer Centre",
    days: "Thursday",
  },
];

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <StatsBar />
      <FacebookReelsGallery />

      {/* Qualifications Overview */}
      <section className="border-b border-slate-200/80 bg-[#faf9f6] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#0d7a72] uppercase">
                Academic Credentials
              </p>
              <h2 className="font-serif-display mt-2 text-3xl font-bold text-[#0a2240] sm:text-4xl">
                Qualifications &amp; Training
              </h2>
            </div>
            <Link
              href="/qualifications"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14468c] hover:text-[#0a2240]"
            >
              View Full Qualifications
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                degree: "MBBS",
                detail: "Bachelor of Medicine and Bachelor of Surgery",
              },
              {
                degree: "MS",
                detail: "Master of Surgery",
              },
              {
                degree: "M.Ch. (Surgical Oncology)",
                detail: "Banaras Hindu University (BHU), Varanasi",
              },
            ].map((q) => (
              <div
                key={q.degree}
                className="rounded-xl border border-slate-200 bg-white p-6"
              >
                <GraduationCap className="h-6 w-6 text-[#0d7a72]" />
                <h3 className="font-serif-display mt-4 text-2xl font-bold text-[#0a2240]">
                  {q.degree}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{q.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hospital Affiliations Overview */}
      <section className="border-b border-slate-200/80 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#0d7a72] uppercase">
                Consultation Locations
              </p>
              <h2 className="font-serif-display mt-2 text-3xl font-bold text-[#0a2240] sm:text-4xl">
                Hospital Affiliations
              </h2>
            </div>
            <Link
              href="/hospitals"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14468c] hover:text-[#0a2240]"
            >
              View Map &amp; Schedules
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {HOSPITALS.map((h) => (
              <div
                key={h.name}
                className="rounded-xl border border-slate-200 bg-[#faf9f6] p-6"
              >
                <MapPin className="h-5 w-5 text-[#14468c]" />
                <h3 className="mt-3 text-base font-bold text-[#0a2240]">
                  {h.name}
                </h3>
                <p className="mt-2 text-sm font-medium text-[#0d7a72]">
                  {h.days}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />

      {/* Direct Contact Strip */}
      <section className="bg-[#14468c] py-14 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div>
            <h2 className="font-serif-display text-3xl font-bold">
              Have a Medical Enquiry?
            </h2>
            <p className="mt-2 text-sm text-blue-100 sm:text-base">
              Reach out directly via phone, email, WhatsApp, or the online
              enquiry form.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="tel:+918860688606"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#0a2240] transition-colors hover:bg-blue-50"
            >
              <Phone className="h-4 w-4" />
              +91 88606 88606
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg border border-white/40 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              <Mail className="h-4 w-4" />
              Send Enquiry
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
