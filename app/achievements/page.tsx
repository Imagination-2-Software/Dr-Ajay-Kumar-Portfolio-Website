import type { Metadata } from "next";
import Image from "next/image";
import { Calendar, Building2, Newspaper } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Achievements",
  description:
    "Verified awards, recognitions, and community healthcare initiatives by Dr. Ajay Kumar.",
  alternates: { canonical: "/achievements" },
};

const AWARDS: {
  title: string;
  date: string;
  authority: string;
  image: string;
  description?: string;
}[] = [
  {
    title: "Gold Medal in Cancer Field",
    date: "12-12-2022",
    authority: "Banaras Hindu University",
    image: "/images/bhu-gold-medal-hd.jpg",
    description:
      "काशी हिंदू विश्वविद्यालय (BHU) के चिकित्सा विज्ञान संस्थान में आयोजित दीक्षांत समारोह (12 दिसंबर 2022) में डॉ. अजय कुमार को एमसीएच सर्जिकल ऑन्कोलॉजी में सर्वाधिक अंक प्राप्त करने पर त्रिवेणी देवी आनंदी पाल पोद्दार स्वर्ण पदक (Gold Medal) से सम्मानित किया गया।",
  },
  {
    title: "UP Ratan Award",
    date: "17 June 2025",
    authority: "Lucknow, Uttar Pradesh",
    image: "/images/up-ratan-award.jpg",
    description:
      "Dr. Ajay Kumar was honoured with the UP Ratan Award at a ceremony held in Lucknow, Uttar Pradesh, on 17 June 2025. This recognition marks an important milestone in his professional journey and acknowledges his contribution to the medical profession.\n\nडॉ. अजय कुमार को 17 जून 2025 को लखनऊ, उत्तर प्रदेश में आयोजित समारोह में यूपी रतन अवॉर्ड से सम्मानित किया गया। यह सम्मान उनकी व्यावसायिक यात्रा का एक महत्वपूर्ण पड़ाव है।",
  },
  {
    title: "Pioneer in Healthcare Award ",
    date: "03 May 2023",
    authority: "Outlook Group ",
    image: "/images/pioneer-healthcare-solo.jpg",
    description:
      "डॉ. अजय कुमार को 3 मई 2023 को देश के प्रतिष्ठित मीडिया संस्थान Outlook Group द्वारा Healthcare एवं Cancer Care के क्षेत्र में उनके उत्कृष्ट कार्य के लिए Pioneer in Healthcare सम्मान से सम्मानित किया गया। यह recognition Outlook की विशेष पहल “Pioneers in Healthcare – The Good Doctors” coffee table book का हिस्सा था, जिसमें भारत के 30 outstanding doctors को शामिल किया गया। इस अवसर पर उन्हें तत्कालीन राज्यसभा उपसभापति श्री हरिवंश जी द्वारा सम्मानित किया गया।",
  },
  {
    title: "विंध्य गौरव सम्मान ",
    date: "15 December 2025",
    authority: "परफेक्ट मिशन (Perfect Mission)",
    image: "/images/vindhya-gaurav-samman.jpg",
    description:
      "डॉ. अजय कुमार को 15 दिसंबर 2025 को परफेक्ट मिशन (Perfect Mission) के 8वें स्थापना दिवस समारोह में मिर्जापुर जनपद में कैंसर के क्षेत्र में उत्कृष्ट कार्य एवं बेहतर स्वास्थ्य सेवाओं में योगदान के लिए विंध्य गौरव सम्मान – 2025 से सम्मानित किया गया।",
  },
  {
    title: "मुख्यमंत्री श्री योगी आदित्यनाथ जी से शिष्टाचार भेंट",
    date: "08 July 2025",
    authority: "Hon’ble CM Shri Yogi Adityanath Ji ",
    image: "/images/cm-yogi-meeting.jpg",
    description:
      "दिनांक 08 जुलाई 2025 को डॉ. अजय कुमार ने उत्तर प्रदेश के माननीय मुख्यमंत्री श्री योगी आदित्यनाथ जी से शिष्टाचार भेंट की और वाराणसी एवं आसपास के क्षेत्रों में कैंसर उपचार की चुनौतियों पर चर्चा की।\n\nOn 8 July 2025, Dr. Ajay Kumar met Hon’ble Chief Minister Shri Yogi Adityanath Ji to discuss cancer-related healthcare issues in Varanasi and nearby areas.",
  },
  {
    title: "यूपी रत्न अवॉर्ड ",
    date: "08 September 2026",
    authority: "UP Ki Awaaz ",
    image: "/images/up-ratan-award-2026.jpg",
    description:
      "डॉ. अजय कुमार को स्वास्थ्य एवं समाजसेवा के क्षेत्र में उत्कृष्ट योगदान के लिए 08 सितंबर 2026 को होटल क्लार्क्स प्लाजा, लखनऊ में 'यूपी की आवाज़' द्वारा प्रतिष्ठित यूपी रत्न अवॉर्ड 2026 से सम्मानित किया गया।\n\nHonoured with the UP Ratan Award 2026 by UP Ki Awaaz at Hotel Clarks Plaza, Lucknow, recognizing his dedication to healthcare, cancer care, and social service.",
  },
  {
    title: "हेल्थ आइकॉन अवॉर्ड ",
    date: "05 July 2026",
    authority: "Dainik Jagran & Radio City 91.9 FM ",
    image: "/images/health-icon-award-2026.jpg",
    description:
      "डॉ. अजय कुमार को कैंसर देखभाल एवं स्वास्थ्य सेवा के क्षेत्र में सराहनीय योगदान के लिए 05 जुलाई 2026 को वाराणसी में दैनिक जागरण एवं रेडियो सिटी 91.9 FM के सहयोग से आयोजित समारोह में हेल्थ आइकॉन अवॉर्ड 2026 से सम्मानित किया गया।\n\nHonoured with the Health Icon Award 2026 in Varanasi on 5 July 2026 (in association with Dainik Jagran & Radio City 91.9 FM) for his dedication to healthcare and cancer care.",
  },
];

