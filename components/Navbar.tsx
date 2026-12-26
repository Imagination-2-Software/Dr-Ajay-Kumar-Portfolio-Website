"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X, Calendar, ChevronDown } from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Achievements", href: "/achievements" },
  { label: "Hospitals", href: "/hospitals" },
  { label: "Case Study", href: "/case-study" },
  { label: "Contact", href: "/contact" },
] as const;

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showFloatingNav, setShowFloatingNav] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setIsScrolled(currentY > 80);

      if (currentY <= 80) {
        setShowFloatingNav(true);
      } else if (currentY < lastScrollY.current) {
        // Upward scroll -> show center pill
        setShowFloatingNav(true);
      } else if (currentY > lastScrollY.current) {
        // Downward scroll -> hide center pill
        setShowFloatingNav(false);
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <header className="absolute top-0 right-0 left-0 z-50 w-full bg-transparent">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Doctor Branding */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3 transition-opacity hover:opacity-90"
          onClick={() => setMobileOpen(false)}
        >
          <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border-2 border-white bg-slate-100 shadow-sm">
            <Image
              src="/images/dr-ajay-kumar-profile.jpg"
              alt="Dr. Ajay Kumar"
              fill
              sizes="44px"
              className="object-cover object-top"
            />
          </div>
          <div className="leading-tight">
            <span className="font-serif-display block text-lg font-bold tracking-tight text-[#0a2240] sm:text-xl">
              Dr. Ajay Kumar
            </span>
            <span className="block text-[11px] font-semibold tracking-wide text-[#9a7b3e]">
              MBBS, MS, M.Ch. (Surgical Oncology)
            </span>
          </div>
        </Link>

        {/* Center: Floating White Pill Navigation */}
        <nav
          aria-label="Main Navigation"
          className={`hidden items-center gap-1 rounded-full border border-slate-200/80 bg-white px-2.5 py-1.5 shadow-sm transition-all duration-300 lg:flex ${
            isScrolled
              ? `fixed top-4 left-1/2 z-50 -translate-x-1/2 shadow-md ${
                  showFloatingNav
                    ? "translate-y-0 opacity-100"
                    : "pointer-events-none -translate-y-24 opacity-0"
                }`
              : ""
          }`}
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href ||
                  pathname?.startsWith(`${item.href}/`);

            if (item.href === "/about") {
              return (
                <div key={item.href} className="group relative">
                  <Link
                    href={item.href}
                    className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-150 ${
                      isActive
                        ? "bg-[#0a2240] text-white"
                        : "text-slate-700 hover:bg-slate-100 hover:text-[#0a2240]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown className="h-3.5 w-3.5 transition-transform duration-150 group-hover:rotate-180" />
                  </Link>
                  <div className="pointer-events-none absolute top-full left-0 pt-2 opacity-0 transition-all duration-150 group-hover:pointer-events-auto group-hover:opacity-100">
                    <div className="min-w-[160px] rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg">
                      <Link
                        href="/about#qualifications"
                        className="block rounded-lg px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-[#0a2240]"
                      >
                        Qualifications
                      </Link>
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? "bg-[#0a2240] text-white"
                    : "text-slate-700 hover:bg-slate-100 hover:text-[#0a2240]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Book an Appointment + Mobile Menu */}
        <div className="flex shrink-0 items-center gap-2.5">
          <Link
            href="/appointment"
            className="group relative hidden items-center gap-2 overflow-hidden rounded-full border-2 border-[#0d3b2e] bg-transparent px-5 py-2 text-sm font-semibold text-white shadow-sm transition-colors duration-500 hover:text-[#0d3b2e] sm:inline-flex"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[#0d3b2e] transition-all duration-500 ease-in-out group-hover:-translate-y-full group-hover:rounded-b-[100%]"
            />
            <Calendar className="relative z-10 h-4 w-4 text-[#86efac] transition-colors duration-500 group-hover:text-[#0d3b2e]" />
            <span className="relative z-10">Book an Appointment</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-md p-2 text-slate-700 hover:bg-white/80 hover:text-[#0a2240] lg:hidden"
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href ||
                    pathname?.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-[#0a2240] text-white"
                      : "text-slate-700 hover:bg-slate-100 hover:text-[#0a2240]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/appointment"
              onClick={() => setMobileOpen(false)}
              className="group relative mt-2 inline-flex items-center justify-center gap-2 overflow-hidden rounded-full border-2 border-[#0d3b2e] bg-transparent px-5 py-2 text-sm font-semibold text-white transition-colors duration-500 hover:text-[#0d3b2e]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[#0d3b2e] transition-all duration-500 ease-in-out group-hover:-translate-y-full group-hover:rounded-b-[100%]"
              />
              <Calendar className="relative z-10 h-4 w-4 text-[#86efac] transition-colors duration-500 group-hover:text-[#0d3b2e]" />
              <span className="relative z-10">Book an Appointment</span>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
