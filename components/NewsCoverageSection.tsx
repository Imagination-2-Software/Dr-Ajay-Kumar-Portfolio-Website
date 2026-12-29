"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";

interface NewsPublication {
  serial: string;
  name: string;
  monogram: string;
  logo?: string;
  summary: string;
  type: string;
  country: string;
  audience: string;
  url: string;
  bgClass: string;
}

const PUBLICATIONS: NewsPublication[] = [
  {
    serial: "#01",
    name: "UP 18 News (PR)",
    monogram: "UP",
    logo: "/images/up18-logo.png",
    summary:
      "BHU Gold Medalist Dr. Ajay Kumar takes a unique initiative, reaching out to underprivileged cancer patients door-to-door in Majhwan.",
    type: "News Portal",
    country: "India",
    audience: "104,760 visits/month",
    url: "https://up18news.com/bhu-gold-medalist-dr-ajay-kumar-takes-a-unique-initiative-reaching-out-to-underprivileged-cancer-patients-door-to-door-in-majhwan/",
    bgClass: "bg-gradient-to-br from-[#0f766e] to-[#115e59]",
  },
  {
    serial: "#02",
    name: "Trend Trackers",
    monogram: "TT",
    logo: "/images/trend-trackers-logo.png",
    summary:
      "Dedicated door-to-door cancer awareness and consultation drive for rural and economically weaker families in Majhwan.",
    type: "News Portal",
    country: "India, United Kingdom",
    audience: "2,000 visits/month",
    url: "https://www.trendtrackers.in/bhu-gold-medalist-dr-ajay-kumar-takes-a-unique-initiative-reaching-out-to-underprivileged-cancer-patients-door-to-door-in-majhwan",
    bgClass: "bg-gradient-to-br from-[#0a2e5c] to-[#0f4c81]",
  },
  {
    serial: "#03",
    name: "up-patrika",
    monogram: "U",
    logo: "/images/up-patrika-logo.png",
    summary:
      "Highlighting Dr. Ajay Kumar's mission to bring early cancer detection and timely surgical guidance to underserved communities.",
    type: "News Portal",
    country: "India",
    audience: "6,720 visits/month",
    url: "https://up-patrika.com/lifestyle/bhu-gold-medalist-dr-ajay-kumar-takes-a-unique-initiative-reaching-out-to-underprivileged-cancer-patients-door-to-door-in-majhwan/",
    bgClass: "bg-gradient-to-br from-[#c2410c] to-[#ea580c]",
  },
  {
    serial: "#04",
    name: "Delhi Morning Tribune",
    monogram: "DM",
    logo: "/images/delhi-morning-tribune-logo.png",
    summary:
      "Coverage of Dr. Ajay Kumar's compassionate outreach supporting underprivileged cancer patients directly at their doorsteps.",
    type: "News Portal",
    country: "India",
    audience: "5,610 visits/month",
    url: "https://delhimorningtribune.com/lifestyle/bhu-gold-medalist-dr-ajay-kumar-takes-a-unique-initiative-reaching-out-to-underprivileged-cancer-patients-door-to-door-in-majhwan/",
    bgClass: "bg-gradient-to-br from-[#4c1d95] to-[#6d28d9]",
  },
  {
    serial: "#05",
    name: "Hola Mumbai",
    monogram: "HM",
    logo: "/images/hola-mumbai-logo.png",
    summary:
      "Feature on BHU Gold Medalist Dr. Ajay Kumar's rural healthcare initiative in Majhwan promoting accessible oncology care.",
    type: "News Portal",
    country: "India, United States of America",
    audience: "6,120 visits/month",
    url: "https://holamumbai.com/lifestyle/bhu-gold-medalist-dr-ajay-kumar-takes-a-unique-initiative-reaching-out-to-underprivileged-cancer-patients-door-to-door-in-majhwan/",
    bgClass: "bg-gradient-to-br from-[#9f1239] to-[#e11d48]",
  },
  {
    serial: "#06",
    name: "Kanpur Live",
    monogram: "KL",
    logo: "/images/kanpur-live-logo.png",
    summary:
      "Reporting on Dr. Ajay Kumar's grassroots efforts to educate families on early cancer symptoms and free treatment support.",
    type: "News Portal",
    country: "India",
    audience: "2,000 visits/month",
    url: "https://kanpurlive.in/bhu-gold-medalist-dr-ajay-kumar-takes-a-unique-initiative-reaching-out-to-underprivileged-cancer-patients-door-to-door-in-majhwan/",
    bgClass: "bg-gradient-to-br from-[#854d0e] to-[#b45309]",
  },
  {
    serial: "#07",
    name: "Delhi News Now",
    monogram: "DN",
    logo: "/images/delhi-news-now-logo.png",
    summary:
      "Spotlight on Dr. Ajay Kumar's commitment to bridging the gap between specialized surgical oncology and rural patients.",
    type: "News Portal",
    country: "India",
    audience: "5,910 visits/month",
    url: "https://delhinewsnow.com/lifestyle/bhu-gold-medalist-dr-ajay-kumar-takes-a-unique-initiative-reaching-out-to-underprivileged-cancer-patients-door-to-door-in-majhwan/",
    bgClass: "bg-gradient-to-br from-[#1e3a8a] to-[#1d4ed8]",
  },
  {
    serial: "#08",
    name: "MP Guardian",
    monogram: "MG",
    logo: "/images/mp-guardian-logo.png",
    summary:
      "Recognition of Dr. Ajay Kumar's door-to-door medical outreach helping needy cancer patients in Majhwan and nearby villages.",
    type: "News Portal",
    country: "India",
    audience: "7,740 visits/month",
    url: "https://mpguardian.com/bhu-gold-medalist-dr-ajay-kumar-takes-a-unique-initiative-reaching-out-to-underprivileged-cancer-patients-door-to-door-in-majhwan/",
    bgClass: "bg-gradient-to-br from-[#065f46] to-[#047857]",
  },
  {
    serial: "#09",
    name: "Rajasthan Mirror",
    monogram: "RM",
    logo: "/images/rajasthan-mirror-logo.png",
    summary:
      "Story on how Dr. Ajay Kumar's Cancer Aware Bharat mission empowers rural communities with timely medical guidance.",
    type: "News Portal",
    country: "India",
    audience: "5,760 visits/month",
    url: "https://rajasthanmirror.com/lifestyle/bhu-gold-medalist-dr-ajay-kumar-takes-a-unique-initiative-reaching-out-to-underprivileged-cancer-patients-door-to-door-in-majhwan/",
    bgClass: "bg-gradient-to-br from-[#701a75] to-[#a21caf]",
  },
  {
    serial: "#10",
    name: "MP Newsline",
    monogram: "MN",
    logo: "/images/mp-newsline-logo.png",
    summary:
      "Highlighting Dr. Ajay Kumar's dedication to ethical, patient-centered cancer care for underprivileged families.",
    type: "News Portal",
    country: "India",
    audience: "4,890 visits/month",
    url: "https://mpnewsline.com/lifestyle/bhu-gold-medalist-dr-ajay-kumar-takes-a-unique-initiative-reaching-out-to-underprivileged-cancer-patients-door-to-door-in-majhwan/",
    bgClass: "bg-gradient-to-br from-[#312e81] to-[#4338ca]",
  },
];

