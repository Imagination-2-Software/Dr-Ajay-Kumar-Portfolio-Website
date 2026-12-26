module.exports=[(()=>{"use strict";return["[project]/app/achievements/page.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>AchievementsPage,
    "metadata",
    ()=>metadata
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-rsc] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Calendar$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/calendar.js [app-rsc] (ecmascript) <export default as Calendar>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$building$2d$2$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Building2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/building-2.js [app-rsc] (ecmascript) <export default as Building2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ScrollReveal$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ScrollReveal.tsx [app-rsc] (ecmascript)");
;
;
;
;
const metadata = {
    title: "Achievements",
    description: "Verified awards, recognitions, and community healthcare initiatives by Dr. Ajay Kumar.",
    alternates: {
        canonical: "/achievements"
    }
};
const AWARDS = [
    {
        title: "Gold Medal in Cancer Field",
        date: "12-12-2022",
        authority: "Banaras Hindu University",
        image: "/images/bhu-gold-medal-hd.jpg",
        description: "काशी हिंदू विश्वविद्यालय (BHU) के चिकित्सा विज्ञान संस्थान में आयोजित दीक्षांत समारोह (12 दिसंबर 2022) में डॉ. अजय कुमार को एमसीएच सर्जिकल ऑन्कोलॉजी में सर्वाधिक अंक प्राप्त करने पर त्रिवेणी देवी आनंदी पाल पोद्दार स्वर्ण पदक (Gold Medal) से सम्मानित किया गया।"
    },
    {
        title: "UP Ratan Award",
        date: "17 June 2025",
        authority: "Lucknow, Uttar Pradesh",
        image: "/images/up-ratan-award.jpg",
        description: "Dr. Ajay Kumar was honoured with the UP Ratan Award at a ceremony held in Lucknow, Uttar Pradesh, on 17 June 2025. This recognition marks an important milestone in his professional journey and acknowledges his contribution to the medical profession.\n\nडॉ. अजय कुमार को 17 जून 2025 को लखनऊ, उत्तर प्रदेश में आयोजित समारोह में यूपी रतन अवॉर्ड से सम्मानित किया गया। यह सम्मान उनकी व्यावसायिक यात्रा का एक महत्वपूर्ण पड़ाव है।"
    },
    {
        title: "Pioneer in Healthcare Award ",
        date: "03 May 2023",
        authority: "Outlook Group ",
        image: "/images/pioneer-healthcare-solo.jpg",
        description: "डॉ. अजय कुमार को 3 मई 2023 को देश के प्रतिष्ठित मीडिया संस्थान Outlook Group द्वारा Healthcare एवं Cancer Care के क्षेत्र में उनके उत्कृष्ट कार्य के लिए Pioneer in Healthcare सम्मान से सम्मानित किया गया। यह recognition Outlook की विशेष पहल “Pioneers in Healthcare – The Good Doctors” coffee table book का हिस्सा था, जिसमें भारत के 30 outstanding doctors को शामिल किया गया। इस अवसर पर उन्हें तत्कालीन राज्यसभा उपसभापति श्री हरिवंश जी द्वारा सम्मानित किया गया।"
    },
    {
        title: "विंध्य गौरव सम्मान ",
        date: "15 December 2025",
        authority: "परफेक्ट मिशन (Perfect Mission)",
        image: "/images/vindhya-gaurav-samman.jpg",
        description: "डॉ. अजय कुमार को 15 दिसंबर 2025 को परफेक्ट मिशन (Perfect Mission) के 8वें स्थापना दिवस समारोह में मिर्जापुर जनपद में कैंसर के क्षेत्र में उत्कृष्ट कार्य एवं बेहतर स्वास्थ्य सेवाओं में योगदान के लिए विंध्य गौरव सम्मान – 2025 से सम्मानित किया गया।"
    },
    {
        title: "मुख्यमंत्री श्री योगी आदित्यनाथ जी से शिष्टाचार भेंट",
        date: "08 July 2025",
        authority: "Hon’ble CM Shri Yogi Adityanath Ji ",
        image: "/images/cm-yogi-meeting.jpg",
        description: "दिनांक 08 जुलाई 2025 को डॉ. अजय कुमार ने उत्तर प्रदेश के माननीय मुख्यमंत्री श्री योगी आदित्यनाथ जी से शिष्टाचार भेंट की और वाराणसी एवं आसपास के क्षेत्रों में कैंसर उपचार की चुनौतियों पर चर्चा की।\n\nOn 8 July 2025, Dr. Ajay Kumar met Hon’ble Chief Minister Shri Yogi Adityanath Ji to discuss cancer-related healthcare issues in Varanasi and nearby areas."
    },
    {
        title: "यूपी रत्न अवॉर्ड ",
        date: "08 September 2026",
        authority: "UP Ki Awaaz ",
        image: "/images/up-ratan-award-2026.jpg",
        description: "डॉ. अजय कुमार को स्वास्थ्य एवं समाजसेवा के क्षेत्र में उत्कृष्ट योगदान के लिए 08 सितंबर 2026 को होटल क्लार्क्स प्लाजा, लखनऊ में 'यूपी की आवाज़' द्वारा प्रतिष्ठित यूपी रत्न अवॉर्ड 2026 से सम्मानित किया गया।\n\nHonoured with the UP Ratan Award 2026 by UP Ki Awaaz at Hotel Clarks Plaza, Lucknow, recognizing his dedication to healthcare, cancer care, and social service."
    },
    {
        title: "हेल्थ आइकॉन अवॉर्ड ",
        date: "05 July 2026",
        authority: "Dainik Jagran & Radio City 91.9 FM ",
        image: "/images/health-icon-award-2026.jpg",
        description: "डॉ. अजय कुमार को कैंसर देखभाल एवं स्वास्थ्य सेवा के क्षेत्र में सराहनीय योगदान के लिए 05 जुलाई 2026 को वाराणसी में दैनिक जागरण एवं रेडियो सिटी 91.9 FM के सहयोग से आयोजित समारोह में हेल्थ आइकॉन अवॉर्ड 2026 से सम्मानित किया गया।\n\nHonoured with the Health Icon Award 2026 in Varanasi on 5 July 2026 (in association with Dainik Jagran & Radio City 91.9 FM) for his dedication to healthcare and cancer care."
    }
];
function AchievementsPage() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ScrollReveal$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-white",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    className: "border-b border-slate-200 bg-[#faf9f6] pt-24 pb-8 sm:pt-24 sm:pb-10",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-xs font-semibold tracking-wider text-[#0d7a72] uppercase",
                                children: "Milestones & Community Impact"
                            }, void 0, false, {
                                fileName: "[project]/app/achievements/page.tsx",
                                lineNumber: 84,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "font-serif-display mt-2 text-4xl font-bold text-[#0a2240] sm:text-5xl",
                                children: "Achievements & Recognition"
                            }, void 0, false, {
                                fileName: "[project]/app/achievements/page.tsx",
                                lineNumber: 87,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-3 max-w-2xl text-base text-slate-600",
                                children: "Verified awards, professional recognitions, and community service."
                            }, void 0, false, {
                                fileName: "[project]/app/achievements/page.tsx",
                                lineNumber: 90,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/achievements/page.tsx",
                        lineNumber: 83,
                        columnNumber: 9
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/app/achievements/page.tsx",
                    lineNumber: 82,
                    columnNumber: 7
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    className: "py-16 sm:py-20",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "divide-y divide-slate-200",
                            children: AWARDS.map((award, index)=>{
                                const isReversed = index % 2 === 1;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                                    className: "group grid items-center gap-10 py-12 first:pt-0 lg:grid-cols-12 lg:gap-14",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: `lg:col-span-5 ${isReversed ? "lg:order-2" : "lg:order-1"}`,
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: `relative w-full overflow-hidden rounded-xl bg-slate-100 ${index === 0 || index === 1 || index === 5 ? "aspect-[3/4.4]" : "aspect-[4/3.2]"}`,
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                                    src: award.image,
                                                    alt: award.title,
                                                    fill: true,
                                                    quality: 95,
                                                    sizes: "(max-width: 1024px) 100vw, 480px",
                                                    className: "object-cover object-top transition-transform duration-500 ease-out hover:scale-105"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/achievements/page.tsx",
                                                    lineNumber: 119,
                                                    columnNumber: 23
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/app/achievements/page.tsx",
                                                lineNumber: 112,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/app/achievements/page.tsx",
                                            lineNumber: 107,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: `space-y-4 transition-transform duration-500 ease-out group-hover:translate-x-1 lg:col-span-7 ${isReversed ? "lg:order-1" : "lg:order-2"}`,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                    className: "font-serif-display text-4xl font-bold text-[#0a2240] sm:text-5xl",
                                                    children: award.title
                                                }, void 0, false, {
                                                    fileName: "[project]/app/achievements/page.tsx",
                                                    lineNumber: 136,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex flex-wrap items-center gap-6 pt-1 text-base font-medium text-slate-700",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "inline-flex items-center gap-2 text-[#14468c]",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$building$2d$2$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Building2$3e$__["Building2"], {
                                                                    className: "h-4 w-4 text-[#0d7a72]"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/achievements/page.tsx",
                                                                    lineNumber: 142,
                                                                    columnNumber: 25
                                                                }, this),
                                                                award.authority
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/achievements/page.tsx",
                                                            lineNumber: 141,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "inline-flex items-center gap-2 text-slate-600",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Calendar$3e$__["Calendar"], {
                                                                    className: "h-4 w-4 text-[#0d7a72]"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/achievements/page.tsx",
                                                                    lineNumber: 146,
                                                                    columnNumber: 25
                                                                }, this),
                                                                award.date
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/achievements/page.tsx",
                                                            lineNumber: 145,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/achievements/page.tsx",
                                                    lineNumber: 140,
                                                    columnNumber: 21
                                                }, this),
                                                award.description && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "font-hindi border-l-3 border-[#0d7a72] pl-4 text-base leading-relaxed whitespace-pre-line text-slate-700 sm:text-lg",
                                                    children: award.description
                                                }, void 0, false, {
                                                    fileName: "[project]/app/achievements/page.tsx",
                                                    lineNumber: 152,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/achievements/page.tsx",
                                            lineNumber: 131,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, award.title, true, {
                                    fileName: "[project]/app/achievements/page.tsx",
                                    lineNumber: 102,
                                    columnNumber: 17
                                }, this);
                            })
                        }, void 0, false, {
                            fileName: "[project]/app/achievements/page.tsx",
                            lineNumber: 98,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/achievements/page.tsx",
                        lineNumber: 97,
                        columnNumber: 9
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/app/achievements/page.tsx",
                    lineNumber: 96,
                    columnNumber: 7
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/achievements/page.tsx",
            lineNumber: 81,
            columnNumber: 5
        }, this)
    }, void 0, false, {
        fileName: "[project]/app/achievements/page.tsx",
        lineNumber: 80,
        columnNumber: 5
    }, this);
}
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
}),"[project]/app/achievements/page.tsx [app-rsc] (ecmascript, Next.js Server Component)",(function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/app/achievements/page.tsx [app-rsc] (ecmascript)"));
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__0m8_ktsxa90ud._.js.map