"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, Facebook, Loader2 } from "lucide-react";
import type { FacebookReelItem } from "@/app/api/facebook-reels/route";

const FACEBOOK_PAGE_URL =
  "https://www.facebook.com/p/Dr-Ajay-Kumar-Cancer-Surgeon-Chunar-MirzapurVaranasi-61590328393443/";

const INITIAL_REELS: FacebookReelItem[] = [
  {
    id: "1138437645865861",
    permalink_url: "https://www.facebook.com/reel/1138437645865861",
    created_time: "2026-01-04T00:00:00Z",
  },
  {
    id: "1635808907794959",
    permalink_url: "https://www.facebook.com/reel/1635808907794959",
    created_time: "2026-01-03T00:00:00Z",
  },
  {
    id: "2615083968967416",
    permalink_url: "https://www.facebook.com/reel/2615083968967416",
    created_time: "2026-01-02T00:00:00Z",
  },
  {
    id: "1721361872857024",
    permalink_url: "https://www.facebook.com/reel/1721361872857024",
    created_time: "2026-01-01T00:00:00Z",
  },
];

function FacebookReelCard({ reel }: { reel: FacebookReelItem }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [embedWidth, setEmbedWidth] = useState(320);

  const isLandscape = reel.id === "1635808907794959";
  const embedUrl = `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(
    reel.permalink_url
  )}&show_text=false&autoplay=false&width=${embedWidth}`;

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const updateWidth = () => {
      if (el.clientWidth > 0) {
        setEmbedWidth(Math.round(el.clientWidth));
      }
    };
    updateWidth();

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          updateWidth();
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className="group mx-auto flex w-full max-w-[340px] flex-col overflow-hidden rounded-xl border border-slate-200 bg-[#faf9f6] transition-shadow duration-200 hover:shadow-md sm:max-w-none"
    >
      <div className="relative flex aspect-[9/16] w-full items-center justify-center overflow-hidden bg-slate-900">
        {!isLoaded && !hasError && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
            <Loader2 className="h-6 w-6 animate-spin text-[#5eead4]" />
            <span className="mt-2 text-xs text-slate-300">
              Loading video...
            </span>
          </div>
        )}

        {hasError ? (
          <div className="flex flex-col items-center justify-center p-4 text-center text-white">
            <p className="text-xs text-slate-300">
              Unable to load Facebook embed.
            </p>
            <a
              href={reel.permalink_url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 rounded-md bg-[#14468c] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#0a2240]"
            >
              Watch on Facebook
            </a>
          </div>
        ) : (
          shouldLoad && (
            <iframe
              src={embedUrl}
              title={`Dr. Ajay Kumar Facebook Reel ${reel.id}`}
              width={embedWidth}
              height={
                isLandscape
                  ? Math.round((embedWidth * 9) / 16)
                  : Math.round((embedWidth * 16) / 9)
              }
              style={{ border: "none", overflow: "hidden" }}
              className={`${
                isLandscape
                  ? "aspect-video w-full"
                  : "h-full w-full"
              } border-0 transition-opacity duration-200 ${
                isLoaded ? "opacity-100" : "opacity-0"
              }`}
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              allowFullScreen
              loading="lazy"
              onLoad={() => setIsLoaded(true)}
              onError={() => setHasError(true)}
            />
          )
        )}
      </div>

      <div className="flex items-center justify-between border-t border-slate-200 bg-white px-3.5 py-2.5">
        <span className="text-xs font-medium text-slate-500">
          Facebook Reel
        </span>
        <a
          href={reel.permalink_url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#14468c] hover:text-[#0a2240]"
        >
          <span>Watch on Facebook</span>
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>
    </div>
  );
}

export default function FacebookReelsGallery() {
  const [reels, setReels] = useState<FacebookReelItem[]>(INITIAL_REELS);
  const mobileSliderRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("/api/facebook-reels")
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (active && Array.isArray(json?.reels) && json.reels.length > 0) {
          setReels(json.reels.slice(0, 4));
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      const el = mobileSliderRef.current;
      if (!el) return;
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll <= 0) return;
      if (el.scrollLeft >= maxScroll - 10) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: 236, behavior: "smooth" });
      }
    }, 4000);
    return () => clearInterval(interval);
  }, [isPaused]);

  function slideMobile(direction: "prev" | "next") {
    const el = mobileSliderRef.current;
    if (!el) return;
    const delta = direction === "next" ? 236 : -236;
    el.scrollBy({ left: delta, behavior: "smooth" });
  }

  return (
    <section className="border-b border-slate-200/80 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-wider text-[#0d7a72] uppercase">
            Cancer Awareness &amp; Medical Updates
          </p>
          <h2 className="font-serif-display mt-2 text-3xl font-bold text-[#0a2240] sm:text-4xl">
            Watch Our Latest Videos
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Updates, Awareness &amp; Healthcare Initiatives
          </p>
        </div>

        {/* Mobile & Tablet: One-Line Horizontal Slider with Prev/Next + Auto-Slide */}
        <div
          className="relative mt-10 lg:hidden"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          <div
            ref={mobileSliderRef}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {reels.map((reel) => (
              <div key={reel.id} className="w-[220px] shrink-0 snap-center">
                <FacebookReelCard reel={reel} />
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => slideMobile("prev")}
              aria-label="Previous video"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 bg-white text-[#0a2240] shadow-xs transition-colors hover:bg-slate-50"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => slideMobile("next")}
              aria-label="Next video"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 bg-white text-[#0a2240] shadow-xs transition-colors hover:bg-slate-50"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Desktop: 9:16 Vertical Reels Grid (Unchanged) */}
        <div className="mt-10 hidden gap-6 lg:grid lg:grid-cols-4">
          {reels.map((reel) => (
            <FacebookReelCard key={reel.id} reel={reel} />
          ))}
        </div>

        {/* View All Videos Button */}
        <div className="mt-10 text-center">
          <a
            href={FACEBOOK_PAGE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#0a2240] px-7 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#14468c]"
          >
            <Facebook className="h-4 w-4" />
            <span>View All Videos</span>
          </a>
        </div>
      </div>
    </section>
  );
}
