"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, Star } from "lucide-react";

interface PatientReview {
  authorName: string;
  rating: number;
  relativeTime: string;
  text: string;
}

const GOOGLE_MAPS_LINK = "https://share.google/2cyxxE2BcmqGwnHJa";

const VERIFIED_GOOGLE_REVIEWS: PatientReview[] = [
  {
    authorName: "Rakesh Saroj",
    rating: 5,
    relativeTime: "3 weeks ago",
    text: "Dr Ajay sir ka behavior bhut he achha bhut sare hospital hmne visit kra alg alg shahar se gav tak mumbai se bhi dekh k aa gya yha jaise doctor kahi nhi h.",
  },
  {
    authorName: "Surendra Sah",
    rating: 5,
    relativeTime: "3 weeks ago",
    text: "Dr. Ajay sir ka behaviour bhut he achha h... family member ki trh baat sunte h inke jaise doctor aaj kl milna muskil h ekdm humble ar down to earth kind of.",
  },
  {
    authorName: "Ravindar Rabindargond",
    rating: 5,
    relativeTime: "a month ago",
    text: "Dr. Ajay sir se bhut santust bhut he achhe surgen h ...chemo ka ilaj chl rha 7 bar chemo kra chuke. Khana ...saaf safai staff sb se bhut khus h, santust hai bhut he ache doctor hai Dr. Ajay Sir.",
  },
  {
    authorName: "Shyam sagar Vishwakarma",
    rating: 5,
    relativeTime: "a week ago",
    text: "Dr Ajay sir ka behaviour bhut he achha, bhut he humble hai patient ki care ar patient ke preshaani ko aaram se sunte hai samjhte hai.",
  },
  {
    authorName: "Vikashpd",
    rating: 5,
    relativeTime: "2 weeks ago",
    text: "Dr Ajay sir is the best onco surgeon in India, best in behaviour and a great human being who think and support for mankind. Very Generous man we have ever met.",
  },
  {
    authorName: "Abhishek Raj Kumar",
    rating: 5,
    relativeTime: "a week ago",
    text: "Dr Ajay sir ka behaviour achha lga ...yha 3 mahine se ilaaj krwa rhe hai response achha mil rha ... satisfied hai ilaaj se.",
  },
  {
    authorName: "Pintu Yadav",
    rating: 5,
    relativeTime: "4 weeks ago",
    text: "Dr Ajay Sir bhut he achhe surgeon hai, sir baat ar bevhaar me bhut he achhe h. jainpir se hai ...5wa chemo chal rha yha se achha response hai.",
  },
  {
    authorName: "Rajkumar Yadav",
    rating: 5,
    relativeTime: "3 days ago",
    text: "Dr Ajay sir's behavior great, satisfied with staffs and with treatment. Good experience from here highly recommended.",
  },
  {
    authorName: "payal simgh",
    rating: 5,
    relativeTime: "3 weeks ago",
    text: "dr Ajay sir ka behaviour bhut he achha h, ache se marij ki dekh bhal krte h baat bhut achhe se krte h santush h yha k illaaj se.",
  },
  {
    authorName: "Hariram Nishad",
    rating: 5,
    relativeTime: "11 months ago",
    text: "Ajay sir m b b s d,k banarash chakarpadhi hospital kayansar ka bahut achcha ilaj karate hai aur yaha par aisman kardh ki shubidha upalbadh hai mai hariram nishad apne papa ji ki ilaj kara raha hu.",
  },
  {
    authorName: "Neha Kumari",
    rating: 5,
    relativeTime: "4 weeks ago",
    text: "Doctor Ajay Sir bhut he achhe onoco surgeon hai varanasi ke. Chemo chl rha mere patient ka yha se ....response achha h.",
  },
  {
    authorName: "Swastik Prajapati",
    rating: 5,
    relativeTime: "a month ago",
    text: "Dr. Ajay sir ka behaviour bhut he achhha hai aise, bhut he achhe surgeon hai hm yha k doctor ar services se khus h santust hai.",
  },
  {
    authorName: "Praveen Prajapati",
    rating: 5,
    relativeTime: "8 months ago",
    text: "Best oncologist surgeon in the whole Purvanchal. He treat the patient like his family member and the management of his hospital is also excellence. And the sir was do the more miracle in onco field and keep going in further also.",
  },
  {
    authorName: "Shashikala Sharma",
    rating: 5,
    relativeTime: "a month ago",
    text: "Dr Ajay sir ka behavior bhut he accha hmara yha 2 time chemo chal rha dr. Aajay ke ilaj se santust hai.",
  },
  {
    authorName: "Sarita Kumari",
    rating: 5,
    relativeTime: "3 weeks ago",
    text: "Dr Ajay Sir ka behavior Kafi achha hai, baat achhe se krte h samjhate h. PURVANCHAL ke achhe surgeon h.",
  },
  {
    authorName: "Beby Kumari",
    rating: 5,
    relativeTime: "a month ago",
    text: "Dr. Ajar sir ka vyvhar bhut he achha h .... doctor sahab ne humare marij ko thik kr deeya h.",
  },
  {
    authorName: "Anup Kumar",
    rating: 5,
    relativeTime: "a month ago",
    text: "Dr. Ajay sir achhe doctors 6 mahine pahle surgery Hui thi ...dubara aaye h chemo ke liye.",
  },
  {
    authorName: "Sharda prasad Prajapati",
    rating: 5,
    relativeTime: "a month ago",
    text: "Dr Ajay sir bhut achhe...yha ke ilaj se santush hai. Yha se operation hua h maa ka chemo chal rha h.",
  },
  {
    authorName: "Sanjay Vishwakarma",
    rating: 5,
    relativeTime: "a month ago",
    text: "Dr. Ajay sir ilaaj achha krte hai, vyvhaar bhut he achha h, marij se achhe se samjhate h achhe se btate hai family member ki trh.",
  },
];

