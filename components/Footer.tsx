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
    <footer className="border-t border-slate-200 bg-[#0a2240] text-slate-200">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Doctor Identity */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3">
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-[#5eead4] bg-slate-800">
                <Image
                  src="/images/dr-ajay-kumar-profile.jpg"
                  alt="Dr. Ajay Kumar"
                  fill
                  sizes="48px"
                  className="object-cover object-top"
                />
              </div>
              <div>
                <h2 className="font-serif-display text-2xl font-bold text-white">
                  Dr. Ajay Kumar
                </h2>
                <p className="text-xs font-medium text-[#5eead4]">
                  MBBS, MS, M.Ch. (Surgical Oncology)
                </p>
              </div>
            </div>
            <p className="mt-2.5 text-xs text-slate-300">
              Banaras Hindu University (BHU), Varanasi
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              Dedicated to evidence-based surgical oncology care, cancer awareness, and accessible treatment for underserved and rural communities.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-300 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hospital Affiliations */}
          <div>
            <h3 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
              Hospital Affiliations
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#5eead4]" />
                <div>
                  <p className="font-medium text-white">
                    Chakrapadi Cancer &amp; Multispeciality Hospital Pvt. Ltd.
                  </p>
                  <p className="text-xs text-slate-400">
                    Mon, Tue, Fri &amp; Sat
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#5eead4]" />
                <div>
                  <p className="font-medium text-white">
                    Saraswati Hospital and Cancer Centre
                  </p>
                  <p className="text-xs text-slate-400">Sun &amp; Wed</p>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#5eead4]" />
                <div>
                  <p className="font-medium text-white">
                    Chandrawati Devi Chikitsalay &amp; Cancer Centre
                  </p>
                  <p className="text-xs text-slate-400">Thursday</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li>
                <a
                  href="tel:+918860688606"
                  className="inline-flex items-center gap-2 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 text-[#5eead4]" />
                  +91 88606 88606
                </a>
              </li>
              <li>
                <a
                  href="mailto:mail-ajayadmo@gmail.com"
                  className="inline-flex items-center gap-2 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 text-[#5eead4]" />
                  mail-ajayadmo@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/918860688606"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-white"
                >
                  <MessageCircle className="h-4 w-4 text-[#5eead4]" />
                  WhatsApp: +91 88606 88606
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer & Copyright */}
        <div className="mt-10 border-t border-slate-700/70 pt-6 text-xs leading-relaxed text-slate-400">
          <p>
            <strong className="text-slate-300">Medical Disclaimer:</strong> The information provided on this portfolio website is for educational and informational purposes only and does not substitute for direct medical consultation, diagnosis, or treatment.
          </p>
          <div className="mt-4 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
            <p>
              &copy; {new Date().getFullYear()} Dr. Ajay Kumar. All rights reserved.
            </p>
            <p>Surgical Oncology | Varanasi</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
