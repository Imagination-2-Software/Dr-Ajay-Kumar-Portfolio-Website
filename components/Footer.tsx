"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";

const FOOTER_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Achievements", href: "/achievements" },
  { label: "Case Study", href: "/case-study" },
  { label: "Hospitals", href: "/hospitals" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  const pathname = usePathname();

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="border-t-4 border-[#0f766e] bg-[#0a2240] text-slate-200">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Doctor Identity */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-4">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-[#5eead4] bg-slate-800">
                <Image
                  src="/images/dr-ajay-kumar-profile.jpg"
                  alt="Dr. Ajay Kumar"
                  fill
                  sizes="56px"
                  className="object-cover object-top"
                />
              </div>
              <div>
                <h2 className="font-serif-display text-2xl font-bold tracking-tight text-white">
                  Dr. Ajay Kumar
                </h2>
                <p className="mt-0.5 text-xs font-medium text-[#5eead4]">
                  MBBS, MS, M.Ch. (Surgical Oncology)
                </p>
              </div>
            </div>
            <p className="mt-3.5 text-xs font-medium text-slate-300">
              Banaras Hindu University (BHU), Varanasi
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              Dedicated to evidence-based surgical oncology care, cancer awareness, and accessible treatment for underserved and rural communities.
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.14em] text-slate-300 uppercase">
              Navigation
            </h3>
            <div className="mt-2 h-0.5 w-8 bg-[#5eead4]/70" />
            <ul className="mt-5 space-y-3">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-300 transition-colors hover:text-[#5eead4] hover:underline underline-offset-4"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hospital Affiliations */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.14em] text-slate-300 uppercase">
              Hospital Affiliations
            </h3>
            <div className="mt-2 h-0.5 w-8 bg-[#5eead4]/70" />
            <ul className="mt-5 space-y-4 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#5eead4]" />
                <div>
                  <p className="font-medium text-white">
                    Chakrapadi Cancer &amp; Multispeciality Hospital Pvt. Ltd.
                  </p>
                  <p className="mt-0.5 text-xs text-slate-400">
                    Mon, Tue, Fri &amp; Sat
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#5eead4]" />
                <div>
                  <p className="font-medium text-white">
                    Saraswati Hospital and Cancer Centre
                  </p>
                  <p className="mt-0.5 text-xs text-slate-400">Sun &amp; Wed</p>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#5eead4]" />
                <div>
                  <p className="font-medium text-white">
                    Chandrawati Devi Chikitsalay &amp; Cancer Centre
                  </p>
                  <p className="mt-0.5 text-xs text-slate-400">Thursday</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.14em] text-slate-300 uppercase">
              Contact
            </h3>
            <div className="mt-2 h-0.5 w-8 bg-[#5eead4]/70" />
            <ul className="mt-5 space-y-3.5 text-sm text-slate-300">
              <li>
                <a
                  href="tel:+918860688606"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#5eead4]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#5eead4]" />
                  +91 88606 88606
                </a>
              </li>
              <li>
                <a
                  href="mailto:mail-ajayadmo@gmail.com"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#5eead4]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#5eead4]" />
                  mail-ajayadmo@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/918860688606"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#5eead4]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#5eead4]" />
                  WhatsApp: +91 88606 88606
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-14 border-t border-slate-700/70 pt-7 text-xs leading-relaxed text-slate-400">
          <p>
            <strong className="text-slate-300">Medical Disclaimer:</strong> The information provided on this portfolio website is for educational and informational purposes only and does not substitute for direct medical consultation, diagnosis, or treatment.
          </p>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-slate-800/80 bg-[#061830]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-4 py-4 text-xs text-slate-400 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>
            &copy; {new Date().getFullYear()} Dr. Ajay Kumar. All rights reserved.
          </p>
          <p className="font-medium text-slate-300">
            Surgical Oncology | Varanasi
          </p>
        </div>
      </div>
    </footer>
  );
}
