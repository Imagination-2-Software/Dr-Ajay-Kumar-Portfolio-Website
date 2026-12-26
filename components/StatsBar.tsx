const STATS = [
  { value: "10+ Years", label: "EXPERIENCE" },
  { value: "New Feedback", label: "PATIENT RATING" },
  { value: "Varanasi & Mirzapur", label: "PRACTICE LOCATIONS" },
  { value: "Patient-Centred", label: "CARE" },
];

export default function StatsBar() {
  return (
    <section
      aria-label="Key Highlights"
      className="w-full bg-[#0A4697] py-8 sm:py-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-y-6 lg:grid-cols-4 lg:gap-y-0 lg:divide-x lg:divide-slate-700/80">
          {STATS.map((item) => (
            <div
              key={item.label}
              className="flex flex-col items-center justify-center px-4 text-center"
            >
              <p className="font-serif-display text-[24px] leading-tight font-bold text-white sm:text-[28px] lg:text-[30px]">
                {item.value}
              </p>
              <p className="mt-1.5 text-[12px] font-semibold tracking-[2.5px] text-[#E5C158] uppercase sm:text-[13px]">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