function NewsCard({
  item,
  isDuplicate = false,
}: {
  item: NewsPublication;
  isDuplicate?: boolean;
}) {
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={isDuplicate ? -1 : 0}
      aria-hidden={isDuplicate ? true : undefined}
      className={`group flex h-[270px] w-[300px] shrink-0 flex-col justify-between rounded-2xl p-6 text-white shadow-md transition-transform duration-300 hover:-translate-y-1 sm:w-[320px] ${item.bgClass}`}
    >
      {/* Top: Publication Name & Logo */}
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-serif-display text-xl leading-snug font-bold text-white">
          {item.name}
        </h3>
        {item.logo ? (
          <div className="relative h-9 w-16 shrink-0 overflow-hidden rounded-lg bg-white p-1 shadow-xs">
            <Image
              src={item.logo}
              alt={item.name}
              fill
              sizes="64px"
              className="object-contain p-0.5"
            />
          </div>
        ) : (
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-xs font-extrabold text-[#0a2240] shadow-xs">
            {item.monogram}
          </span>
        )}
      </div>

      {/* Middle: News Coverage Summary */}
      <p className="text-sm leading-relaxed text-white/90">
        {item.summary}
      </p>

      {/* Bottom: Read Coverage & Serial Number */}
      <div className="flex items-center justify-between border-t border-white/20 pt-3.5 text-xs">
        <span className="inline-flex items-center gap-1.5 font-bold tracking-wider uppercase">
          READ COVERAGE
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
        <span className="font-semibold text-white/80">{item.serial}</span>
      </div>
    </a>
  );
}

export default function NewsCoverageSection() {
  const [mobileIndex, setMobileIndex] = useState(0);

  function prevCard() {
    setMobileIndex((i) => (i === 0 ? PUBLICATIONS.length - 1 : i - 1));
  }

  function nextCard() {
    setMobileIndex((i) => (i === PUBLICATIONS.length - 1 ? 0 : i + 1));
  }

  return (
    <section
      aria-label="Dr. Ajay Kumar in the News"
      className="overflow-hidden bg-[#faf9f6] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-semibold tracking-[2.5px] text-[#0d7a72] uppercase">
          Media Coverage &amp; Press Recognition
        </p>
        <h2 className="font-serif-display mt-2 text-3xl font-bold text-[#0a2240] sm:text-4xl">
          Dr. Ajay Kumar in the News
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
          BHU Gold Medalist Dr. Ajay Kumar takes a unique initiative, reaching
          out to underprivileged cancer patients door-to-door in Majhwan.
        </p>
      </div>

      {/* Mobile Only: 1 Card at a Time with Left/Right Arrows */}
      <div className="mt-10 px-4 md:hidden">
        <div className="mx-auto flex max-w-[330px] justify-center">
          <NewsCard item={PUBLICATIONS[mobileIndex]} />
        </div>
        <div className="mt-5 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={prevCard}
            aria-label="Previous news card"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-[#0a2240] shadow-xs transition-colors hover:bg-slate-50"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <span className="text-xs font-semibold text-slate-500">
            {mobileIndex + 1} / {PUBLICATIONS.length}
          </span>
          <button
            type="button"
            onClick={nextCard}
            aria-label="Next news card"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-[#0a2240] shadow-xs transition-colors hover:bg-slate-50"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Desktop & Tablet: Seamless Infinite Horizontal Carousel (Unchanged) */}
      <div className="news-marquee-wrapper relative mt-10 hidden w-full overflow-hidden md:block">
        <div className="animate-news-marquee flex w-max gap-6 px-3">
          {PUBLICATIONS.map((item) => (
            <NewsCard key={item.serial} item={item} />
          ))}
          {PUBLICATIONS.map((item) => (
            <NewsCard
              key={`dup-${item.serial}`}
              item={item}
              isDuplicate
            />
          ))}
        </div>
      </div>
    </section>
  );
}
