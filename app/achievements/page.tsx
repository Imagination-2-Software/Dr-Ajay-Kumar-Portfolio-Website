import type { Metadata } from "next";
import { Award, HeartHandshake, Ribbon, Newspaper } from "lucide-react";

export const metadata: Metadata = {
  title: "Achievements",
  description:
    "Verified professional milestones, community healthcare contributions, and cancer awareness initiatives by Dr. Ajay Kumar.",
  alternates: { canonical: "/achievements" },
};

const HIGHLIGHTS = [
  {
    icon: Award,
    title: "Super-Specialty Training in Surgical Oncology",
    detail:
      "Completed M.Ch. (Surgical Oncology) from Banaras Hindu University (BHU), Varanasi, following MBBS and MS.",
  },
  {
    icon: HeartHandshake,
    title: "Service to Economically Weaker Patients",
    detail:
      "Transitioned from government medical service to dedicate his practice to serving people, including providing free treatment to poor and needy patients.",
  },
  {
    icon: Ribbon,
    title: "Cancer Aware Bharat Initiative",
    detail:
      "Leading community-focused cancer awareness, early detection advocacy, and rural healthcare outreach.",
  },
];

export default function AchievementsPage() {
  return (
    <div className="bg-white">
      <section className="border-b border-slate-200 bg-[#faf9f6] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider text-[#0d7a72] uppercase">
            Milestones &amp; Community Impact
          </p>
          <h1 className="font-serif-display mt-2 text-4xl font-bold text-[#0a2240] sm:text-5xl">
            Achievements &amp; Recognition
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-600">
            Verified professional milestones, healthcare initiatives, and
            community service.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {HIGHLIGHTS.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-[#faf9f6] p-6"
              >
                <item.icon className="h-6 w-6 text-[#0d7a72]" />
                <h2 className="mt-4 text-lg font-bold text-[#0a2240]">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 rounded-xl border border-slate-200 bg-white p-8">
            <div className="flex items-start gap-4">
              <Newspaper className="mt-1 h-6 w-6 shrink-0 text-[#14468c]" />
              <div>
                <h2 className="font-serif-display text-2xl font-bold text-[#0a2240]">
                  Media Coverage &amp; Press Recognition
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Verified press articles, publication logos, and media
                  clippings will be published here as they are added to the
                  official archive.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
