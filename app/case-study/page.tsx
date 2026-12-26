import type { Metadata } from "next";
import Image from "next/image";
import { Stethoscope, ShieldCheck, BookOpen } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import LazyRevealImage from "@/components/LazyRevealImage";

export const metadata: Metadata = {
  title: "Case Study",
  description:
    "Clinical experience, surgical oncology expertise, and anonymized educational overview by Dr. Ajay Kumar.",
  alternates: { canonical: "/case-study" },
};

interface CaseSectionItem {
  icon?: typeof Stethoscope;
  eyebrow?: string;
  title: string;
  description: string;
  hindiNote: string;
  image: string;
  hoverImage?: string;
  alt: string;
}

const CASE_SECTIONS: CaseSectionItem[] = [
  {
    icon: Stethoscope,
    title: "Surgical Expertise & Patient Care",
    description:
      "Dr. Ajay Kumar demonstrating his surgical expertise and dedication in the operating theatre. His approach focuses on providing quality medical care, attentive surgical support, and compassionate treatment to patients.",
    hindiNote:
      "ऑपरेशन थिएटर में डॉ. अजय कुमार अपनी चिकित्सा विशेषज्ञता और समर्पण के साथ सर्जिकल प्रक्रिया में भाग लेते हुए। उनका उद्देश्य मरीजों को बेहतर चिकित्सा देखभाल, सुरक्षित उपचार और मानवीय संवेदनशीलता के साथ स्वास्थ्य सेवाएँ प्रदान करना है।",
    image: "/images/surgical-ot-care.jpg",
    alt: "Dedicated Surgical Care – Expertise, Precision & Compassion",
  },
  {
    
    title: "Advanced Surgical Care & Clinical Expertise",
    description:
      "Dr. Ajay Kumar performing a surgical procedure alongside his medical team in the operating theatre. This photograph reflects his surgical expertise, teamwork, precision, and commitment to quality patient care.",
    hindiNote:
      "ऑपरेशन थिएटर में डॉ. अजय कुमार अपनी टीम के साथ सर्जिकल प्रक्रिया को कुशलतापूर्वक पूरा करते हुए। यह तस्वीर उनकी सर्जिकल विशेषज्ञता, टीमवर्क, एकाग्रता और मरीजों की बेहतर देखभाल के प्रति प्रतिबद्धता को दर्शाती है।",
    image: "/images/advanced-surgical-care.jpg",
    alt: "Precision in Surgery, Compassion in Care",
  },
  {
  
    title: "Community Healthcare & Free Medical Camp",
    description:
      "Dr. Ajay Kumar providing medical consultation and healthcare guidance to patients at a community health camp. The initiative aims to make healthcare services more accessible to rural and underserved communities.",
    hindiNote:
      "डॉ. अजय कुमार सामुदायिक स्वास्थ्य शिविर में मरीजों को चिकित्सा परामर्श एवं स्वास्थ्य संबंधी मार्गदर्शन प्रदान करते हुए, ताकि ग्रामीण एवं जरूरतमंद लोगों तक बेहतर स्वास्थ्य सेवाएँ पहुँच सकें।",
    image: "/images/community-medical-camp.jpg",
    alt: "Healthcare Beyond Hospitals – Serving Communities with Compassion",
  },
  {
  
    title: "Cancer Awareness & Patient Education",
    description:
      "Dr. Ajay Kumar is committed to spreading cancer awareness and making essential medical information accessible to underserved communities, guiding patients about early warning signs, timely screening, and treatment options.",
    hindiNote:
      "कैंसर जागरूकता एवं मरीजों को सही मार्गदर्शन: डॉ. अजय कुमार जरूरतमंद और वंचित लोगों तक कैंसर के शुरुआती लक्षणों, समय पर जांच और उपचार के विकल्पों की सही जानकारी पहुँचाने के लिए समर्पित हैं।",
    image: "/images/cancer-awareness-education.jpg",
    alt: "Dr. Ajay Kumar - Cancer Awareness & Patient Guidance",
  },
  {
  
    title: "Cancer Surgery & Reconstructive Care",
    description:
      "Dr. Ajay Kumar focuses on the surgical management of complex cancer cases. His approach aims to treat the disease while considering the restoration of affected areas and preserving their function through appropriate surgical planning.",
    hindiNote:
      "कैंसर सर्जरी एवं पुनर्निर्माण चिकित्सा: डॉ. अजय कुमार कैंसर से संबंधित जटिल मामलों के सर्जिकल प्रबंधन, ट्यूमर हटाने और प्रभावित हिस्से की संरचना व कार्यक्षमता को बेहतर बनाए रखने के लिए समर्पित हैं।",
    image: "/images/case-reconstructive-before.jpg",
    hoverImage: "/images/case-reconstructive-after.jpg",
    alt: "Dr. Ajay Kumar - Cancer Surgery & Reconstructive Care",
  },
  {
    
    title: "Community Cancer Awareness & Outreach",
    description:
      "Dr. Ajay Kumar is committed to extending cancer awareness and essential medical guidance to underserved communities through health camps, educating people about early warning signs and timely screening.",
    hindiNote:
      "सामुदायिक कैंसर जागरूकता एवं स्वास्थ्य सेवा: डॉ. अजय कुमार स्वास्थ्य शिविरों के माध्यम से जरूरतमंद लोगों को कैंसर के शुरुआती लक्षणों, समय पर जांच और उचित चिकित्सकीय परामर्श के प्रति जागरूक करते हैं।",
    image: "/images/community-cancer-outreach.jpg",
    alt: "Dr. Ajay Kumar - Community Cancer Awareness & Outreach",
  },
  {
    
    title: "Medical Education & Professional Leadership",
    description:
      "Dr. Ajay Kumar actively participates in medical seminars and professional conferences, sharing his knowledge and experience with the medical community on cancer care, surgical practices, and healthcare awareness.",
    hindiNote:
      "चिकित्सा शिक्षा एवं विशेषज्ञ मार्गदर्शन: डॉ. अजय कुमार मेडिकल सेमिनार और कॉन्फ्रेंस के माध्यम से कैंसर उपचार, आधुनिक सर्जिकल तकनीकों और स्वास्थ्य सेवाओं पर अपने अनुभव साझा करते हैं।",
    image: "/images/medical-education-seminar.jpg",
    alt: "Dr. Ajay Kumar - Medical Seminar & Conference",
  },
];

