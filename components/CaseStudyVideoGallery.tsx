"use client";

import { useState } from "react";
import { ExternalLink, Play, Loader2 } from "lucide-react";

interface DriveVideo {
  id: string;
  title: string;
}

const DRIVE_VIDEOS: DriveVideo[] = [
  { id: "1uZAqnP0w1GVXNRxogF3eX2UtgQ7B3muu", title: "Community Healthcare Camp" },
  { id: "1FO9tjQ8mBB2KS3N_3wQxfIq5xSqAJBk1", title: "Surgical Procedure" },
  { id: "13TV6IiDFYfG-kLFD1seNyRPr74mBBurV", title: "Awareness & Prevention" },
  { id: "18cXY6W9ybeB9VT6aM68EPXD6csihvioi", title: "Hospital Care" },
  { id: "1EpJEcEffqQoESyA0dnKO18egsUAlE0sn", title: "Surgical Oncology Team" },
  { id: "1czWfLArVKbbk9QEiPBQcxBQH_ucuoRGn", title: "Medical Guidance" },
  { id: "1S5AtUIlBt5bBTQTdYW8uaKLmscEOXF9x", title: "Community Outreach" },
  { id: "1cTp6LG3WBnqBBsLu7mnnZ0bekDpVHei1", title: "Patient Care & Trust" },
  { id: "1YJ_PL5Zc31VdWuISfJBsWTsaX0q1FlvX", title: "Medical Camp Support" },
  { id: "12CBTZDYaPurn_VhBgUp5lQuCxAy_F7Jw", title: "Surgical Care" },
];

function VideoCard({ video }: { video: DriveVideo }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const driveViewUrl = `https://drive.google.com/file/d/${video.id}/view`;
  const drivePreviewUrl = `https://drive.google.com/file/d/${video.id}/preview`;

  return (
    <article className="group flex w-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs transition-shadow duration-200 hover:shadow-md">
      <div className="relative aspect-[9/16] w-full overflow-hidden bg-gradient-to-br from-[#0a2240] via-[#102f59] to-[#0d7a72]">
        {!isPlaying ? (
          <button
            type="button"
            onClick={() => setIsPlaying(true)}
            aria-label={`Play ${video.title}`}
            className="absolute inset-0 flex h-full w-full flex-col items-center justify-center p-4 text-center transition-transform duration-200 group-hover:scale-[1.02]"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/20 text-white shadow-sm backdrop-blur-xs transition-colors group-hover:bg-[#0d7a72]">
              <Play className="ml-0.5 h-6 w-6 fill-current" />
            </div>
            <p className="mt-3 text-sm font-semibold text-white">
              {video.title}
            </p>
            <span className="mt-1.5 text-[11px] font-medium text-[#5eead4]">
              Tap to Play
            </span>
          </button>
        ) : hasError ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center text-white">
            <p className="text-xs text-slate-200">
              Unable to load embedded player.
            </p>
            <a
              href={driveViewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 rounded-md bg-[#0d7a72] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#0f8f86]"
            >
              Watch on Google Drive
            </a>
          </div>
        ) : (
          <>
            {!isLoaded && (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                <Loader2 className="h-7 w-7 animate-spin text-[#5eead4]" />
                <p className="mt-2 text-xs text-slate-200">Loading video...</p>
              </div>
            )}
            <iframe
              src={drivePreviewUrl}
              title={video.title}
              style={{ width: "100%", height: "100%", border: 0 }}
              className={`absolute inset-0 h-full w-full border-0 transition-opacity duration-200 ${
                isLoaded ? "opacity-100" : "opacity-0"
              }`}
              allow="autoplay; fullscreen"
              allowFullScreen
              onLoad={() => setIsLoaded(true)}
              onError={() => setHasError(true)}
            />
          </>
        )}
      </div>

      <div className="flex items-center justify-between gap-2 bg-white px-3.5 py-3">
        <p className="truncate text-xs font-semibold text-[#0a2240] sm:text-sm">
          {video.title}
        </p>
        <a
          href={driveViewUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${video.title} on Google Drive`}
          className="shrink-0 text-[#0d7a72] transition-colors duration-200 hover:text-[#0a2240]"
        >
          <ExternalLink className="h-4 w-4" />
        </a>
      </div>
    </article>
  );
}

export default function CaseStudyVideoGallery() {
  return (
    <section
      aria-label="Medical Journey & Moments of Care"
      className="w-full border-t border-slate-200 bg-[#faf9f6] py-16 sm:py-20"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[2px] text-[#0d7a72] uppercase">
            Video Gallery
          </p>
          <h2 className="font-serif-display mt-2 text-3xl font-bold text-[#0a2240] sm:text-4xl">
            Medical Journey &amp; Moments of Care
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Explore moments from surgical practice, patient care, medical
            initiatives and community healthcare.
          </p>
        </div>

        {/* Full-Width Responsive 9:16 Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {DRIVE_VIDEOS.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </div>
    </section>
  );
}
