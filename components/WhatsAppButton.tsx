"use client";

import { usePathname } from "next/navigation";
import { ChevronUp, MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  const pathname = usePathname();

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <div className="fixed right-5 bottom-5 z-40 flex flex-col items-center gap-3 sm:right-6 sm:bottom-6">
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Scroll to top"
        className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0b74d4] text-white shadow-lg transition-transform duration-200 hover:scale-105 hover:bg-[#0960b0] focus:outline-none focus:ring-2 focus:ring-[#0b74d4] focus:ring-offset-2"
      >
        <ChevronUp className="h-5 w-5 stroke-[2.5]" />
      </button>

      <a
        href="https://wa.me/918860688606"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact Dr. Ajay Kumar on WhatsApp (+91 88606 88606)"
        className="flex h-13 w-13 items-center justify-center rounded-full bg-[#16a34a] text-white shadow-lg transition-transform duration-200 hover:scale-105 hover:bg-[#15803d] focus:outline-none focus:ring-2 focus:ring-[#16a34a] focus:ring-offset-2"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </div>
  );
}
