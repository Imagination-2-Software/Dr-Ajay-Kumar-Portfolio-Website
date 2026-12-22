import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart, Shield, Users, Compass, GraduationCap, Building2 } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Dr. Ajay Kumar (MBBS, MS, M.Ch. Surgical Oncology, BHU Varanasi) — his 10+ years of experience, government service background, and commitment to serving economically weaker patients.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="border-b border-slate-200 bg-[#faf9f6] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider text-[#0d7a72] uppercase">
            Professional Biography
          </p>
          <h1 className="font-serif-display mt-2 text-4xl font-bold text-[#0a2240] sm:text-5xl">
            About Dr. Ajay Kumar
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-600">
            MBBS, MS, M.Ch. (Surgical Oncology) &bull; Banaras Hindu University
            (BHU), Varanasi &bull; 10+ Years of Experience
          </p>
        </div>
      </section>

      {/* Editorial Biography */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">
                <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-xl bg-slate-100">
                  <Image
                    src="/images/dr-ajay-kumar.jpg"
                    alt="Dr. Ajay Kumar - Surgical Oncologist"
                    fill
                    sizes="(max-width: 1024px) 100vw, 420px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-7">
              <h2 className="font-serif-display text-3xl font-bold text-[#0a2240]">
                Dedicated to Surgical Excellence &amp; Accessible Cancer Care
              </h2>
              <p className="text-base leading-relaxed text-slate-700">
                Dr. Ajay Kumar is a Surgical Oncologist trained at Banaras Hindu
                University (BHU), Varanasi, holding MBBS, MS, and M.Ch.
                (Surgical Oncology) qualifications. With more than 10 years of
                clinical and surgical experience, his work focuses on ethical,
                evidence-based cancer surgery and patient-centered care.
              </p>
              <p className="text-base leading-relaxed text-slate-700">
                Earlier in his career, Dr. Ajay Kumar served in government
                medical service. Driven by a deep sense of social
                responsibility, he chose to dedicate his professional work to
                serving people directly—including providing free treatment for
                poor and economically weaker patients who often struggle to
                access specialized oncology care.
              </p>
              <p className="text-base leading-relaxed text-slate-700">
                Through his <strong className="text-[#0a2240]">Cancer Aware Bharat</strong>{" "}
                initiative, he actively promotes early detection, rural health
                outreach, and community education so that patients and families
                can seek timely medical attention without fear or stigma.
              </p>

              <div className="grid gap-4 pt-4 sm:grid-cols-2">
                {[
                  {
                    icon: Heart,
                    title: "Compassionate Care",
                    desc: "Treating every patient with dignity, empathy, and clear communication.",
                  },
                  {
                    icon: Users,
                    title: "Rural & Underserved Outreach",
                    desc: "Extending cancer awareness and free treatment support to economically weaker patients.",
                  },
                  {
                    icon: Shield,
                    title: "Surgical Oncology Expertise",
                    desc: "10+ years of experience in evidence-based surgical oncology.",
                  },
                  {
                    icon: Compass,
                    title: "Cancer Aware Bharat",
                    desc: "Advocating early detection, better treatment, and a healthier India.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-slate-200 bg-[#faf9f6] p-5"
                  >
                    <item.icon className="h-5 w-5 text-[#0d7a72]" />
                    <h3 className="mt-3 text-sm font-bold text-[#0a2240]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-4 pt-4">
                <Link
                  href="/hospitals"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0a2240] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#14468c]"
                >
                  Hospital Affiliations
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Qualifications Section */}
      <section
        id="qualifications"
        className="border-t border-slate-200 bg-[#faf9f6] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider text-[#0d7a72] uppercase">
            Academic &amp; Medical Credentials
          </p>
          <h2 className="font-serif-display mt-2 text-3xl font-bold text-[#0a2240] sm:text-4xl">
            Qualifications
          </h2>
          <div className="mt-8 space-y-6 border-l-2 border-[#0a2240]/20 pl-6 sm:pl-8">
            {[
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
            ].map((q) => (
              <div key={q.degree} className="relative">
                <span className="absolute -left-[33px] top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#0d7a72] ring-4 ring-[#faf9f6] sm:-left-[41px]" />
                <div className="rounded-xl border border-slate-200 bg-white p-6">
                  <div className="flex flex-wrap items-center gap-3">
                    <GraduationCap className="h-5 w-5 text-[#14468c]" />
                    <h3 className="font-serif-display text-2xl font-bold text-[#0a2240]">
                      {q.degree}
                    </h3>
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
        </div>
      </section>
    </div>
  );
}
