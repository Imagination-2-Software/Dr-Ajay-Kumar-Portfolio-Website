import type { Metadata } from "next";
import { Calendar, MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import AppointmentForm from "@/components/AppointmentForm";

export const metadata: Metadata = {
  title: "Book an Appointment",
  description:
    "Schedule a consultation with Dr. Ajay Kumar (MBBS, MS, M.Ch. Surgical Oncology) at his affiliated hospitals.",
  alternates: { canonical: "/appointment" },
};

const VISITING_DAYS = [
  {
    hospital: "Chakrapadi Cancer & Multispeciality Hospital Pvt. Ltd.",
    days: "Monday, Tuesday, Friday, Saturday",
  },
  {
    hospital: "Saraswati Hospital and Cancer Centre",
    days: "Sunday, Wednesday",
  },
  {
    hospital: "Chandrawati Devi Chikitsalay & Cancer Centre",
    days: "Thursday",
  },
];

export default function AppointmentPage() {
  return (
    <div className="bg-white">
      <section className="border-b border-slate-200 bg-[#faf9f6] pt-24 pb-8 sm:pt-24 sm:pb-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider text-[#0d7a72] uppercase">
            Consultation Request
          </p>
          <h1 className="font-serif-display mt-2 text-4xl font-bold text-[#0a2240] sm:text-5xl">
            Book an Appointment
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-600">
            Schedule a consultation with Dr. Ajay Kumar.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-6 lg:col-span-4">
            <div className="rounded-xl border border-slate-200 bg-[#faf9f6] p-6">
              <h2 className="font-serif-display text-2xl font-bold text-[#0a2240]">
                Available Visiting Days
              </h2>
              <div className="mt-5 space-y-4">
                {VISITING_DAYS.map((item) => (
                  <div
                    key={item.hospital}
                    className="border-b border-slate-200 pb-4 last:border-b-0 last:pb-0"
                  >
                    <p className="flex items-start gap-2 text-sm font-bold text-[#0a2240]">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#14468c]" />
                      <span>{item.hospital}</span>
                    </p>
                    <p className="mt-1.5 flex items-center gap-2 pl-6 text-xs font-medium text-[#0d7a72]">
                      <Calendar className="h-3.5 w-3.5 shrink-0" />
                      <span>{item.days}</span>
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Direct Contact Details */}
            <div className="rounded-xl border border-slate-200 bg-[#faf9f6] p-6">
              <h2 className="font-serif-display text-2xl font-bold text-[#0a2240]">
                Direct Contact
              </h2>
              <div className="mt-4 space-y-3.5 text-sm">
                <a
                  href="tel:+918860688606"
                  className="flex items-center gap-2.5 text-slate-700 transition-colors hover:text-[#0a2240]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#0d7a72]" />
                  <span>+91 88606 88606</span>
                </a>
                <a
                  href="mailto:mail-ajayadmo@gmail.com"
                  className="flex items-center gap-2.5 text-slate-700 transition-colors hover:text-[#0a2240]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#0d7a72]" />
                  <span>mail-ajayadmo@gmail.com</span>
                </a>
                <a
                  href="https://wa.me/918860688606"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-slate-700 transition-colors hover:text-[#0a2240]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#16a34a]" />
                  <span>WhatsApp: +91 88606 88606</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <AppointmentForm />
          </div>
        </div>
      </section>
    </div>
  );
}
