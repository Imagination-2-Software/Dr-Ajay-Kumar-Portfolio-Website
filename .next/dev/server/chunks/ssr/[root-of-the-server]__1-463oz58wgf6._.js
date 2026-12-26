module.exports=[(()=>{"use strict";return["[project]/app/case-study/page.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>CaseStudyPage,
    "metadata",
    ()=>metadata
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-rsc] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$stethoscope$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Stethoscope$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/stethoscope.js [app-rsc] (ecmascript) <export default as Stethoscope>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$CaseStudyVideoGallery$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/CaseStudyVideoGallery.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ScrollReveal$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ScrollReveal.tsx [app-rsc] (ecmascript)");
;
;
;
;
;
const metadata = {
    title: "Case Study",
    description: "Clinical experience, surgical oncology expertise, and anonymized educational overview by Dr. Ajay Kumar.",
    alternates: {
        canonical: "/case-study"
    }
};
const CASE_SECTIONS = [
    {
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$stethoscope$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Stethoscope$3e$__["Stethoscope"],
        title: "Surgical Expertise & Patient Care",
        description: "Dr. Ajay Kumar demonstrating his surgical expertise and dedication in the operating theatre. His approach focuses on providing quality medical care, attentive surgical support, and compassionate treatment to patients.",
        hindiNote: "ऑपरेशन थिएटर में डॉ. अजय कुमार अपनी चिकित्सा विशेषज्ञता और समर्पण के साथ सर्जिकल प्रक्रिया में भाग लेते हुए। उनका उद्देश्य मरीजों को बेहतर चिकित्सा देखभाल, सुरक्षित उपचार और मानवीय संवेदनशीलता के साथ स्वास्थ्य सेवाएँ प्रदान करना है।",
        image: "/images/surgical-ot-care.jpg",
        alt: "Dedicated Surgical Care – Expertise, Precision & Compassion"
    },
    {
        title: "Advanced Surgical Care & Clinical Expertise",
        description: "Dr. Ajay Kumar performing a surgical procedure alongside his medical team in the operating theatre. This photograph reflects his surgical expertise, teamwork, precision, and commitment to quality patient care.",
        hindiNote: "ऑपरेशन थिएटर में डॉ. अजय कुमार अपनी टीम के साथ सर्जिकल प्रक्रिया को कुशलतापूर्वक पूरा करते हुए। यह तस्वीर उनकी सर्जिकल विशेषज्ञता, टीमवर्क, एकाग्रता और मरीजों की बेहतर देखभाल के प्रति प्रतिबद्धता को दर्शाती है।",
        image: "/images/advanced-surgical-care.jpg",
        alt: "Precision in Surgery, Compassion in Care"
    },
    {
        title: "Community Healthcare & Free Medical Camp",
        description: "Dr. Ajay Kumar providing medical consultation and healthcare guidance to patients at a community health camp. The initiative aims to make healthcare services more accessible to rural and underserved communities.",
        hindiNote: "डॉ. अजय कुमार सामुदायिक स्वास्थ्य शिविर में मरीजों को चिकित्सा परामर्श एवं स्वास्थ्य संबंधी मार्गदर्शन प्रदान करते हुए, ताकि ग्रामीण एवं जरूरतमंद लोगों तक बेहतर स्वास्थ्य सेवाएँ पहुँच सकें।",
        image: "/images/community-medical-camp.jpg",
        alt: "Healthcare Beyond Hospitals – Serving Communities with Compassion"
    },
    {
        title: "Cancer Awareness & Patient Education",
        description: "Dr. Ajay Kumar is committed to spreading cancer awareness and making essential medical information accessible to underserved communities, guiding patients about early warning signs, timely screening, and treatment options.",
        hindiNote: "कैंसर जागरूकता एवं मरीजों को सही मार्गदर्शन: डॉ. अजय कुमार जरूरतमंद और वंचित लोगों तक कैंसर के शुरुआती लक्षणों, समय पर जांच और उपचार के विकल्पों की सही जानकारी पहुँचाने के लिए समर्पित हैं।",
        image: "/images/cancer-awareness-education.jpg",
        alt: "Dr. Ajay Kumar - Cancer Awareness & Patient Guidance"
    },
    {
        title: "Cancer Surgery & Reconstructive Care",
        description: "Dr. Ajay Kumar focuses on the surgical management of complex cancer cases. His approach aims to treat the disease while considering the restoration of affected areas and preserving their function through appropriate surgical planning.",
        hindiNote: "कैंसर सर्जरी एवं पुनर्निर्माण चिकित्सा: डॉ. अजय कुमार कैंसर से संबंधित जटिल मामलों के सर्जिकल प्रबंधन, ट्यूमर हटाने और प्रभावित हिस्से की संरचना व कार्यक्षमता को बेहतर बनाए रखने के लिए समर्पित हैं।",
        image: "/images/case-reconstructive-before.jpg",
        hoverImage: "/images/case-reconstructive-after.jpg",
        alt: "Dr. Ajay Kumar - Cancer Surgery & Reconstructive Care"
    },
    {
        title: "Community Cancer Awareness & Outreach",
        description: "Dr. Ajay Kumar is committed to extending cancer awareness and essential medical guidance to underserved communities through health camps, educating people about early warning signs and timely screening.",
        hindiNote: "सामुदायिक कैंसर जागरूकता एवं स्वास्थ्य सेवा: डॉ. अजय कुमार स्वास्थ्य शिविरों के माध्यम से जरूरतमंद लोगों को कैंसर के शुरुआती लक्षणों, समय पर जांच और उचित चिकित्सकीय परामर्श के प्रति जागरूक करते हैं।",
        image: "/images/community-cancer-outreach.jpg",
        alt: "Dr. Ajay Kumar - Community Cancer Awareness & Outreach"
    },
    {
        title: "Medical Education & Professional Leadership",
        description: "Dr. Ajay Kumar actively participates in medical seminars and professional conferences, sharing his knowledge and experience with the medical community on cancer care, surgical practices, and healthcare awareness.",
        hindiNote: "चिकित्सा शिक्षा एवं विशेषज्ञ मार्गदर्शन: डॉ. अजय कुमार मेडिकल सेमिनार और कॉन्फ्रेंस के माध्यम से कैंसर उपचार, आधुनिक सर्जिकल तकनीकों और स्वास्थ्य सेवाओं पर अपने अनुभव साझा करते हैं।",
        image: "/images/medical-education-seminar.jpg",
        alt: "Dr. Ajay Kumar - Medical Seminar & Conference"
    }
];
function CaseStudyPage() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "bg-white",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "border-b border-slate-200 bg-[#faf9f6] pt-24 pb-8 sm:pt-24 sm:pb-10",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-xs font-semibold tracking-wider text-[#0d7a72] uppercase",
                            children: "Clinical Experience"
                        }, void 0, false, {
                            fileName: "[project]/app/case-study/page.tsx",
                            lineNumber: 105,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                            className: "font-serif-display mt-2 text-4xl font-bold text-[#0a2240] sm:text-5xl",
                            children: "Clinical & Surgical Overview"
                        }, void 0, false, {
                            fileName: "[project]/app/case-study/page.tsx",
                            lineNumber: 108,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-3 max-w-2xl text-base text-slate-600",
                            children: "Educational overview of surgical oncology practice, patient confidentiality, and community cancer care."
                        }, void 0, false, {
                            fileName: "[project]/app/case-study/page.tsx",
                            lineNumber: 111,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/case-study/page.tsx",
                    lineNumber: 104,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/case-study/page.tsx",
                lineNumber: 103,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "py-16 sm:py-20",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "divide-y divide-slate-200",
                        children: CASE_SECTIONS.map((item, index)=>{
                            const Icon = item.icon;
                            const isReversed = index % 2 === 1;
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ScrollReveal$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                delay: index * 60,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                                    className: "group grid items-center gap-10 py-12 first:pt-0 lg:grid-cols-12 lg:gap-14",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: `lg:col-span-5 ${isReversed ? "lg:order-2" : "lg:order-1"}`,
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: `group/photo relative w-full overflow-hidden rounded-xl bg-slate-100 ${index === 0 || index === 1 ? "aspect-[9/16]" : index === 4 ? "aspect-[16/10]" : index === 5 ? "aspect-[4/3.2]" : "aspect-[3/4.2]"}`,
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                                        src: item.image,
                                                        alt: item.alt,
                                                        fill: true,
                                                        quality: 95,
                                                        sizes: "(max-width: 1024px) 100vw, 480px",
                                                        className: "object-cover object-top transition-transform duration-500 ease-out group-hover/photo:scale-105"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/case-study/page.tsx",
                                                        lineNumber: 146,
                                                        columnNumber: 23
                                                    }, this),
                                                    "hoverImage" in item && item.hoverImage && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                                        src: item.hoverImage,
                                                        alt: `${item.alt} - Post-operative`,
                                                        fill: true,
                                                        quality: 95,
                                                        sizes: "(max-width: 1024px) 100vw, 480px",
                                                        className: "object-cover object-top opacity-0 transition-all duration-500 ease-out group-hover/photo:scale-105 group-hover/photo:opacity-100"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/case-study/page.tsx",
                                                        lineNumber: 155,
                                                        columnNumber: 25
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/case-study/page.tsx",
                                                lineNumber: 135,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/app/case-study/page.tsx",
                                            lineNumber: 130,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: `space-y-4 transition-transform duration-500 ease-out group-hover:translate-x-1 lg:col-span-7 ${isReversed ? "lg:order-1" : "lg:order-2"}`,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-xs font-semibold tracking-wider text-[#0d7a72] uppercase",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: item.eyebrow
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/case-study/page.tsx",
                                                        lineNumber: 174,
                                                        columnNumber: 23
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/case-study/page.tsx",
                                                    lineNumber: 173,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                    className: "font-serif-display text-4xl font-bold text-[#0a2240] sm:text-5xl",
                                                    children: item.title
                                                }, void 0, false, {
                                                    fileName: "[project]/app/case-study/page.tsx",
                                                    lineNumber: 177,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-base leading-relaxed text-slate-700 sm:text-lg",
                                                    children: item.description
                                                }, void 0, false, {
                                                    fileName: "[project]/app/case-study/page.tsx",
                                                    lineNumber: 181,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "font-hindi border-l-3 border-[#0d7a72] pl-4 text-base leading-relaxed font-medium text-slate-800 sm:text-lg",
                                                    children: item.hindiNote
                                                }, void 0, false, {
                                                    fileName: "[project]/app/case-study/page.tsx",
                                                    lineNumber: 185,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/case-study/page.tsx",
                                            lineNumber: 168,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/case-study/page.tsx",
                                    lineNumber: 126,
                                    columnNumber: 19
                                }, this)
                            }, item.title, false, {
                                fileName: "[project]/app/case-study/page.tsx",
                                lineNumber: 125,
                                columnNumber: 17
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/app/case-study/page.tsx",
                        lineNumber: 120,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/app/case-study/page.tsx",
                    lineNumber: 119,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/case-study/page.tsx",
                lineNumber: 118,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$CaseStudyVideoGallery$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/app/case-study/page.tsx",
                lineNumber: 197,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/case-study/page.tsx",
        lineNumber: 102,
        columnNumber: 5
    }, this);
}
}),"[project]/components/CaseStudyVideoGallery.tsx [app-rsc] (client reference proxy)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/components/CaseStudyVideoGallery.tsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/CaseStudyVideoGallery.tsx", "default");
}),"[project]/components/CaseStudyVideoGallery.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$CaseStudyVideoGallery$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/components/CaseStudyVideoGallery.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$CaseStudyVideoGallery$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),"[project]/components/ScrollReveal.tsx [app-rsc] (client reference proxy)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/components/ScrollReveal.tsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/ScrollReveal.tsx", "default");
}),"[project]/components/ScrollReveal.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ScrollReveal$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/components/ScrollReveal.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ScrollReveal$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
})]})(),"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),"[project]/app/case-study/page.tsx [app-rsc] (ecmascript, Next.js Server Component)",(function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/app/case-study/page.tsx [app-rsc] (ecmascript)"));
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__1-463oz58wgf6._.js.map