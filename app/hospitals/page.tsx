import type { Metadata } from "next";
import { MapPin, Calendar, AlertCircle } from "lucide-react";
import HospitalsMap, { type HospitalLocation } from "@/components/HospitalsMap";

export const metadata: Metadata = {
  title: "Hospitals",
  description:
    "Verified hospital affiliations and consultation days for Dr. Ajay Kumar: Chakrapadi Cancer & Multispeciality Hospital, Saraswati Hospital, and Chandrawati Devi Chikitsalay.",
  alternates: { canonical: "/hospitals" },
};

const HOSPITALS: (HospitalLocation & { addressNote: string })[] = [
  {
    name: "Chakrapadi Cancer & Multispeciality Hospital Pvt. Ltd.",
    days: "Monday, Tuesday, Friday and Saturday",
    addressNote: "Address requires verification",
    lat: 25.3176,
    lng: 82.9739,
  },
  {
    name: "Saraswati Hospital and Cancer Centre",
    days: "Sunday and Wednesday",
    addressNote: "Address requires verification",
    lat: 25.328,
    lng: 82.989,
  },
  {
    name: "CHANDRAWATI DEVI CHIKITSALAY & CANCER CENTRE",
    days: "Thursday",
    addressNote: "Address requires verification",
    lat: 25.305,
    lng: 82.96,
  },
];

export default function HospitalsPage() {
  return (
    <div className="bg-white">
      <section className="border-b border-slate-200 bg-[#faf9f6] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider text-[#0d7a72] uppercase">
            Verified Affiliations
          </p>
          <h1 className="font-serif-display mt-2 text-4xl font-bold text-[#0a2240] sm:text-5xl">
            Hospitals &amp; Consultation Schedule
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-600">
            Dr. Ajay Kumar&apos;s three verified hospital affiliations and weekly
            availability.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {HOSPITALS.map((h) => (
              <article
                key={h.name}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#faf9f6] p-6"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0a2240] text-white">
                    <MapPin className="h-5 w-5 text-[#5eead4]" />
                  </div>
                  <h2 className="mt-4 text-lg font-bold text-[#0a2240]">
                    {h.name}
                  </h2>
                  <div className="mt-3 flex items-start gap-2 text-sm font-medium text-[#0d7a72]">
                    <Calendar className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{h.days}</span>
                  </div>
                </div>

                <div className="mt-5 border-t border-slate-200 pt-4 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1.5">
                    <AlertCircle className="h-3.5 w-3.5 text-slate-400" />
                    {h.addressNote}
                  </span>
                </div>
              </article>
            ))}
          </div>

          <div>
            <h2 className="font-serif-display mb-4 text-2xl font-bold text-[#0a2240]">
              Hospital Locations Map
            </h2>
            <HospitalsMap hospitals={HOSPITALS} />
          </div>
        </div>
      </section>
    </div>
  );
}
