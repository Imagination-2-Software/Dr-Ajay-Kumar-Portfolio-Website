import type { Metadata } from "next";
import { GraduationCap, Building2, Award } from "lucide-react";

export const metadata: Metadata = {
  title: "Qualifications",
  description:
    "Academic and medical qualifications of Dr. Ajay Kumar: MBBS, MS, and M.Ch. (Surgical Oncology) from Banaras Hindu University (BHU), Varanasi.",
  alternates: { canonical: "/qualifications" },
};

const QUALIFICATIONS = [
  {
    degree: "M.Ch. (Surgical Oncology)",
    institution: "Banaras Hindu University (BHU), Varanasi",
    description:
      "Super-specialty surgical training in oncology, focusing on multidisciplinary cancer management and surgical precision.",
  },
  {
    degree: "MS (Master of Surgery)",
    institution: "Verified Medical Institution",
    description:
      "Postgraduate surgical degree establishing foundational expertise in general and specialized surgical procedures.",
  },
  {
    degree: "MBBS",
    institution: "Verified Medical Institution",
    description:
      "Undergraduate medical degree in Bachelor of Medicine and Bachelor of Surgery.",
  },
];

export default function QualificationsPage() {
  return (
    <div className="bg-white">
      <section className="border-b border-slate-200 bg-[#faf9f6] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider text-[#0d7a72] uppercase">
            Academic &amp; Medical Credentials
          </p>
          <h1 className="font-serif-display mt-2 text-4xl font-bold text-[#0a2240] sm:text-5xl">
            Qualifications
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-600">
            Formal medical education and super-specialty training in Surgical
            Oncology.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-8 border-l-2 border-[#0a2240]/20 pl-6 sm:pl-8">
            {QUALIFICATIONS.map((q) => (
              <div key={q.degree} className="relative">
                <span className="absolute -left-[33px] top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#0d7a72] ring-4 ring-white sm:-left-[41px]" />
                <div className="rounded-xl border border-slate-200 bg-[#faf9f6] p-6">
                  <div className="flex flex-wrap items-center gap-3">
                    <GraduationCap className="h-5 w-5 text-[#14468c]" />
                    <h2 className="font-serif-display text-2xl font-bold text-[#0a2240]">
                      {q.degree}
                    </h2>
                  </div>
                  <p className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-[#0d7a72]">
                    <Building2 className="h-4 w-4" />
                    {q.institution}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {q.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex items-start gap-3">
              <Award className="mt-0.5 h-5 w-5 shrink-0 text-[#0d7a72]" />
              <div>
                <h3 className="text-base font-bold text-[#0a2240]">
                  Certificates &amp; Verification
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Original degree certificates and medical registration
                  documents are maintained in Dr. Ajay Kumar&apos;s official
                  academic records.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
