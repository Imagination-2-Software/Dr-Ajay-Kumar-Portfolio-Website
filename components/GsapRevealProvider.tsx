"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function GsapRevealProvider() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname?.startsWith("/admin")) return;
    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const ctx = gsap.context(() => {
      // 1. Coordinated Hero Entrance Timeline
      const heroSection = document.querySelector("main > section:first-of-type");
      if (heroSection) {
        const heroItems = heroSection.querySelectorAll("h1, p, a, button");
        if (heroItems.length > 0) {
          gsap.fromTo(
            heroItems,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.9,
              stagger: 0.08,
              ease: "power4.out",
              clearProps: "transform,opacity",
            }
          );
        }
      }

      // 2. Line-by-line Heading Reveal with SplitText (safe for Devanagari)
      const headings = gsap.utils.toArray<HTMLElement>("main section h1, main section h2");
      headings.forEach((heading, idx) => {
        if (idx === 0) return; // Hero h1 handled by timeline
        const hasDevanagari = /[\u0900-\u097F]/.test(heading.textContent || "");

        if (hasDevanagari) {
          gsap.fromTo(
            heading,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1.0,
              ease: "power4.out",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: heading,
                start: "top 85%",
                once: true,
              },
            }
          );
          return;
        }

        const split = new SplitText(heading, {
          type: "lines",
          mask: "lines",
        });

        gsap.fromTo(
          split.lines,
          { yPercent: 110, rotation: 3 },
          {
            yPercent: 0,
            rotation: 0,
            duration: 1.2,
            stagger: 0.08,
            ease: "power4.out",
            onComplete: () => split.revert(),
            scrollTrigger: {
              trigger: heading,
              start: "top 85%",
              once: true,
            },
          }
        );
      });

      // 3. Smooth Paragraph Fade-Up
      const paragraphs = gsap.utils.toArray<HTMLElement>("main section p");
      paragraphs.forEach((p) => {
        if (heroSection?.contains(p)) return;
        gsap.fromTo(
          p,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: p,
              start: "top 85%",
              once: true,
            },
          }
        );
      });

      // 4. Cinematic Curtain Image Reveal (clip-path + scale)
      const images = gsap.utils.toArray<HTMLImageElement>("main section img");
      images.forEach((img) => {
        if (img.closest(".leaflet-container")) return;
        gsap.fromTo(
          img,
          { clipPath: "inset(100% 0% 0% 0%)", scale: 1.25 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            scale: 1,
            duration: 1.5,
            ease: "power4.inOut",
            clearProps: "clipPath,transform",
            scrollTrigger: {
              trigger: img,
              start: "top 85%",
              once: true,
            },
          }
        );
      });
    });

    const handleResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      ctx.revert();
    };
  }, [pathname]);

  return null;
}
