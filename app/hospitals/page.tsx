import type { Metadata } from "next";
import Image from "next/image";
import { MapPin, Calendar, AlertCircle, ExternalLink } from "lucide-react";
import HospitalsMap, { type HospitalLocation } from "@/components/HospitalsMap";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Hospitals",
  description:
    "Verified hospital affiliations and consultation days for Dr. Ajay Kumar: Chakrapadi Cancer & Multispeciality Hospital, Saraswati Hospital, and Chandrawati Devi Chikitsalay.",
  alternates: { canonical: "/hospitals" },
};

const HOSPITALS: (HospitalLocation & {
  addressNote: string;
  image: string;
  mapsUrl?: string;
  missionHindi?: string;
  missionEnglish?: string;
})[] = [
  {
    name: "Chakrapadi Cancer & Multispeciality Hospital",
    days: "Monday, Tuesday, Friday and Saturday",
    addressNote:
      "8x48+qc5, Lahartara, Lehertara Industrial Estate, Shivdaspur, Varanasi, Uttar Pradesh 221103",
    image: "/images/chakrapadi-hospital.jpg",
    mapsUrl:
      "https://www.google.com/maps/place/Chakrapadi+cancer+%26+multispeciality+hospital/@25.3065765,82.9664677,19z/data=!4m6!3m5!1s0x398e2d8bb6a15bdf:0xc82280d2e5ad4e7b!8m2!3d25.3065846!4d82.9663555!16s%2Fg%2F11x0jjxftw?hl=en&entry=ttu",
    missionHindi:
      "हम अपने मरीजों को उच्च गुणवत्ता वाली, सुलभ और किफायती स्वास्थ्य सेवाएं प्रदान करने के लिए प्रतिबद्ध हैं। हमारा उद्देश्य करुणा, सम्मान और नैतिक मूल्यों के साथ स्वास्थ्य सेवा उपलब्ध कराना है। हम अत्याधुनिक तकनीक और समर्पित चिकित्सा विशेषज्ञों की सहायता से समुदाय के स्वास्थ्य और कल्याण को बढ़ावा देने का प्रयास करते हैं।",
    missionEnglish:
      "Committed to providing high-quality, accessible, and affordable healthcare with compassion, respect, ethical values, modern technology, and dedicated medical specialists.",
    lat: 25.3065846,
    lng: 82.9663555,
  },
  {
    name: "Saraswati Hospital and Cancer Centre",
    days: "Sunday and Wednesday",
    addressNote: "Dargah Sharif Station Rd, Chunar, Uttar Pradesh 231304",
    image: "/images/saraswati-hospital.jpg",
    mapsUrl:
      "https://www.google.com/maps/place/Saraswati+Hospital+and+Cancer+Center/@25.1070162,82.8713711,17z/data=!3m1!4b1!4m6!3m5!1s0x398fb5c0b6fef915:0x785a02d597d49ec5!8m2!3d25.1070162!4d82.8713711!16s%2Fg%2F11t26m8j_7?entry=tts",
    missionHindi:
      "25 नवंबर 2020 को स्थापित और 1 जुलाई 2022 को मल्टी-स्पेशलिटी अस्पताल के रूप में विस्तारित, सरस्वती हॉस्पिटल ऑन्कोलॉजी, जनरल मेडिसिन, पीडियाट्रिक्स, प्रसूति एवं स्त्री रोग और ऑर्थोपेडिक्स में किफायती चिकित्सा सेवा प्रदान करता है। यहाँ हर शनिवार निःशुल्क OPD परामर्श, पंडित दीन दयाल उपाध्याय योजना, गर्भावस्था में निःशुल्क अल्ट्रासाउंड और आयुष्मान भारत योजना के तहत निःशुल्क इलाज की सुविधा उपलब्ध है।",
    missionEnglish:
      "Founded on 25th November 2020 and expanded into a multi-specialty facility on 1st July 2022, Saraswati Hospital offers Oncology, General Medicine, Pediatrics, Obstetrics & Gynecology, and Orthopedics—along with free Saturday OPD consultations, free treatment under Pandit Deen Dayal Upadhyay Scheme, free pregnancy ultrasounds, and Ayushman Bharat Yojna coverage.",
    lat: 25.1070162,
    lng: 82.8713711,
  },
  {
    name: "Chandrawati Devi Chikitsalay & Cancer Centre",
    days: "Thursday",
    addressNote:
      "KEVTABIR, JAGTANAND ASHRAM ROAD, AKTIYARPUR, Bhainsa, Uttar Pradesh 231501",
    image: "/images/chandrawati-hospital.jpg",
    mapsUrl:
      "https://www.google.com/maps/place/CHANDRAWATI+DEVI+CHIKITSALAY+%26+CANCER+CENTRE/@25.2296668,82.6866469,17z/data=!3m1!4b1!4m6!3m5!1s0x398fc54d95fc9e7d:0xd60447304cfa2b42!8m2!3d25.2296668!4d82.6866469!16s%2Fg%2F11y3hpqwhj?entry=ttu",
    missionHindi:
      "चंद्रावती देवी चिकित्सालय एवं कैंसर केयर सेंटर ग्रामीण एवं आसपास के क्षेत्रों के मरीजों को सुलभ, किफायती और संवेदनशील कैंसर परामर्श तथा प्राथमिक स्वास्थ्य सेवाएं प्रदान करने के लिए समर्पित है।",
    missionEnglish:
      "Chandrawati Devi Chikitsalay & Cancer Centre is dedicated to providing accessible, affordable, and compassionate cancer consultation and primary healthcare services to rural and surrounding communities.",
    lat: 25.2296668,
    lng: 82.6866469,
  },
];

