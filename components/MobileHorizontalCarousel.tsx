"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface MobileHorizontalCarouselProps {
  items: ReactNode[];
  prevAriaLabel: string;
  nextAriaLabel: string;
  controlsTheme?: "light" | "dark";
}

const AUTOPLAY_INTERVAL_MS = 3000;
const TRANSITION_DURATION_MS = 650;
const TRANSITION_EASING = "cubic-bezier(0.65, 0, 0.35, 1)";
const SWIPE_THRESHOLD_PX = 40;

export default function MobileHorizontalCarousel({
  items,
  prevAriaLabel,
  nextAriaLabel,
  controlsTheme = "light",
}: MobileHorizontalCarouselProps) {
  const total = items.length;
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Track uses [last, ...items, first] so index 1..total are real slides,
  // 0 is cloned last, total + 1 is cloned first.
  const [trackIndex, setTrackIndex] = useState(1);
  const [isTransitionEnabled, setIsTransitionEnabled] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);

  const [isMobileViewport, setIsMobileViewport] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isInViewport, setIsInViewport] = useState(true);
  const [isTabVisible, setIsTabVisible] = useState(true);

  const [isHovered, setIsHovered] = useState(false);
  const [isTouching, setIsTouching] = useState(false);

  const [dragOffsetPx, setDragOffsetPx] = useState(0);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);
  const isHorizontalSwipeRef = useRef<boolean | null>(null);
  const transitionTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const slides = useMemo(() => {
    if (total <= 1) return items;
    return [items[total - 1], ...items, items[0]];
  }, [items, total]);

  const activeIndex = useMemo(() => {
    if (total <= 1) return 0;
    if (trackIndex === 0) return total - 1;
    if (trackIndex === total + 1) return 0;
    return trackIndex - 1;
  }, [trackIndex, total]);

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 767px)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateMobile = () => setIsMobileViewport(mobileQuery.matches);
    const updateMotion = () => setPrefersReducedMotion(motionQuery.matches);

    updateMobile();
    updateMotion();

    mobileQuery.addEventListener("change", updateMobile);
    motionQuery.addEventListener("change", updateMotion);

    return () => {
      mobileQuery.removeEventListener("change", updateMobile);
      motionQuery.removeEventListener("change", updateMotion);
    };
  }, []);

  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsTabVisible(document.visibilityState === "visible");
    };
    handleVisibilityChange();
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInViewport(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const clearTransitionTimeout = useCallback(() => {
    if (transitionTimeoutRef.current) {
      clearTimeout(transitionTimeoutRef.current);
      transitionTimeoutRef.current = null;
    }
  }, []);

  const snapWithoutTransition = useCallback((targetTrackIndex: number) => {
    setIsTransitionEnabled(false);
    setTrackIndex(targetTrackIndex);
    setIsAnimating(false);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setIsTransitionEnabled(true);
      });
    });
  }, []);

  const goToTrackIndex = useCallback(
    (nextTrackIndex: number) => {
      if (total <= 1 || isAnimating) return;

      if (prefersReducedMotion) {
        let normalized = nextTrackIndex;
        if (normalized <= 0) normalized = total;
        if (normalized >= total + 1) normalized = 1;
        setIsTransitionEnabled(false);
        setTrackIndex(normalized);
        return;
      }

      setIsTransitionEnabled(true);
      setIsAnimating(true);
      setTrackIndex(nextTrackIndex);

      clearTransitionTimeout();
      transitionTimeoutRef.current = setTimeout(() => {
        if (nextTrackIndex === total + 1) {
          snapWithoutTransition(1);
        } else if (nextTrackIndex === 0) {
          snapWithoutTransition(total);
        } else {
          setIsAnimating(false);
        }
      }, TRANSITION_DURATION_MS + 40);
    },
    [clearTransitionTimeout, isAnimating, prefersReducedMotion, snapWithoutTransition, total]
  );

  const handleNext = useCallback(() => {
    goToTrackIndex(trackIndex + 1);
  }, [goToTrackIndex, trackIndex]);

  const handlePrev = useCallback(() => {
    goToTrackIndex(trackIndex - 1);
  }, [goToTrackIndex, trackIndex]);

  const handleTransitionEnd = useCallback(() => {
    clearTransitionTimeout();
    if (trackIndex === total + 1) {
      snapWithoutTransition(1);
    } else if (trackIndex === 0) {
      snapWithoutTransition(total);
    } else {
      setIsAnimating(false);
    }
  }, [clearTransitionTimeout, snapWithoutTransition, total, trackIndex]);

  const isAutoplayActive =
    total > 1 &&
    isMobileViewport &&
    !prefersReducedMotion &&
    isInViewport &&
    isTabVisible &&
    !isHovered &&
    !isTouching;

  useEffect(() => {
    if (!isAutoplayActive) return;

    const timer = setInterval(() => {
      setTrackIndex((prev) => {
        if (prev >= total + 1) return prev;
        const next = prev + 1;
        setIsTransitionEnabled(true);
        setIsAnimating(true);
        clearTransitionTimeout();
        transitionTimeoutRef.current = setTimeout(() => {
          if (next === total + 1) {
            snapWithoutTransition(1);
          } else {
            setIsAnimating(false);
          }
        }, TRANSITION_DURATION_MS + 40);
        return next;
      });
    }, AUTOPLAY_INTERVAL_MS);

    return () => clearInterval(timer);
  }, [clearTransitionTimeout, isAutoplayActive, snapWithoutTransition, total]);

  useEffect(() => {
    return () => clearTransitionTimeout();
  }, [clearTransitionTimeout]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (total <= 1 || isAnimating) return;
    setIsTouching(true);
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
    isHorizontalSwipeRef.current = null;
    setIsTransitionEnabled(false);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null || touchStartYRef.current === null) return;
    const dx = e.touches[0].clientX - touchStartXRef.current;
    const dy = e.touches[0].clientY - touchStartYRef.current;

    if (isHorizontalSwipeRef.current === null) {
      if (Math.abs(dx) > 6 || Math.abs(dy) > 6) {
        isHorizontalSwipeRef.current = Math.abs(dx) > Math.abs(dy);
      }
    }

    if (isHorizontalSwipeRef.current) {
      setDragOffsetPx(dx);
    }
  };

  const handleTouchEnd = () => {
    setIsTouching(false);
    if (isHorizontalSwipeRef.current && Math.abs(dragOffsetPx) > SWIPE_THRESHOLD_PX) {
      const direction = dragOffsetPx < 0 ? 1 : -1;
      setDragOffsetPx(0);
      goToTrackIndex(trackIndex + direction);
    } else {
      setIsTransitionEnabled(!prefersReducedMotion);
      setDragOffsetPx(0);
    }
    touchStartXRef.current = null;
    touchStartYRef.current = null;
    isHorizontalSwipeRef.current = null;
  };

  const isDarkTheme = controlsTheme === "dark";
  const buttonClass = isDarkTheme
    ? "w-10 h-10 rounded-full border border-white/25 bg-white/10 text-white flex items-center justify-center hover:bg-white/20 active:scale-95 transition-all"
    : "w-10 h-10 rounded-full border border-navy/20 bg-white text-navy flex items-center justify-center shadow-sm hover:bg-navy hover:text-white active:scale-95 transition-all";
  const counterClass = isDarkTheme
    ? "text-xs font-semibold tracking-wider text-white/80 min-w-[42px] text-center"
    : "text-xs font-semibold tracking-wider text-navy/70 min-w-[42px] text-center";

  if (total === 0) return null;

  return (
    <div
      ref={containerRef}
      className="px-4"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className="overflow-hidden touch-pan-y select-none"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
      >
        <div
          className="flex will-change-transform"
          onTransitionEnd={handleTransitionEnd}
          style={{
            transform: `translate3d(calc(-${trackIndex * 100}% + ${dragOffsetPx}px), 0, 0)`,
            transition:
              isTransitionEnabled && !prefersReducedMotion
                ? `transform ${TRANSITION_DURATION_MS}ms ${TRANSITION_EASING}`
                : "none",
          }}
        >
          {slides.map((slide, idx) => (
            <div key={idx} className="w-full shrink-0 flex justify-center">
              {slide}
            </div>
          ))}
        </div>
      </div>

      {total > 1 && (
        <div className="flex items-center justify-center gap-4 mt-6">
          <button
            type="button"
            onClick={handlePrev}
            aria-label={prevAriaLabel}
            className={buttonClass}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <span className={counterClass}>
            {activeIndex + 1}/{total}
          </span>

          <button
            type="button"
            onClick={handleNext}
            aria-label={nextAriaLabel}
            className={buttonClass}
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}
