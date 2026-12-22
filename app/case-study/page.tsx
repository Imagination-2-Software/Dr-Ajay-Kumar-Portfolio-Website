import type { Metadata } from "next";
import { Stethoscope, ShieldCheck, BookOpen } from "lucide-react";

export const metadata: Metadata = {
  title: "Case Study",
  description:
    "Clinical experience, surgical oncology expertise, and anonymized educational overview by Dr. Ajay Kumar.",
  alternates: { canonical: "/case-study" },
};

export default function CaseStudyPage() {
  return (
    <div className="bg-white">
      <section className="border-b border-slate-200 bg-[#faf9f6] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider text-[#0d7a72] uppercase">
            Clinical Experience
          </p>
          <h1 className="font-serif-display mt-2 text-4xl font-bold text-[#0a2240] sm:text-5xl">
            Clinical &amp; Surgical Overview
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-600">
            Educational overview of surgical oncology practice, patient
            confidentiality, and community cancer care.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl space-y-8 px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-slate-200 bg-[#faf9f6] p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <Stethoscope className="h-5 w-5 text-[#0d7a72]" />
              <h2 className="font-serif-display text-2xl font-bold text-[#0a2240]">
                Surgical Oncology Practice
              </h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
              With over 10+ years of experience, Dr. Ajay Kumar&apos;s clinical
              work centers on evidence-based surgical oncology, multidisciplinary
              treatment planning, and timely intervention for patients across
              urban and rural regions.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <BookOpen className="h-5 w-5 text-[#14468c]" />
              <h2 className="font-serif-display text-2xl font-bold text-[#0a2240]">
                Educational Case Presentations
              </h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
              Detailed anonymized clinical case studies and surgical
              presentations are published only after formal clinical review and
              explicit patient consent.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-[#faf9f6] p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 text-[#0d7a72]" />
              <h2 className="font-serif-display text-2xl font-bold text-[#0a2240]">
                Patient Privacy &amp; Ethics
              </h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
              In strict accordance with medical ethics, no patient identities,
              confidential medical records, or unverified outcome statistics are
              ever disclosed on this website.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
