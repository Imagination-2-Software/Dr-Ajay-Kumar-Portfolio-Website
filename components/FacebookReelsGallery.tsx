"use client";

import { useEffect, useState } from "react";
import { ExternalLink, Facebook } from "lucide-react";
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

export default function FacebookReelsGallery() {
  const [reels, setReels] = useState<FacebookReelItem[]>(INITIAL_REELS);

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

        {/* 9:16 Vertical Reels Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reels.map((reel) => {
            const embedUrl = `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(
              reel.permalink_url
            )}&show_text=false&autoplay=false`;

            return (
              <div
                key={reel.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-[#faf9f6] transition-shadow duration-200 hover:shadow-md"
              >
                <div className="relative aspect-[9/16] w-full bg-slate-900">
                  <iframe
                    src={embedUrl}
                    title={`Dr. Ajay Kumar Facebook Reel ${reel.id}`}
                    className="h-full w-full border-0"
                    allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                    allowFullScreen
                    loading="lazy"
                  />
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
          })}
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
