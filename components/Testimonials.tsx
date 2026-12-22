"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";

export interface FeedbackItem {
  id: string;
  patient_name: string;
  message: string;
  rating: number;
  created_at: string;
}

export default function Testimonials() {
  const [items, setItems] = useState<FeedbackItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    let active = true;
    fetch("/api/feedback")
      .then((res) => (res.ok ? res.json() : { data: [] }))
      .then((json) => {
        if (active && Array.isArray(json.data)) {
          setItems(json.data);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const total = items.length;
  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  return (
    <section className="bg-[#faf9f6] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#0d7a72] uppercase">
              Patient Feedback
            </p>
            <h2 className="font-serif-display mt-2 text-3xl font-bold text-[#0a2240] sm:text-4xl">
              Words of Trust &amp; Gratitude
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Experiences shared by patients and their families.
            </p>
          </div>

          {total > 1 && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-[#0a2240] transition-colors hover:bg-[#0a2240] hover:text-white"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-[#0a2240] transition-colors hover:bg-[#0a2240] hover:text-white"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          )}
        </div>

        <div className="mt-10">
          {loading ? (
            <p className="text-sm text-slate-500">Loading patient feedback...</p>
          ) : total === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
              <Quote className="mx-auto h-7 w-7 text-[#0d7a72]/60" />
              <p className="mt-3 text-sm text-slate-600">
                Verified patient testimonials will appear here once published
                through the clinic feedback system.
              </p>
            </div>
          ) : (
            <>
              <div className="grid gap-6 md:grid-cols-3">
                {[0, 1, 2]
                  .slice(0, Math.min(3, total))
                  .map((offset) => {
                    const item = items[(index + offset) % total];
                    return (
                      <article
                        key={item.id}
                        className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
                      >
                        <div>
                          <div className="flex items-center gap-1 text-amber-500">
                            {Array.from({ length: item.rating || 5 }).map(
                              (_, i) => (
                                <Star
                                  key={i}
                                  className="h-4 w-4 fill-current"
                                />
                              )
                            )}
                          </div>
                          <p className="mt-4 text-sm leading-relaxed text-slate-700">
                            &ldquo;{item.message}&rdquo;
                          </p>
                        </div>
                        <div className="mt-6 border-t border-slate-100 pt-4">
                          <p className="text-sm font-semibold text-[#0a2240]">
                            {item.patient_name}
                          </p>
                          <p className="text-xs text-slate-500">
                            {new Date(item.created_at).toLocaleDateString(
                              "en-IN",
                              {
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                              }
                            )}
                          </p>
                        </div>
                      </article>
                    );
                  })}
              </div>

              {total > 1 && (
                <div className="mt-6 flex justify-center gap-2">
                  {items.map((item, i) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setIndex(i)}
                      aria-label={`Go to testimonial ${i + 1}`}
                      className={`h-2 rounded-full transition-all ${
                        i === index
                          ? "w-6 bg-[#0a2240]"
                          : "w-2 bg-slate-300 hover:bg-slate-400"
                      }`}
                    />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
