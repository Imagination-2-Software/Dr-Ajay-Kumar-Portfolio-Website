import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function DoctorIntroduction() {
  return (
    <section className="border-b border-slate-200/80 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wider text-[#0d7a72] uppercase">
              About Dr. Ajay Kumar
            </p>
            <h2 className="font-serif-display mt-2 text-3xl font-bold text-[#0a2240] sm:text-4xl">
              From Government Service to Dedicated Patient Care
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              With over 10+ years of clinical and surgical experience, Dr. Ajay
              Kumar trained at Banaras Hindu University (BHU), Varanasi, earning
              his MBBS, MS, and M.Ch. in Surgical Oncology.
            </p>
            <Link
              href="/about"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#14468c] transition-colors hover:text-[#0a2240]"
            >
              Read Full Biography
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="space-y-4 lg:col-span-7 lg:pl-8">
            <p className="text-base leading-relaxed text-slate-700">
              Having previously served in government medical service, Dr. Ajay
              Kumar chose to dedicate his career to reaching patients who face
              the greatest barriers to specialized cancer care—including
              providing free treatment to poor and economically weaker
              patients.
            </p>
            <ul className="grid gap-3 pt-2 sm:grid-cols-2">
              {[
                "Evidence-based Surgical Oncology",
                "Rural Cancer Awareness & Screening",
                "Compassionate & Ethical Practice",
                "Support for Economically Weaker Patients",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm font-medium text-slate-700"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0d7a72]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