export default function HospitalsPage() {
  return (
    <ScrollReveal>
    <div className="bg-white">
      <section className="border-b border-slate-200 bg-[#faf9f6] pt-24 pb-8 sm:pt-24 sm:pb-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider text-[#0d7a72] uppercase">
            Verified Affiliations
          </p>
          <h1 className="font-serif-display mt-2 text-4xl font-bold text-[#0a2240] sm:text-5xl">
            Hospitals &amp; Consultation Schedule
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-600">
            Dr. Ajay Kumar&apos;s three verified hospital affiliations and weekly
            availability.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
          <div className="divide-y divide-slate-200">
            {HOSPITALS.map((h, index) => {
              const isReversed = index % 2 === 1;
              return (
                <article
                  key={h.name}
                  className="grid items-center gap-10 py-12 first:pt-0 lg:grid-cols-12 lg:gap-14"
                >
                  {/* Photo Column */}
                  <div
                    className={`lg:col-span-5 ${
                      isReversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="relative aspect-[4/3.2] w-full overflow-hidden rounded-xl bg-slate-100">
                      <Image
                        src={h.image}
                        alt={h.name}
                        fill
                        quality={95}
                        sizes="(max-width: 1024px) 100vw, 480px"
                        className="object-cover object-center transition-transform duration-500 ease-out hover:scale-105"
                      />
                    </div>
                  </div>

                  {/* Details Column */}
                  <div
                    className={`space-y-4 lg:col-span-7 ${
                      isReversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <h2 className="font-serif-display text-3xl font-bold text-[#0a2240] sm:text-4xl">
                      {h.name}
                    </h2>

                    {h.missionHindi ? (
                      <div className="space-y-2.5 text-sm leading-relaxed text-slate-700">
                        <p className="font-hindi border-l-3 border-[#0d7a72] pl-3 font-medium text-slate-800">
                          {h.missionHindi}
                        </p>
                        <p className="text-slate-600">{h.missionEnglish}</p>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2.5 text-base font-medium text-[#14468c]">
                        <Calendar className="h-5 w-5 shrink-0 text-[#0d7a72]" />
                        <span>{h.days}</span>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-4 text-xs text-slate-600">
                      <span className="inline-flex items-center gap-1.5">
                        <AlertCircle className="h-4 w-4 text-slate-400" />
                        {h.addressNote}
                      </span>
                      {h.mapsUrl && (
                        <a
                          href={h.mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-semibold text-[#14468c] hover:underline"
                        >
                          <span>Get Directions</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div>
            <h2 className="font-serif-display mb-4 text-2xl font-bold text-[#0a2240]">
              Hospital Locations Map
            </h2>
            <HospitalsMap hospitals={HOSPITALS} />
          </div>
        </div>
      </section>
    </div>
    </ScrollReveal>
  );
}