export default function GooglePatientReviews() {
  const [mobileIndex, setMobileIndex] = useState(0);
  const activeReview = VERIFIED_GOOGLE_REVIEWS[mobileIndex];
  const activeInitials = activeReview.authorName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  function prevReview() {
    setMobileIndex((i) =>
      i === 0 ? VERIFIED_GOOGLE_REVIEWS.length - 1 : i - 1
    );
  }

  function nextReview() {
    setMobileIndex((i) =>
      i === VERIFIED_GOOGLE_REVIEWS.length - 1 ? 0 : i + 1
    );
  }

  return (
    <section
      aria-label="Google Patient Reviews"
      className="w-full overflow-hidden bg-[#102F59] py-16 text-white sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Introduction */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[2.5px] text-[#E5C158] uppercase">
              GOOGLE PATIENT REVIEWS
            </p>
            <h2 className="font-serif-display mt-2 text-3xl font-bold text-white sm:text-4xl">
              Stories of Care, Trust &amp; Recovery
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              Every experience tells a story. Discover what patients and their
              families have to say about their journey with us.
            </p>
          </div>

          <div className="flex items-center gap-4 rounded-xl border border-white/15 bg-white/10 px-5 py-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-white">5.0</span>
                <div className="flex items-center gap-0.5 text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
              </div>
              <p className="mt-0.5 text-xs text-slate-300">
                19 Verified Google Reviews
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Only: 1 Review Card at a Time with Left/Right Arrows */}
      <div className="mt-10 px-4 md:hidden">
        <article className="mx-auto flex w-full max-w-[330px] flex-col justify-between rounded-xl bg-white p-6 text-slate-800 shadow-sm">
          <div>
            <div className="flex items-center justify-between">
              <span
                aria-hidden="true"
                className="font-serif text-3xl leading-none font-bold text-[#E5C158]"
              >
                &ldquo;
              </span>
              <div className="flex items-center gap-0.5 text-amber-500">
                {Array.from({ length: activeReview.rating }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" />
                ))}
              </div>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {activeReview.text}
            </p>
          </div>

          <div className="mt-6 border-t border-slate-100 pt-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#102F59] text-xs font-bold text-white">
                {activeInitials}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-[#102F59]">
                  {activeReview.authorName}
                </p>
                <p className="text-xs text-slate-500">
                  {activeReview.relativeTime}
                </p>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400">
              <span>Google Maps</span>
              <a
                href={GOOGLE_MAPS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[#14468c] hover:underline"
              >
                <span>View on Google</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </article>

        <div className="mt-5 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={prevReview}
            aria-label="Previous review"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white transition-colors hover:bg-white/20"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <span className="text-xs font-semibold text-slate-300">
            {mobileIndex + 1} / {VERIFIED_GOOGLE_REVIEWS.length}
          </span>
          <button
            type="button"
            onClick={nextReview}
            aria-label="Next review"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white transition-colors hover:bg-white/20"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Desktop & Tablet: Continuous Right-to-Left Marquee (Unchanged) */}
      <div className="news-marquee-wrapper mt-10 hidden w-full overflow-hidden md:block">
        <div
          className="animate-news-marquee flex w-max gap-6 px-4"
          style={{ animationDuration: "55s" }}
        >
          {[...VERIFIED_GOOGLE_REVIEWS, ...VERIFIED_GOOGLE_REVIEWS].map(
            (review, idx) => {
              const isDuplicate = idx >= VERIFIED_GOOGLE_REVIEWS.length;
              const initials = review.authorName
                .split(" ")
                .map((n) => n[0])
                .join("")
                .slice(0, 2)
                .toUpperCase();

              return (
                <article
                  key={`${review.authorName}-${idx}`}
                  aria-hidden={isDuplicate ? true : undefined}
                  className="flex w-[290px] shrink-0 flex-col justify-between rounded-xl bg-white p-6 text-slate-800 shadow-sm sm:w-[330px]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        aria-hidden="true"
                        className="font-serif text-3xl leading-none font-bold text-[#E5C158]"
                      >
                        &ldquo;
                      </span>
                      <div className="flex items-center gap-0.5 text-amber-500">
                        {Array.from({ length: review.rating }).map((_, i) => (
                          <Star key={i} className="h-3.5 w-3.5 fill-current" />
                        ))}
                      </div>
                    </div>

                    <p className="mt-3 line-clamp-5 text-sm leading-relaxed text-slate-600">
                      {review.text}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-slate-100 pt-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#102F59] text-xs font-bold text-white">
                        {initials}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-[#102F59]">
                          {review.authorName}
                        </p>
                        <p className="text-xs text-slate-500">
                          {review.relativeTime}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400">
                      <span>Google Maps</span>
                      <a
                        href={GOOGLE_MAPS_LINK}
                        target="_blank"
                        rel="noopener noreferrer"
                        tabIndex={isDuplicate ? -1 : 0}
                        className="inline-flex items-center gap-1 font-medium text-[#14468c] hover:underline"
                      >
                        <span>View on Google</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            }
          )}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Google Attribution & Action Buttons */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={GOOGLE_MAPS_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-[#102F59] shadow-xs transition-colors hover:bg-slate-100"
            >
              <span>Read All Google Reviews</span>
              <ExternalLink className="h-4 w-4" />
            </a>
            <a
              href={GOOGLE_MAPS_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              <span>Write a Review</span>
            </a>
          </div>
          <p className="text-xs text-slate-400">
            Verified Patient Reviews • Google Maps
          </p>
        </div>
      </div>
    </section>
  );
}
