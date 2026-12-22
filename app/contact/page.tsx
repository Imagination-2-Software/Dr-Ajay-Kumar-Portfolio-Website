import type { Metadata } from "next";
import { Mail, Phone, MessageCircle } from "lucide-react";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Dr. Ajay Kumar via email (mail-ajayadmo@gmail.com), phone (+91 88606 88606), WhatsApp, or the online enquiry form.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="bg-white">
      <section className="border-b border-slate-200 bg-[#faf9f6] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider text-[#0d7a72] uppercase">
            Get in Touch
          </p>
          <h1 className="font-serif-display mt-2 text-4xl font-bold text-[#0a2240] sm:text-5xl">
            Contact Dr. Ajay Kumar
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-600">
            For medical enquiries, awareness initiatives, or hospital
            consultation information, please reach out directly.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-[#faf9f6] p-6">
              <h2 className="font-serif-display text-2xl font-bold text-[#0a2240]">
                Direct Contact Details
              </h2>
              <div className="mt-6 space-y-5 text-sm">
                <a
                  href="tel:+918860688606"
                  className="flex items-start gap-3 text-slate-700 transition-colors hover:text-[#0a2240]"
                >
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#0d7a72]" />
                  <div>
                    <p className="font-semibold text-[#0a2240]">Phone</p>
                    <p>+91 88606 88606</p>
                  </div>
                </a>

                <a
                  href="mailto:mail-ajayadmo@gmail.com"
                  className="flex items-start gap-3 text-slate-700 transition-colors hover:text-[#0a2240]"
                >
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#0d7a72]" />
                  <div>
                    <p className="font-semibold text-[#0a2240]">Email</p>
                    <p>mail-ajayadmo@gmail.com</p>
                  </div>
                </a>

                <a
                  href="https://wa.me/918860688606"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-slate-700 transition-colors hover:text-[#0a2240]"
                >
                  <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#16a34a]" />
                  <div>
                    <p className="font-semibold text-[#0a2240]">WhatsApp</p>
                    <p>+91 88606 88606</p>
                  </div>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