export default function CaseStudyPage() {
  return (
    <div className="bg-white">
      <section className="border-b border-slate-200 bg-[#faf9f6] pt-24 pb-8 sm:pt-24 sm:pb-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider text-[#0d7a72] uppercase">
            Clinical Experience
          </p>
          <h1 className="font-serif-display mt-2 text-4xl font-bold text-[#0a2240] sm:text-5xl">
            Clinical &amp; Surgical Overview
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-600">
            Educational overview of surgical oncology practice, patient
            confidentiality, and community cancer care.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="divide-y divide-slate-200">
            {CASE_SECTIONS.map((item, index) => {
              const Icon = item.icon;
              const isReversed = index % 2 === 1;
              return (
                <ScrollReveal key={item.title} delay={index * 60}>
                  <article
                  className="group grid items-center gap-10 py-12 first:pt-0 lg:grid-cols-12 lg:gap-14"
                >
                  {/* Photo Column */}
                  <div
                    className={`lg:col-span-5 ${
                      isReversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div
                      className={`group/photo relative w-full overflow-hidden rounded-xl bg-slate-100 ${
                        index === 0 || index === 1
                          ? "aspect-[9/16]"
                          : index === 4
                            ? "aspect-[16/10]"
                            : index === 5
                              ? "aspect-[4/3.2]"
                              : "aspect-[3/4.2]"
                      }`}
                    >
                      <Image
                        src={item.image}
                        alt={item.alt}
                        fill
                        quality={95}
                        sizes="(max-width: 1024px) 100vw, 480px"
                        className="object-cover object-top transition-transform duration-500 ease-out group-hover/photo:scale-105"
                      />
                      {"hoverImage" in item && item.hoverImage && (
                        <Image
                          src={item.hoverImage}
                          alt={`${item.alt} - Post-operative`}
                          fill
                          quality={95}
                          sizes="(max-width: 1024px) 100vw, 480px"
                          className="object-cover object-top opacity-0 transition-all duration-500 ease-out group-hover/photo:scale-105 group-hover/photo:opacity-100"
                        />
                      )}
                    </div>
                  </div>

                  {/* Content Column */}
                  <div
                    className={`space-y-4 transition-transform duration-500 ease-out group-hover:translate-x-1 lg:col-span-7 ${
                      isReversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="text-xs font-semibold tracking-wider text-[#0d7a72] uppercase">
                      <span>{item.eyebrow}</span>
                    </div>

                    <h2 className="font-serif-display text-4xl font-bold text-[#0a2240] sm:text-5xl">
                      {item.title}
                    </h2>

                    <p className="text-base leading-relaxed text-slate-700 sm:text-lg">
                      {item.description}
                    </p>

                    <p className="font-hindi border-l-3 border-[#0d7a72] pl-4 text-base leading-relaxed font-medium text-slate-800 sm:text-lg">
                      {item.hindiNote}
                    </p>
                  </div>
                </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

    </div>
  );
}
