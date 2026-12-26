import type { Metadata } from "next";
import Image from "next/image";
import { Stethoscope, PenLine, Ribbon } from "lucide-react";

export const metadata: Metadata = {
  title: "Qualifications",
  description:
    "Academic and medical qualifications of Dr. Ajay Kumar: MBBS, MS, and M.Ch. (Surgical Oncology) from Banaras Hindu University (BHU), Varanasi.",
  alternates: { canonical: "/qualifications" },
};

const QUALIFICATIONS = [
  {
    category: "UNDERGRADUATE FOUNDATION",
    degree: "MBBS",
    institution: "Verified Medical Institution",
    description: "Undergraduate medical degree and foundational clinical training.",
    icon: Stethoscope,
  },
  {
    category: "POSTGRADUATE SURGICAL TRAINING",
    degree: "MS",
    institution: "Verified Medical Institution",
    description: "Postgraduate degree in General Surgery.",
    icon: PenLine,
  },
  {
    category: "SUPER-SPECIALTY ONCOLOGY",
    degree: "M.Ch. (Surgical Oncology)",
    institution: "Banaras Hindu University (BHU), Varanasi",
    description: "Super-specialty surgical training in oncology.",
    icon: Ribbon,
  },
];

export default function QualificationsPage() {
  return (
    <section className="min-h-[80vh] bg-[#FAF9F6] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <p className="text-xs font-semibold tracking-[2.5px] text-[#147F7B] uppercase">
            Academic &amp; Medical Credentials
          </p>
          <h1 className="font-serif-display mt-2 text-4xl font-bold text-[#102F46] sm:text-5xl">
            Qualifications
          </h1>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column (~42%): BHU Campus Photograph with Soft Right Fade */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/4.2] w-full overflow-hidden">
              <Image
                src="/images/bhu-qualification.jpg"
                alt="Banaras Hindu University (BHU), Varanasi"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 480px"
                className="scale-[1.48] origin-bottom-left object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#FAF9F6] via-[#FAF9F6]/70 to-transparent"
              />
            </div>
          </div>

          {/* Right Column (~58%): Vertical Academic Timeline */}
          <div className="lg:col-span-7">
            <div className="relative">
              {/* Thin Vertical Golden Line */}
              <div
                aria-hidden="true"
                className="absolute top-6 bottom-6 left-6 w-px bg-[#BDA46B]/70"
              />

              <div className="space-y-10">
                {QUALIFICATIONS.map((q, index) => {
                  const Icon = q.icon;
                  return (
                    <div
                      key={q.degree}
                      className={`relative flex items-start gap-6 ${
                        index < QUALIFICATIONS.length - 1
                          ? "border-b border-slate-200/80 pb-10"
                          : ""
                      }`}
                    >
                      {/* Circular Icon Holder */}
                      <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#BDA46B] bg-[#FAF9F6] text-[#102F46] transition-transform duration-200 hover:scale-105">
                        <Icon className="h-5 w-5" />
                      </div>

                      {/* Editorial Entry */}
                      <div className="pt-0.5">
                        <p className="text-[11px] font-semibold tracking-[2px] text-[#147F7B] uppercase">
                          {q.category}
                        </p>
                        <h1 className="font-serif-display mt-1 text-3xl font-bold text-[#102F46] sm:text-4xl">
                          {q.degree}
                        </h1>
                        <span className="mt-2 inline-block bg-[#BDA46B] px-3 py-1 text-xs font-semibold text-white">
                          {q.institution}
                        </span>
                        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                          {q.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