export default function AchievementsPage() {
  return (
    <ScrollReveal>
    <div className="bg-white">
      <section className="border-b border-slate-200 bg-[#faf9f6] pt-24 pb-8 sm:pt-24 sm:pb-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider text-[#0d7a72] uppercase">
            Milestones &amp; Community Impact
          </p>
          <h1 className="font-serif-display mt-2 text-4xl font-bold text-[#0a2240] sm:text-5xl">
            Achievements &amp; Recognition
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-600">
            Verified awards, professional recognitions, and community service.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="divide-y divide-slate-200">
            {AWARDS.map((award, index) => {
              const isReversed = index % 2 === 1;
              return (
                <article
                  key={award.title}
                  className="group grid items-center gap-10 py-12 first:pt-0 lg:grid-cols-12 lg:gap-14"
                >
                  {/* Photo Column */}
                  <div
                    className={`lg:col-span-5 ${
                      isReversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div
                      className={`relative w-full overflow-hidden rounded-xl bg-slate-100 ${
                        index === 0 || index === 1 || index === 5
                          ? "aspect-[3/4.4]"
                          : "aspect-[4/3.2]"
                      }`}
                    >
                      <Image
                        src={award.image}
                        alt={award.title}
                        fill
                        quality={95}
                        sizes="(max-width: 1024px) 100vw, 480px"
                        className="object-cover object-top transition-transform duration-500 ease-out hover:scale-105"
                      />
                    </div>
                  </div>

                  {/* Award Details Column */}
                  <div
                    className={`space-y-4 transition-transform duration-500 ease-out group-hover:translate-x-1 lg:col-span-7 ${
                      isReversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <h2 className="font-serif-display text-4xl font-bold text-[#0a2240] sm:text-5xl">
                      {award.title}
                    </h2>

                    <div className="flex flex-wrap items-center gap-6 pt-1 text-base font-medium text-slate-700">
                      <span className="inline-flex items-center gap-2 text-[#14468c]">
                        <Building2 className="h-4 w-4 text-[#0d7a72]" />
                        {award.authority}
                      </span>
                      <span className="inline-flex items-center gap-2 text-slate-600">
                        <Calendar className="h-4 w-4 text-[#0d7a72]" />
                        {award.date}
                      </span>
                    </div>

                    {award.description && (
                      <p className="font-hindi border-l-3 border-[#0d7a72] pl-4 text-base leading-relaxed whitespace-pre-line text-slate-700 sm:text-lg">
                        {award.description}
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

         
        </div>
      </section>
    </div>
    </ScrollReveal>
  );
}
