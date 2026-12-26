"use client";

import { useEffect, useState } from "react";
import { ExternalLink, Star } from "lucide-react";
import type { GoogleReviewItem } from "@/app/api/google-reviews/route";

interface GoogleReviewsResponse {
  configured: boolean;
  error?: string;
  rating: number | null;
  userRatingCount: number | null;
  googleMapsUri: string;
  reviews: GoogleReviewItem[];
}

export default function GooglePatientReviews() {
  const [data, setData] = useState<GoogleReviewsResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch("/api/google-reviews")
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (active && json) setData(json);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const mapsUrl =
    data?.googleMapsUri ||
    "https://www.google.com/maps/search/dr+ajay+kumar/@25.3102488,82.985224,13z";

  return (
    <section
      aria-label="Google Patient Reviews"
      className="w-full bg-[#102F59] py-16 text-white sm:py-20"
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

          {/* Live Google Rating Summary (only when returned by API) */}
          {data?.rating !== null && data?.rating !== undefined && (
            <div className="flex items-center gap-4 rounded-xl border border-white/15 bg-white/10 px-5 py-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-white">
                    {data.rating.toFixed(1)}
                  </span>
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < Math.round(data.rating || 0)
                            ? "fill-current"
                            : "opacity-30"
                        }`}
                      />
                    ))}
                  </div>
                </div>
                {data.userRatingCount !== null && (
                  <p className="mt-0.5 text-xs text-slate-300">
                    Based on {data.userRatingCount} Google Reviews
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Review Cards */}
        <div className="mt-10">
          {loading ? (
            <p className="text-sm text-slate-300">Loading Google reviews...</p>
          ) : data?.reviews && data.reviews.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {data.reviews.map((review) => {
                const initials = review.authorName
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase();

                return (
                  <article
                    key={review.id}
                    className="flex flex-col justify-between rounded-xl bg-white p-6 text-slate-800 shadow-sm"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-serif text-3xl leading-none font-bold text-[#B08D4F]">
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
                        {review.authorPhoto ? (
                          <img
                            src={review.authorPhoto}
                            alt={review.authorName}
                            className="h-10 w-10 rounded-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        ) : (
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#102F59] text-xs font-bold text-white">
                            {initials}
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold text-[#102F59]">
                            {review.authorName}
                          </p>
                          <p className="text-xs text-slate-500">
                            {review.relativeTime || "Google Review"}
                          </p>
                        </div>
                      </div>

                      <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400">
                        <span>Google Maps</span>
                        {review.googleMapsUri && (
                          <a
                            href={review.googleMapsUri}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-medium text-[#14468c] hover:underline"
                          >
                            <span>View</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-xl border border-white/15 bg-white/5 p-8 text-center">
              <p className="text-sm text-slate-200">
                {data?.error ||
                  "Live Google reviews will appear here once GOOGLE_MAPS_API_KEY and GOOGLE_PLACE_ID are configured."}
              </p>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-[#102F59] transition-colors hover:bg-slate-100"
              >
                <span>Read All Reviews on Google</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          )}
        </div>

        {/* Bottom Action Buttons & Attribution */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-[#102F59] transition-colors hover:bg-slate-100"
            >
              <span>Read All Google Reviews</span>
              <ExternalLink className="h-4 w-4" />
            </a>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              <span>Write a Review</span>
            </a>
          </div>
          <p className="text-xs text-slate-300">
            Powered by Google Places API &bull; Showing up to 4 most relevant
            reviews
          </p>
        </div>
      </div>
    </section>
  );
}
