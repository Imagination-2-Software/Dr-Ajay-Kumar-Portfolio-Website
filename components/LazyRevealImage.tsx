"use client";

import { useEffect, useRef, useState } from "react";
import Image, { type ImageProps } from "next/image";

export default function LazyRevealImage({
  className = "",
  onLoad,
  alt,
  priority,
  ...props
}: ImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(Boolean(priority));
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (priority) return;
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [priority]);

  const revealed = loaded && inView;

  return (
    <div
      ref={containerRef}
      className={`relative h-full w-full overflow-hidden ${
        !loaded ? "animate-pulse bg-slate-100" : ""
      }`}
    >
      <Image
        {...props}
        alt={alt}
        priority={priority}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        onLoad={(e) => {
          setLoaded(true);
          onLoad?.(e);
        }}
        style={{
          transitionProperty: "transform, opacity",
          transitionDuration: "650ms",
          transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
          opacity: revealed ? 1 : 0,
          transform: revealed ? "scale(1)" : "scale(1.04)",
          ...props.style,
        }}
        className={className}
      />
    </div>
  );
}
