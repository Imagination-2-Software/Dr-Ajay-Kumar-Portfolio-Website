import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart, Shield, Users, Compass, Stethoscope, PenLine, Ribbon } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Dr. Ajay Kumar (MBBS, MS, M.Ch. Surgical Oncology, BHU Varanasi) — his 10+ years of experience, government service background, and commitment to serving economically weaker patients.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <ScrollReveal>
    <div className="bg-white">
      {/* Page Header */}
      <section className="border-b border-slate-200 bg-[#faf9f6] pt-24 pb-8 sm:pt-24 sm:pb-10">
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
                    src="/images/dr-ajay-kumar-profile.jpg"
                    alt="Dr. Ajay Kumar - Surgical Oncologist"
                    fill
                    sizes="(max-width: 1024px) 100vw, 420px"
                    className="object-cover object-top transition-transform duration-500 ease-out hover:scale-105"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-5 lg:col-span-7">
              <h2 className="font-serif-display text-3xl font-bold text-[#0a2240]">
                Dedicated to Surgical Excellence &amp; Accessible Cancer Care
              </h2>
              <p className="text-base leading-relaxed text-slate-700">
                Dr. Ajay Kumar is a Surgical Oncologist trained at Banaras Hindu
                University (BHU), Varanasi (MBBS, MS, M.Ch. Surgical Oncology),
                with over 10+ years of clinical and surgical experience in
                evidence-based cancer care.
              </p>
              <p className="font-hindi border-l-3 border-[#0d7a72] pl-3.5 text-base leading-relaxed font-medium text-slate-800">
                डॉ. अजय कुमार (BHU, वाराणसी से M.Ch. सर्जिकल ऑन्कोलॉजी) पिछले 10+ वर्षों से
                सटीक, नैतिक और संवेदनशील कैंसर सर्जरी के माध्यम से मरीजों की सेवा कर रहे हैं।
              </p>

              <div className="grid gap-6 border-t border-slate-200 pt-5 sm:grid-cols-2">
                {[
                  {
                    icon: Heart,
                    title: "Compassionate Care",
                    desc: "Treating every patient with dignity, empathy, and clear communication.",
                  },
                  {
                    icon: Shield,
                    title: "Surgical Oncology Expertise",
                    desc: "10+ years of experience in evidence-based surgical oncology.",
                  },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-3">
                    <item.icon className="mt-1 h-5 w-5 shrink-0 text-[#0d7a72]" />
                    <div>
                      <h3 className="text-sm font-bold text-[#0a2240]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Second Alternating Section: Left Content, Right Photo */}
      <section className="border-t border-slate-200 bg-[#faf9f6] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="space-y-5 lg:col-span-7">
              <h2 className="font-serif-display text-3xl font-bold text-[#0a2240]">
                From Government Service to Serving the Underserved
              </h2>
              <p className="text-base leading-relaxed text-slate-700">
                After serving in government medical service, Dr. Ajay Kumar
                dedicated his career to reaching patients who face barriers to
                specialized cancer care—including providing free treatment for
                poor and economically weaker patients.
              </p>
              <p className="font-hindi border-l-3 border-[#0d7a72] pl-3.5 text-base leading-relaxed font-medium text-slate-800">
                सरकारी चिकित्सा सेवा के बाद उन्होंने अपना जीवन जरूरतमंद एवं आर्थिक रूप से
                कमजोर मरीजों के निःशुल्क कैंसर इलाज और ग्रामीण जागरूकता के लिए समर्पित किया।
              </p>

              <div className="grid gap-6 border-t border-slate-200 pt-5 sm:grid-cols-2">
                {[
                  {
                    icon: Users,
                    title: "Rural & Underserved Outreach",
                    desc: "Extending cancer awareness and free treatment support to economically weaker patients.",
                  },
                  {
                    icon: Compass,
                    title: "Cancer Aware Bharat",
                    desc: "Advocating early detection, better treatment, and a healthier India.",
                  },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-3">
                    <item.icon className="mt-1 h-5 w-5 shrink-0 text-[#0d7a72]" />
                    <div>
                      <h3 className="text-sm font-bold text-[#0a2240]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  href="/hospitals"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0a2240] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#14468c]"
                >
                  Hospital Affiliations
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">
                <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-xl bg-slate-100">
                  <Image
                    src="/images/dr-ajay-kumar-blue-shirt.jpg"
                    alt="Dr. Ajay Kumar - Cancer Specialist & Senior Surgical Oncologist"
                    fill
                    quality={95}
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="object-cover object-top transition-transform duration-500 ease-out hover:scale-105"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Third Alternating Section: Left Photo, Right Content */}
      <section className="border-t border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">
                <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-xl bg-slate-100">
                  <Image
                    src="/images/dr-ajay-kumar-slide2.png"
                    alt="Dr. Ajay Kumar - Community Health & Patient Care"
                    fill
                    sizes="(max-width: 1024px) 100vw, 420px"
                    className="object-cover object-top transition-transform duration-500 ease-out hover:scale-105"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-5 lg:col-span-7">
              <h2 className="font-serif-display text-3xl font-bold text-[#0a2240]">
                Community Awareness &amp; Ethical Medical Practice
              </h2>
              <p className="text-base leading-relaxed text-slate-700">
                Beyond the operating room, Dr. Ajay Kumar believes that timely
                awareness and honest medical guidance can save lives. He
                regularly engages with rural and urban communities to dispel
                myths around cancer and encourage early screening.
              </p>
              <p className="font-hindi border-l-3 border-[#0d7a72] pl-3.5 text-base leading-relaxed font-medium text-slate-800">
                समय पर जांच, सही परामर्श और पारदर्शी इलाज ही कैंसर से लड़ने की सबसे बड़ी
                ताकत है — यही डॉ. अजय कुमार की चिकित्सा सोच का मूल आधार है।
              </p>
              <ul className="space-y-2 border-t border-slate-200 pt-4 text-sm font-medium text-slate-700">
                <li>&bull; Clear, transparent communication with patients and families</li>
                <li>&bull; Focus on early detection and rural health education</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Qualifications Section */}
      <section
        id="qualifications"
        className="border-t border-slate-200 bg-[#FAF9F6] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <p className="text-xs font-semibold tracking-[2.5px] text-[#147F7B] uppercase">
              Academic &amp; Medical Credentials
            </p>
            <h2 className="font-serif-display mt-2 text-4xl font-bold text-[#102F46] sm:text-5xl">
              Qualifications
            </h2>
          </div>

          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Column: BHU Campus Photograph with Soft Right Fade */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/4.2] w-full overflow-hidden">
                <Image
                  src="/images/bhu-qualification.jpg"
                  alt="Banaras Hindu University (BHU), Varanasi"
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="scale-[1.48] origin-bottom-left object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#FAF9F6] via-[#FAF9F6]/70 to-transparent"
                />
              </div>
            </div>

            {/* Right Column: Vertical Academic Timeline */}
            <div className="lg:col-span-7">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute top-6 bottom-6 left-6 w-px bg-[#BDA46B]/70"
                />

                <div className="space-y-10">
                  {[
                    {
                      category: "UNDERGRADUATE FOUNDATION",
                      degree: "MBBS",
                      institution: "Verified Medical Institution",
                      description:
                        "Undergraduate medical degree and foundational clinical training.",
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
                  ].map((q, index) => {
                    const Icon = q.icon;
                    return (
                      <div
                        key={q.degree}
                        className={`relative flex items-start gap-6 ${
                          index < 2 ? "border-b border-slate-200/80 pb-10" : ""
                        }`}
                      >
                        <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#BDA46B] bg-[#FAF9F6] text-[#102F46]">
                          <Icon className="h-5 w-5" />
                        </div>

                        <div className="pt-0.5">
                          <p className="text-[11px] font-semibold tracking-[2px] text-[#147F7B] uppercase">
                            {q.category}
                          </p>
                          <h2 className="font-serif-display mt-1 text-3xl font-bold text-[#102F46] sm:text-4xl">
                            {q.degree}
                          </h2>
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
    </div>
    </ScrollReveal>
  );
}
