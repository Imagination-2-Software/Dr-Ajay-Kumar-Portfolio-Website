import Image from "next/image";
import { Heart, HeartHandshake, Ribbon, Stethoscope } from "lucide-react";

export default function CancerAwareBharatSection() {
  return (
    <section
      aria-label="Cancer Aware Bharat"
      className="relative overflow-hidden bg-gradient-to-br from-[#F2F9FF] via-[#E6F5FF] to-[#D6EEFF] pt-16 pb-24 sm:pt-20 sm:pb-28"
    >
      {/* Subtle Medical Plus Symbols */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 right-12 text-3xl font-bold text-[#0756B8]/15 select-none"
      >
        +
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 right-6 text-xl font-bold text-[#0756B8]/15 select-none"
      >
        +
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-1/2 text-2xl font-bold text-[#0756B8]/15 select-none"
      >
        +
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Side (~48%) */}
          <div className="lg:col-span-6">
            {/* Dark-blue Rounded Branding Strip */}
            <div className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#092F61] to-[#0756B8] px-5 py-2.5 shadow-sm">
              <Ribbon className="h-5 w-5 text-[#9B4ACB]" />
              <span className="font-hindi text-base font-bold text-white sm:text-lg">
                कैंसर अवेयर{" "}
                <span className="text-[#F5C928]">भारत</span>
              </span>
            </div>

            {/* Main Serif Heading */}
            <h2 className="font-serif-display mt-6 text-4xl leading-[1.12] font-bold text-[#0756B8] sm:text-5xl lg:text-[3.5rem]">
              Expert Care...
              <br />
              For a Better Life
            </h2>

            {/* White Pill Hindi Awareness Message with EKG Lines */}
            <div className="mt-6 flex items-center gap-3">
              <svg
                aria-hidden="true"
                width="44"
                height="22"
                viewBox="0 0 44 22"
                fill="none"
                className="hidden shrink-0 sm:block"
              >
                <path
                  d="M0 11 H12 L16 3 L21 19 L26 6 L30 11 H44"
                  stroke="#0756B8"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              <div className="rounded-full border border-[#A9DDF4] bg-white px-6 py-2.5 shadow-sm">
                <p className="font-hindi text-sm font-semibold text-[#092F61] sm:text-base">
                  कैंसर से डरें नहीं, जागरूक बनें
                </p>
              </div>

              <svg
                aria-hidden="true"
                width="44"
                height="22"
                viewBox="0 0 44 22"
                fill="none"
                className="hidden shrink-0 sm:block"
              >
                <path
                  d="M0 11 H14 L18 6 L23 19 L28 3 L32 11 H44"
                  stroke="#0756B8"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Supporting Italic Serif Tagline */}
            <div className="mt-5 inline-block">
              <p className="font-serif-display text-lg font-semibold italic text-[#092F61] sm:text-xl">
                Together for a Cancer-Free India
              </p>
              <div className="mt-1.5 h-0.5 w-40 rounded-full bg-[#F5C928]" />
            </div>

            {/* Three Horizontally Aligned Feature Highlights */}
            <div className="mt-8 flex flex-wrap items-center gap-5 sm:gap-7">
              <div className="flex flex-col items-center text-center">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0756B8] text-white shadow-xs">
                  <Stethoscope className="h-5 w-5" />
                </div>
                <span className="mt-2 text-xs leading-tight font-semibold text-[#092F61]">
                  Expert
                  <br />
                  Doctors
                </span>
              </div>

              <div className="hidden h-12 w-px bg-[#A9DDF4] sm:block" />

              <div className="flex flex-col items-center text-center">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0756B8] text-white shadow-xs">
                  <Heart className="h-5 w-5" />
                </div>
                <span className="mt-2 text-xs leading-tight font-semibold text-[#092F61]">
                  Free
                  <br />
                  Treatment
                </span>
              </div>

              <div className="hidden h-12 w-px bg-[#A9DDF4] sm:block" />

              <div className="flex flex-col items-center text-center">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0756B8] text-white shadow-xs">
                  <HeartHandshake className="h-5 w-5" />
                </div>
                <span className="mt-2 text-xs leading-tight font-semibold text-[#092F61]">
                  Better
                  <br />
                  Tomorrow
                </span>
              </div>
            </div>
          </div>

          {/* Right Side (~52%): Large Circular Photograph */}
          <div className="flex justify-center lg:col-span-6 lg:justify-end">
            <div className="relative h-[300px] w-[300px] rounded-full bg-[#A9DDF4]/70 p-2.5 shadow-[0_20px_50px_rgba(7,86,184,0.18)] sm:h-[400px] sm:w-[400px] lg:h-[500px] lg:w-[500px]">
              <div className="relative h-full w-full overflow-hidden rounded-full border-4 border-white bg-white">
                <Image
                  src="/images/cancer-aware-bharat-inauguration.jpg"
                  alt="Dr. Ajay Kumar - Cancer Aware Bharat Inauguration"
                  fill
                  sizes="(max-width: 768px) 300px, (max-width: 1024px) 400px, 500px"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Layered Blue Wave */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 left-0 z-10 overflow-hidden leading-none"
      >
        <svg
          viewBox="0 0 1440 90"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-12 w-full sm:h-16"
          preserveAspectRatio="none"
        >
          <path
            d="M0 30 C400 85, 1000 85, 1440 15 L1440 90 L0 90 Z"
            fill="#0756B8"
          />
          <path
            d="M0 50 C450 90, 1050 85, 1440 35 L1440 90 L0 90 Z"
            fill="#092F61"
          />
        </svg>
      </div>
    </section>
  );
}
