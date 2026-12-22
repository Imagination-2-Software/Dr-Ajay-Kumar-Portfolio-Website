"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  HeartHandshake,
  HeartPulse,
  Play,
  Ribbon,
  ShieldPlus,
  Users,
} from "lucide-react";

export default function HomeHero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [instantReset, setInstantReset] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setInstantReset(false);
      setActiveSlide((prev) => (prev >= 4 ? 1 : prev + 1));
    }, 2000);
    return () => clearInterval(timer);
  }, [activeSlide]);

  useEffect(() => {
    if (activeSlide === 4) {
      const resetTimer = setTimeout(() => {
        setInstantReset(true);
        setActiveSlide(0);
      }, 700);
      return () => clearTimeout(resetTimer);
    }
  }, [activeSlide]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      setActiveSlide((prev) =>
        diff > 0 ? (prev + 1) % 4 : (prev + 3) % 4
      );
    }
    touchStartX.current = null;
  };

  return (
    <section
      className="relative overflow-hidden"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-label="Hero Slider"
    >
      {/* Slider Track */}
      <div
        className={`flex ${
          instantReset ? "transition-none" : "transition-transform duration-700 ease-in-out"
        }`}
        style={{ transform: `translateX(-${activeSlide * 100}%)` }}
      >
        {/* ================= SLIDE 1 (Unchanged) ================= */}
        <div className="relative w-full shrink-0 overflow-hidden bg-gradient-to-br from-[#eaf3fb] via-[#f4f9fd] to-[#dbeafa]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-10 h-96 w-96 rounded-full bg-[#0047ab]/10 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-12 left-0 h-72 w-72 rounded-full bg-[#0d7a72]/10 blur-3xl"
          />

          <div className="relative z-10 mx-auto max-w-7xl px-4 pt-24 pb-24 sm:px-6 sm:pt-28 sm:pb-28 lg:px-8 lg:pt-32 lg:pb-32">
            <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-6">
              {/* Left Column */}
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3">
                  <span className="hidden h-px w-8 bg-[#0047ab]/40 sm:block" />
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#0047ab]/20 bg-white/90 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#0a2240] shadow-xs">
                    <Ribbon className="h-4 w-4 text-purple-700" />
                    <span>Cancer Awareness Mission</span>
                  </div>
                  <span className="h-px max-w-[120px] flex-1 bg-[#0047ab]/40" />
                </div>

                <h1 className="mt-4 tracking-tight">
                  <span className="block text-4xl leading-[1.05] font-extrabold text-[#0a2240] sm:text-5xl lg:text-[3.75rem]">
                    Cancer Aware
                  </span>
                  <span className="mt-1 flex items-center gap-3 text-5xl leading-[1.02] font-extrabold text-[#0047ab] sm:text-6xl lg:text-[4.5rem]">
                    <span>Bharat</span>
                    <span
                      aria-hidden="true"
                      className="inline-flex h-10 w-10 flex-col overflow-hidden rounded-full border border-slate-300/80 shadow-xs sm:h-12 sm:w-12"
                    >
                      <span className="flex-1 bg-[#FF9933]" />
                      <span className="flex flex-1 items-center justify-center bg-white">
                        <span className="h-2.5 w-2.5 rounded-full border border-[#000080]" />
                      </span>
                      <span className="flex-1 bg-[#138808]" />
                    </span>
                  </span>
                </h1>

                <div className="mt-3 inline-block">
                  <p className="text-base font-semibold italic text-[#0a2240] sm:text-lg">
                    Early Detection... Better Treatment... Healthier India...
                  </p>
                  <div className="mt-1 h-0.5 w-3/4 rounded-full bg-gradient-to-r from-[#FF9933] via-[#FF9933]/70 to-transparent" />
                </div>

                <div className="mt-5 flex items-stretch gap-3">
                  <div className="flex gap-1 py-0.5" aria-hidden="true">
                    <span className="w-1 rounded-full bg-[#FF9933]" />
                    <span className="w-1 rounded-full bg-[#138808]" />
                  </div>
                  <p className="font-hindi text-lg leading-snug font-bold text-[#0a2240] sm:text-xl">
                    आइए, मिलकर बनाएं
                    <br />
                    कैंसर मुक्त भारत का सपना।
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-4 sm:gap-5">
                  <div className="flex flex-col items-center text-center">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#dbeafe] text-[#0a2240]">
                      <Ribbon className="h-5 w-5" />
                    </div>
                    <span className="mt-1.5 text-[11px] leading-tight font-semibold text-[#0a2240]">
                      Spread
                      <br />
                      Awareness
                    </span>
                  </div>

                  <div className="flex flex-col items-center text-center">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#dbeafe] text-[#0a2240]">
                      <HeartHandshake className="h-5 w-5" />
                    </div>
                    <span className="mt-1.5 text-[11px] leading-tight font-semibold text-[#0a2240]">
                      Support
                      <br />
                      Patients
                    </span>
                  </div>

                  <div className="flex flex-col items-center text-center">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#dbeafe] text-[#0a2240]">
                      <HeartPulse className="h-5 w-5" />
                    </div>
                    <span className="mt-1.5 text-[11px] leading-tight font-semibold text-[#0a2240]">
                      Promote
                      <br />
                      Healthy India
                    </span>
                  </div>

                  <div className="hidden h-12 w-px bg-[#0047ab]/30 sm:block" />

                  <p className="text-xs leading-snug font-bold text-[#0a2240] sm:text-sm">
                    Together
                    <br />
                    for a
                    <br />
                    <span className="text-[#0047ab]">Cancer-Free India</span>
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 rounded-full bg-[#0a2240] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#0047ab]"
                  >
                    <span>Explore My Profile</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/hospitals"
                    className="inline-flex items-center gap-2 rounded-full border border-[#0a2240] bg-white/80 px-6 py-3 text-sm font-semibold text-[#0a2240] transition-all duration-200 hover:bg-white"
                  >
                    <span>View Hospitals</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              {/* Right Column */}
              <div className="relative lg:col-span-5 lg:self-end">
                <div className="relative mx-auto flex items-end justify-center lg:max-w-none">
                  <div className="relative h-[420px] w-full sm:h-[500px] lg:h-[580px]">
                    <Image
                      src="/images/dr-ajay-kumar.png"
                      alt="Dr. Ajay Kumar - Surgical Oncologist (MBBS, MS, M.Ch., BHU Varanasi)"
                      fill
                      priority
                      sizes="(max-width: 768px) 100vw, 600px"
                      className="object-cover object-top"
                    />
                  </div>

                  <div className="absolute -top-2 -right-4 hidden flex-col items-center rounded-xl bg-white/85 px-2.5 py-2 text-center shadow-sm backdrop-blur-xs sm:flex lg:-right-6">
                    <Ribbon className="h-10 w-10 text-purple-700" />
                    <p className="mt-1 font-serif text-xs leading-tight font-bold italic text-purple-800">
                      Fight
                      <br />
                      Against
                      <br />
                      Cancer
                    </p>
                    <span className="mt-1 h-0.5 w-10 rounded-full bg-purple-600/60" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Tricolour Wave */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 bottom-0 left-0 z-10 overflow-hidden leading-none"
          >
            <svg
              viewBox="0 0 1440 110"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-14 w-full sm:h-20 lg:h-24"
              preserveAspectRatio="none"
            >
              <path
                d="M0 90 C360 110, 960 40, 1440 10 L1440 110 L0 110 Z"
                fill="#FF9933"
              />
              <path
                d="M0 96 C400 112, 980 56, 1440 28 L1440 110 L0 110 Z"
                fill="#FFFFFF"
              />
              <path
                d="M0 102 C420 114, 1000 72, 1440 46 L1440 110 L0 110 Z"
                fill="#138808"
              />
              <path
                d="M0 107 C460 115, 1040 88, 1440 68 L1440 110 L0 110 Z"
                fill="#0a4da2"
              />
            </svg>
          </div>
        </div>

        {/* ================= SLIDE 2 (Reference Design) ================= */}
        <div className="relative w-full shrink-0 overflow-hidden bg-gradient-to-br from-[#eaf3fb] via-[#f2f8fd] to-[#b9d9f8]">
          {/* Subtle Medical Plus & ECG Graphics on Right */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-16 right-8 hidden opacity-25 lg:block"
          >
            <svg
              width="240"
              height="160"
              viewBox="0 0 240 160"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M140 20 H175 V55 H210 V90 H175 V125 H140 V90 H105 V55 H140 V20 Z"
                fill="#3b82f6"
              />
              <path
                d="M0 95 H55 L70 65 L85 125 L100 50 L115 110 L130 95 H190"
                stroke="#1d4ed8"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="relative z-10 mx-auto max-w-7xl px-4 pt-24 pb-24 sm:px-6 sm:pt-28 sm:pb-28 lg:px-8 lg:pt-32 lg:pb-32">
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
              {/* Left Column */}
              <div className="lg:col-span-7">
                {/* Small Badge */}
                <div className="inline-flex items-center gap-2 rounded-full bg-[#dbeafe]/90 px-4 py-1.5 text-xs font-semibold text-[#0a2240]">
                  <HeartPulse className="h-4 w-4 text-[#0066cc]" />
                  <span>4 Decades of Excellence in Healthcare</span>
                </div>

                {/* Main Heading */}
                <h2 className="font-serif-display mt-5 text-4xl leading-[1.08] font-bold tracking-tight sm:text-5xl lg:text-[4rem]">
                  <span className="block text-[#0a2240]">Healing Lives...</span>
                  <span className="block text-[#0066cc]">
                    Helping the Needy
                  </span>
                </h2>

                {/* Supporting Tagline */}
                <div className="mt-4 inline-block">
                  <p className="text-base font-medium text-slate-700 sm:text-lg">
                    Compassionate Care. Better Health. A Healthier Society.
                  </p>
                  <div className="mt-2 h-0.5 w-24 rounded-full bg-[#0066cc]" />
                </div>

                {/* Buttons */}
                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 rounded-full bg-[#0a2240] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0066cc]"
                  >
                    <span>Explore My Profile</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white/90 px-6 py-3 text-sm font-semibold text-[#0a2240] transition-colors hover:bg-white"
                  >
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#0066cc] text-white">
                      <Play className="h-2.5 w-2.5 fill-current" />
                    </span>
                    <span>Watch Intro</span>
                  </Link>
                </div>

                {/* Bottom Feature Highlights */}
                <div className="mt-9 flex flex-wrap items-center gap-5 sm:gap-6">
                  <div className="flex items-center gap-2.5">
                    <Users className="h-6 w-6 shrink-0 text-[#0066cc]" />
                    <span className="text-xs leading-tight font-semibold text-[#0a2240]">
                      Care &amp; Support
                      <br />
                      with Compassion
                    </span>
                  </div>

                  <div className="hidden h-8 w-px bg-slate-300 sm:block" />

                  <div className="flex items-center gap-2.5">
                    <ShieldPlus className="h-6 w-6 shrink-0 text-[#0066cc]" />
                    <span className="text-xs leading-tight font-semibold text-[#0a2240]">
                      Committed
                      <br />
                      to Easy Access
                    </span>
                  </div>

                  <div className="hidden h-8 w-px bg-slate-300 sm:block" />

                  <div className="flex items-center gap-2.5">
                    <HeartPulse className="h-6 w-6 shrink-0 text-[#0066cc]" />
                    <span className="text-xs leading-tight font-semibold text-[#0a2240]">
                      Together for a
                      <br />
                      Healthier Society
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Column: Doctor Image on Circular Blue Background */}
              <div className="relative lg:col-span-5 lg:self-end">
                <div className="relative mx-auto flex max-w-md items-end justify-center lg:max-w-none">
                  {/* Large Circular Blue Decorative Shape */}
                  <div
                    aria-hidden="true"
                    className="absolute bottom-4 h-[320px] w-[320px] rounded-full bg-gradient-to-tr from-[#3b82f6]/40 to-[#93c5fd]/50 ring-4 ring-white/50 sm:h-[380px] sm:w-[380px]"
                  />
                  <div className="relative z-10 h-[420px] w-full sm:h-[490px] lg:h-[560px]">
                    <Image
                      src="/images/dr-ajay-kumar-slide2.png"
                      alt="Dr. Ajay Kumar"
                      fill
                      sizes="(max-width: 768px) 100vw, 560px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Layered Blue Waves */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 bottom-0 left-0 z-10 overflow-hidden leading-none"
          >
            <svg
              viewBox="0 0 1440 110"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-14 w-full sm:h-20 lg:h-24"
              preserveAspectRatio="none"
            >
              <path
                d="M0 30 C320 100, 960 110, 1440 20 L1440 110 L0 110 Z"
                fill="#FFFFFF"
                fillOpacity="0.6"
              />
              <path
                d="M0 45 C360 108, 1000 105, 1440 35 L1440 110 L0 110 Z"
                fill="#0056b3"
              />
              <path
                d="M0 65 C420 115, 1040 105, 1440 55 L1440 110 L0 110 Z"
                fill="#0a2240"
                fillOpacity="0.35"
              />
            </svg>
          </div>
        </div>

        {/* ================= SLIDE 3 (Cancer Awareness Mission - Hindi) ================= */}
        <div className="relative w-full shrink-0 overflow-hidden bg-gradient-to-br from-[#eaf3fb] via-[#f4f9fd] to-[#cfe4fa]">
          <div className="relative z-10 mx-auto max-w-7xl px-4 pt-24 pb-24 sm:px-6 sm:pt-28 sm:pb-28 lg:px-8 lg:pt-32 lg:pb-32">
            <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-6">
              {/* Left Column: Hindi Content */}
              <div className="lg:col-span-6">
                <div className="flex items-center gap-3">
                  <span className="hidden h-px w-8 bg-[#0047ab]/40 sm:block" />
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#0047ab]/20 bg-white/90 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#0a2240] shadow-xs">
                    <Ribbon className="h-4 w-4 text-purple-700" />
                    <span>Cancer Awareness Mission</span>
                  </div>
                  <span className="h-px max-w-[100px] flex-1 bg-[#0047ab]/40" />
                </div>

                {/* Main Hindi Heading */}
                <h2 className="font-hindi mt-5 text-3xl leading-[1.18] font-extrabold tracking-tight sm:text-4xl lg:text-[2.85rem]">
                  <span className="block text-[#0a2240]">
                    हर जीवन अनमोल है...
                  </span>
                  <span className="block text-[#d99b18]">हर मरीज अपने</span>
                  <span className="block text-[#d99b18]">परिवार जैसा है।</span>
                </h2>
                <div className="mt-1.5 h-1 w-48 rounded-full bg-gradient-to-r from-[#d99b18] via-[#f59e0b] to-transparent" />

                {/* Supporting Hindi Text */}
                <p className="font-hindi mt-4 text-base leading-relaxed font-bold text-[#0a2240] sm:text-lg">
                  कैंसर के खिलाफ जागरूकता,
                  <br />
                  जरूरतमंदों के लिए सेवा और बेहतर स्वास्थ्य का संकल्प!
                </p>

                {/* Three Feature Highlights */}
                <div className="mt-6 flex flex-wrap items-center gap-4 sm:gap-5">
                  <div className="flex flex-col items-center text-center">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#dbeafe] text-[#0047ab]">
                      <ShieldPlus className="h-5 w-5" />
                    </div>
                    <span className="mt-1.5 text-[11px] leading-tight font-semibold text-[#0a2240]">
                      Spread
                      <br />
                      Awareness
                    </span>
                  </div>

                  <div className="flex flex-col items-center text-center">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#dbeafe] text-[#0047ab]">
                      <Users className="h-5 w-5" />
                    </div>
                    <span className="mt-1.5 text-[11px] leading-tight font-semibold text-[#0a2240]">
                      Support
                      <br />
                      Patients
                    </span>
                  </div>

                  <div className="flex flex-col items-center text-center">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#dbeafe] text-[#0047ab]">
                      <HeartPulse className="h-5 w-5" />
                    </div>
                    <span className="mt-1.5 text-[11px] leading-tight font-semibold text-[#0a2240]">
                      Promote
                      <br />
                      Healthy India
                    </span>
                  </div>

                  <div className="hidden h-12 w-px bg-[#0047ab]/30 sm:block" />

                  <p className="text-xs leading-snug font-bold text-[#0a2240] sm:text-sm">
                    Together for a
                    <br />
                    <span className="text-[#0047ab]">Cancer-Free India</span>
                  </p>
                </div>

                {/* CTA Buttons */}
                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 rounded-full bg-[#0a2240] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0047ab]"
                  >
                    <span>Explore My Profile</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/hospitals"
                    className="inline-flex items-center gap-2 rounded-full border border-[#0a2240] bg-white/80 px-6 py-3 text-sm font-semibold text-[#0a2240] transition-colors hover:bg-white"
                  >
                    <span>View Hospitals</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              {/* Right Column: Main Image + Purple Ribbon */}
              <div className="relative lg:col-span-6 lg:self-end">
                <div className="relative mx-auto flex items-end justify-center lg:max-w-none">
                  <div className="relative h-[360px] w-full overflow-hidden rounded-2xl sm:h-[440px] lg:h-[500px]">
                    <Image
                      src="/images/dr-ajay-kumar-slide3.png"
                      alt="Dr. Ajay Kumar Cancer Awareness Mission"
                      fill
                      sizes="(max-width: 768px) 100vw, 620px"
                      className="object-cover object-top"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#eaf3fb] to-transparent"
                    />
                  </div>

                  <div className="absolute -top-2 -right-2 hidden flex-col items-center rounded-xl bg-white/85 px-2.5 py-2 text-center shadow-sm backdrop-blur-xs sm:flex">
                    <Ribbon className="h-10 w-10 text-purple-700" />
                    <p className="mt-1 font-serif text-xs leading-tight font-bold italic text-purple-800">
                      Fight
                      <br />
                      Against
                      <br />
                      Cancer
                    </p>
                    <span className="mt-1 h-0.5 w-10 rounded-full bg-purple-600/60" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Tricolour Wave */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 bottom-0 left-0 z-10 overflow-hidden leading-none"
          >
            <svg
              viewBox="0 0 1440 110"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-14 w-full sm:h-20 lg:h-24"
              preserveAspectRatio="none"
            >
              <path
                d="M0 90 C360 110, 960 40, 1440 10 L1440 110 L0 110 Z"
                fill="#FF9933"
              />
              <path
                d="M0 96 C400 112, 980 56, 1440 28 L1440 110 L0 110 Z"
                fill="#FFFFFF"
              />
              <path
                d="M0 102 C420 114, 1000 72, 1440 46 L1440 110 L0 110 Z"
                fill="#138808"
              />
              <path
                d="M0 107 C460 115, 1040 88, 1440 68 L1440 110 L0 110 Z"
                fill="#0a4da2"
              />
            </svg>
          </div>
        </div>

        {/* ================= SLIDE 4 (Cancer Aware Bharat - Maroon Scrubs) ================= */}
        <div className="relative w-full shrink-0 overflow-hidden bg-gradient-to-br from-[#fdfbf7] via-[#f8f6f0] to-[#f1efe8]">
          {/* Subtle Pink Ribbon on Left */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-16 -left-6 hidden opacity-20 lg:block"
          >
            <Ribbon className="h-36 w-36 text-pink-500" />
          </div>

          <div className="relative z-10 mx-auto max-w-7xl px-4 pt-24 pb-24 sm:px-6 sm:pt-28 sm:pb-24 lg:px-8 lg:pt-32 lg:pb-20">
            <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-6">
              {/* Left Side: Content Area */}
              <div className="lg:col-span-7 lg:origin-left lg:scale-[1.06]">
                {/* Logo + Tagline */}
                <div className="flex flex-wrap items-center gap-4">
                  <div className="flex items-center gap-2.5 rounded-full border-2 border-[#FF9933] bg-white px-4 py-2 shadow-xs">
                    <Ribbon className="h-6 w-6 text-pink-600" />
                    <div className="leading-none">
                      <span className="block text-sm font-extrabold tracking-tight text-[#0a2240]">
                        CANCER
                      </span>
                      <span className="block text-[10px] font-bold tracking-wider text-[#138808]">
                        AWARE BHARAT
                      </span>
                    </div>
                  </div>

                  <div className="h-10 w-px bg-[#0a2240]/30" />

                  <div>
                    <p className="font-hindi text-lg leading-tight font-bold text-[#0a2240] sm:text-xl">
                      जागरूक भारत
                      <br />
                      सशक्त भारत
                    </p>
                    <div className="mt-1 h-1 w-24 rounded-full bg-[#ea580c]" />
                  </div>
                </div>

                {/* Main Hindi Heading */}
                <h2 className="font-hindi mt-6 text-2xl leading-snug font-extrabold text-[#0a2240] sm:text-3xl lg:text-[2.25rem]">
                  <span className="text-[#ea580c]">&ldquo;</span>
                  कैंसर अब लाइलाज नहीं,
                  <br />
                  अगर{" "}
                  <span className="text-[#ea580c]">समय पर इलाज</span>{" "}
                  मिले...
                  <span className="text-[#ea580c]">&rdquo;</span>
                </h2>

                {/* Main Navy Blue Highlight Banner */}
                <div className="mt-5 inline-block rounded-full bg-[#0a2240] px-7 py-3 text-center shadow-sm">
                  <p className="font-hindi text-sm font-bold text-white sm:text-base">
                    गरीबों के लिए{" "}
                    <span className="text-[#facc15]">
                      मुफ्त कैंसर इलाज
                    </span>{" "}
                    की पहल
                  </p>
                </div>

                {/* Three Supporting Information Blocks */}
                <div className="mt-6 flex flex-wrap items-center gap-4 sm:gap-6">
                  <div className="flex flex-col items-center text-center">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#0a2240] shadow-xs">
                      <ShieldPlus className="h-5 w-5 text-[#0047ab]" />
                    </div>
                    <span className="font-hindi mt-1.5 text-xs font-bold text-[#0a2240]">
                      समय पर जांच
                      <br />
                      ही बचाव है
                    </span>
                  </div>

                  <div className="hidden h-10 w-px bg-slate-300 sm:block" />

                  <div className="flex flex-col items-center text-center">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#0a2240] shadow-xs">
                      <Ribbon className="h-5 w-5 text-pink-600" />
                    </div>
                    <span className="font-hindi mt-1.5 text-xs font-bold text-[#0a2240]">
                      कैंसर से लड़ने
                      <br />
                      के लिए जागरूकता
                    </span>
                  </div>

                  <div className="hidden h-10 w-px bg-slate-300 sm:block" />

                  <div className="flex flex-col items-center text-center">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#0a2240] shadow-xs">
                      <HeartPulse className="h-5 w-5 text-red-600" />
                    </div>
                    <span className="font-hindi mt-1.5 text-xs font-bold text-[#0a2240]">
                      सही इलाज
                      <br />
                      ही उम्मीद है
                    </span>
                  </div>
                </div>

                {/* Orange Brush-Stroke Style Doctor Name Banner */}
                <div className="mt-7 inline-block rounded-xl bg-gradient-to-r from-[#ea580c] to-[#f97316] px-6 py-3.5 text-white shadow-sm">
                  <p className="font-serif-display text-2xl leading-tight font-bold">
                    Dr. Ajay Kumar
                  </p>
                  <p className="text-xs font-medium text-white/95">
                    MCh Gold Medalist | IMS BHU
                  </p>
                  <p className="mt-0.5 text-xs font-bold text-[#fef08a]">
                    Cancer Specialist | Senior Surgical Oncologist
                  </p>
                </div>
              </div>

              {/* Right Side: Doctor Photograph */}
              <div className="relative lg:col-span-5 lg:self-end">
                <div className="relative mx-auto h-[400px] w-full max-w-md overflow-hidden rounded-2xl shadow-lg sm:h-[480px] lg:h-[550px] lg:max-w-none">
                  <Image
                    src="/images/dr-ajay-kumar-slide4.png"
                    alt="Dr. Ajay Kumar - MCh Gold Medalist, IMS BHU"
                    fill
                    sizes="(max-width: 768px) 100vw, 560px"
                    className="scale-105 object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Layered Blue Wave (Slide 4 Only) */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute right-0 bottom-0 left-0 z-10 overflow-hidden leading-none transition-all duration-900 ease-out ${
              activeSlide === 3
                ? "translate-y-0 opacity-100"
                : "translate-y-6 opacity-0"
            }`}
          >
            <svg
              viewBox="0 0 1440 120"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-16 w-full sm:h-22 lg:h-28"
              preserveAspectRatio="none"
            >
              <path
                d="M0 40 C360 110, 960 105, 1440 20 L1440 120 L0 120 Z"
                fill="#D9ECFA"
              />
              <path
                d="M0 55 C380 115, 980 108, 1440 36 L1440 120 L0 120 Z"
                fill="#1769C2"
                fillOpacity="0.85"
              />
              <path
                d="M0 70 C420 118, 1020 108, 1440 52 L1440 120 L0 120 Z"
                fill="#0754A6"
              />
              <path
                d="M0 86 C460 120, 1060 110, 1440 70 L1440 120 L0 120 Z"
                fill="#06458B"
              />
            </svg>
          </div>
        </div>

        {/* ================= SLIDE 1 CLONE (For seamless right-to-left loop) ================= */}
        <div className="relative w-full shrink-0 overflow-hidden bg-gradient-to-br from-[#eaf3fb] via-[#f4f9fd] to-[#dbeafa]">
          <div className="relative z-10 mx-auto max-w-7xl px-4 pt-24 pb-24 sm:px-6 sm:pt-28 sm:pb-28 lg:px-8 lg:pt-32 lg:pb-32">
            <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-6">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3">
                  <span className="hidden h-px w-8 bg-[#0047ab]/40 sm:block" />
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#0047ab]/20 bg-white/90 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#0a2240] shadow-xs">
                    <Ribbon className="h-4 w-4 text-purple-700" />
                    <span>Cancer Awareness Mission</span>
                  </div>
                  <span className="h-px max-w-[120px] flex-1 bg-[#0047ab]/40" />
                </div>
                <h1 className="mt-4 tracking-tight">
                  <span className="block text-4xl leading-[1.05] font-extrabold text-[#0a2240] sm:text-5xl lg:text-[3.75rem]">
                    Cancer Aware
                  </span>
                  <span className="mt-1 flex items-center gap-3 text-5xl leading-[1.02] font-extrabold text-[#0047ab] sm:text-6xl lg:text-[4.5rem]">
                    <span>Bharat</span>
                    <span aria-hidden="true" className="inline-flex h-10 w-10 flex-col overflow-hidden rounded-full border border-slate-300/80 shadow-xs sm:h-12 sm:w-12">
                      <span className="flex-1 bg-[#FF9933]" />
                      <span className="flex flex-1 items-center justify-center bg-white">
                        <span className="h-2.5 w-2.5 rounded-full border border-[#000080]" />
                      </span>
                      <span className="flex-1 bg-[#138808]" />
                    </span>
                  </span>
                </h1>
                <div className="mt-3 inline-block">
                  <p className="text-base font-semibold italic text-[#0a2240] sm:text-lg">
                    Early Detection... Better Treatment... Healthier India...
                  </p>
                  <div className="mt-1 h-0.5 w-3/4 rounded-full bg-gradient-to-r from-[#FF9933] via-[#FF9933]/70 to-transparent" />
                </div>
                <div className="mt-5 flex items-stretch gap-3">
                  <div className="flex gap-1 py-0.5" aria-hidden="true">
                    <span className="w-1 rounded-full bg-[#FF9933]" />
                    <span className="w-1 rounded-full bg-[#138808]" />
                  </div>
                  <p className="font-hindi text-lg leading-snug font-bold text-[#0a2240] sm:text-xl">
                    आइए, मिलकर बनाएं
                    <br />
                    कैंसर मुक्त भारत का सपना।
                  </p>
                </div>
              </div>
              <div className="relative lg:col-span-5 lg:self-end">
                <div className="relative mx-auto flex items-end justify-center lg:max-w-none">
                  <div className="relative h-[420px] w-full sm:h-[500px] lg:h-[580px]">
                    <Image
                      src="/images/dr-ajay-kumar.png"
                      alt="Dr. Ajay Kumar"
                      fill
                      sizes="(max-width: 768px) 100vw, 600px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Slider Controls */}
      <button
        type="button"
        onClick={() => setActiveSlide((prev) => (prev + 3) % 4)}
        aria-label="Previous slide"
        className="absolute top-1/2 left-3 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-[#0a2240] shadow-sm transition-colors hover:bg-white sm:flex"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={() => setActiveSlide((prev) => (prev + 1) % 4)}
        aria-label="Next slide"
        className="absolute top-1/2 right-3 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-[#0a2240] shadow-sm transition-colors hover:bg-white sm:flex"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
        {[0, 1, 2, 3].map((idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => {
              setInstantReset(false);
              setActiveSlide(idx);
            }}
            aria-label={`Go to slide ${idx + 1}`}
            className={`h-2.5 rounded-full transition-all ${
              activeSlide % 4 === idx
                ? "w-7 bg-[#0a2240]"
                : "w-2.5 bg-white/80 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
