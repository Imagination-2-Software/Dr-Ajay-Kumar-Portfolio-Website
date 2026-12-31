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
    },
    {
        title: "गंगा पुत्र सम्मान",
        date: "माँ गंगा प्राकट्य उत्सव",
        authority: "श्रीकुल पीठ",
        image: "/images/ganga-putra-samman-dr-ajay-kumar.jpg",
        description: "माँ गंगा प्राकट्य उत्सव के पावन अवसर पर डॉ. अजय कुमार को प्रतिष्ठित ‘गंगा पुत्र सम्मान’ से सम्मानित किया गया। ‘गंगा तट पर संस्कृति, श्रद्धा और सनातन का संगम’ की भावना से ओतप्रोत इस विशेष आयोजन में परम पूज्य श्री श्री 1008 डॉ. सच्चिद्रानाथ महाराज, पीठाधीश्वर, श्रीकुल पीठ के कर-कमलों द्वारा उन्हें यह सम्मान प्रदान किया गया।\n\nयह सम्मान भारतीय संस्कृति, आध्यात्मिक मूल्यों एवं माँ गंगा के प्रति आस्था और श्रद्धा का प्रतीक है। यह उपलब्धि डॉ. अजय कुमार की जीवन यात्रा में एक गौरवपूर्ण एवं अविस्मरणीय अध्याय है।"
    },
    {
        title: "पायनियर्स ऑफ इंडिया सम्मान",
        date: "Pioneers of India",
        authority: "THE WEEK CONNECT",
        image: "/images/pioneers-of-india-dr-ajay-kumar.jpg",
        description: "द वीक कनेक्ट (THE WEEK CONNECT) द्वारा प्रस्तुत ‘पायनियर्स ऑफ इंडिया’ (Pioneers of India) के विशेष समारोह में डॉ. अजय कुमार को सम्मानित किया गया। इस अवसर पर उन्हें स्वर्णिम वृक्ष की आकृति वाला स्मृति चिह्न प्रदान किया गया।\n\nयह सम्मान डॉ. अजय कुमार की व्यावसायिक यात्रा में एक महत्वपूर्ण एवं गौरवपूर्ण उपलब्धि है। यह अवसर उन्हें निरंतर उत्कृष्टता की दिशा में आगे बढ़ने तथा अपने कार्यों के माध्यम से समाज में सकारात्मक परिवर्तन लाने की प्रेरणा देता है।"
    },
    {
        title: "चुनार गौरव सम्मान ",
        date: "2026",
        authority: "चुनार क्लब वेलफेयर सोसाइटी",
        image: "/images/chunar-gaurav-samman-2026-dr-ajay-prajapati.jpg",
        description: "चिकित्सा सेवा के क्षेत्र में योगदान के लिए डॉ. अजय प्रजापति को चुनार क्लब वेलफेयर सोसाइटी द्वारा ‘चुनार गौरव सम्मान 2026’ से सम्मानित किया गया। कैंसर सर्जन के रूप में उन्हें चिकित्सा सेवा सम्मान की श्रेणी में यह सम्मान प्रदान किया गया।\n\nयह सम्मान चिकित्सा के प्रति उनके समर्पण, सेवाभाव एवं मानवीय मूल्यों के प्रति प्रतिबद्धता को रेखांकित करता है। उनकी चिकित्सा यात्रा में यह एक गौरवपूर्ण उपलब्धि है, जो जनसेवा और बेहतर स्वास्थ्य सेवाओं की दिशा में निरंतर कार्य करने की प्रेरणा देती है।"
    },
    {
        title: "नेशनल प्रेसिडेंट स्पेशल एप्रिसिएशन अवॉर्ड ",
        date: "14 अक्टूबर 2022",
        authority: "इंडियन मेडिकल एसोसिएशन (IMA)",
        image: "/images/ima-national-president-award-2022-dr-ajay-kumar.jpg",
        description: "चिकित्सा के क्षेत्र में उत्कृष्ट एवं विशिष्ट सेवाओं के लिए डॉ. अजय कुमार को इंडियन मेडिकल एसोसिएशन (IMA) द्वारा प्रतिष्ठित ‘नेशनल प्रेसिडेंट स्पेशल एप्रिसिएशन अवॉर्ड 2022’ से सम्मानित किया गया।\n\n14 अक्टूबर 2022 को आईएमए भवन, आजमगढ़ में इंडियन मेडिकल एसोसिएशन की आजमगढ़ शाखा द्वारा आयोजित विशेष सम्मान समारोह में आईएमए के तत्कालीन राष्ट्रीय अध्यक्ष डॉ. सहजानंद प्रसाद सिंह द्वारा उन्हें यह सम्मान प्रदान किया गया।\n\nयह सम्मान चिकित्सा सेवा के प्रति उनके समर्पण, व्यावसायिक उत्कृष्टता एवं विशिष्ट योगदान की मान्यता है। यह उपलब्धि उनकी चिकित्सा यात्रा का एक महत्वपूर्ण एवं गौरवपूर्ण अध्याय है।"
    },
    {
        title: "कैंसर चिकित्सा में उत्कृष्टता सम्मान 2023",
        date: "5 मई 2023",
        authority: "उत्तर प्रदेश सरकार (आयुष मंत्रालय)",
        image: "/images/cancer-excellence-award-2023-dr-ajay-kumar.jpg",
        description: "कैंसर चिकित्सा के क्षेत्र में उत्कृष्ट कार्य एवं विशिष्ट योगदान के लिए डॉ. अजय कुमार को 5 मई 2023 को उत्तर प्रदेश सरकार के तत्कालीन आयुष मंत्री माननीय श्री दयाशंकर मिश्रा के कर-कमलों द्वारा सम्मानित किया गया।\n\nयह सम्मान कैंसर चिकित्सा के प्रति उनके समर्पण, चिकित्सकीय उत्कृष्टता एवं रोगियों की सेवा के प्रति प्रतिबद्धता को रेखांकित करता है। उनकी चिकित्सा यात्रा में यह एक महत्वपूर्ण एवं गौरवपूर्ण उपलब्धि है।\n\nयह सम्मान उन्हें कैंसर रोगियों के लिए बेहतर चिकित्सा सेवाएँ उपलब्ध कराने तथा समाज में कैंसर के प्रति जागरूकता बढ़ाने की दिशा में निरंतर कार्य करने की प्रेरणा देता है।"
    },
    {
        title: "स्टाम्प मंत्री श्री रविन्द्र जायसवाल द्वारा सम्मान",
        date: "5 मई 2023",
        authority: "उत्तर प्रदेश सरकार (स्टाम्प मंत्रालय)",
        image: "/images/ravindra-jaiswal-cancer-award-2023.jpg",
        description: "कैंसर चिकित्सा के क्षेत्र में उत्कृष्ट कार्य एवं विशिष्ट योगदान के लिए डॉ. अजय कुमार को 5 मई 2023 को उत्तर प्रदेश सरकार के तत्कालीन स्टाम्प मंत्री माननीय श्री रविन्द्र जायसवाल के कर-कमलों द्वारा सम्मानित किया गया।\n\nयह सम्मान कैंसर चिकित्सा के प्रति उनके समर्पण, चिकित्सकीय उत्कृष्टता एवं रोगियों की सेवा के प्रति प्रतिबद्धता की पहचान है। उनके लिए यह सम्मान चिकित्सा के माध्यम से समाज की सेवा करने की दिशा में एक महत्वपूर्ण एवं गौरवपूर्ण उपलब्धि है।\n\nयह उपलब्धि उन्हें कैंसर रोगियों के लिए बेहतर उपचार सुविधाएँ उपलब्ध कराने एवं जनस्वास्थ्य के क्षेत्र में निरंतर योगदान देने की प्रेरणा प्रदान करती है।"
    },
    {
        title: "राष्ट्रीय प्रतिभा सम्मान 2024",
        date: "28 अप्रैल 2024",
        authority: "गोल्डन स्पैरोज़ (Golden Sparrows)",
        image: "/images/rashtriya-pratibha-samman-2024-dr-ajay-kumar.jpg",
        description: "डॉ. अजय कुमार को 28 अप्रैल 2024 को गोल्डन स्पैरोज़ (Golden Sparrows) द्वारा प्रस्तुत विशेष सम्मान समारोह में ‘राष्ट्रीय प्रतिभा सम्मान 2024’ से सम्मानित किया गया। इस अवसर पर उन्हें ‘रियल लाइफ सुपर हीरो’ (Real Life Super Hero) की विशेष उपाधि से भी विभूषित किया गया।\n\nइस समारोह में प्रसिद्ध बॉलीवुड अभिनेत्री सुधा चंद्रन मुख्य अतिथि के रूप में उपस्थित रहीं। यह सम्मान डॉ. अजय कुमार की व्यावसायिक यात्रा में एक महत्वपूर्ण एवं गौरवपूर्ण उपलब्धि है।\n\n‘रियल लाइफ सुपर हीरो’ के रूप में मिली यह पहचान उन्हें मानव सेवा, सामाजिक उत्तरदायित्व एवं जनकल्याण की दिशा में निरंतर कार्य करने की प्रेरणा देती है।"
    },
    {
        title: "यूपी रत्न अवॉर्ड 2026",
        date: "8 सितंबर 2026",
        authority: "यूपी की आवाज",
        image: "/images/up-ratna-award-2026-dr-ajay-kumar.jpg",
        description: "स्वास्थ्य एवं समाजसेवा के क्षेत्र में योगदान के लिए डॉ. अजय कुमार के नाम ‘यूपी रत्न अवॉर्ड 2026’ अंकित है। ‘यूपी की आवाज’ के इस सम्मान समारोह के लिए 8 सितंबर 2026 को होटल क्राउन प्लाजा, लखनऊ का उल्लेख किया गया है।\n\nयह सम्मान चिकित्सा सेवा के प्रति उनके समर्पण, सामाजिक उत्तरदायित्व एवं जनकल्याण के प्रति प्रतिबद्धता को रेखांकित करता है। स्वास्थ्य सेवाओं और समाजसेवा से जुड़ी उनकी यह पहचान उनकी व्यावसायिक यात्रा में एक महत्वपूर्ण उपलब्धि है।"
    },
    {
        title: "श्री अनिल राजभर द्वारा सम्मान",
        date: "5 मई 2023",
        authority: "उत्तर प्रदेश सरकार (श्रम एवं रोजगार मंत्रालय)",
        image: "/images/anil-rajbhar-award-dr-ajay-kumar-2023.jpg",
        description: "कैंसर चिकित्सा के क्षेत्र में उत्कृष्ट कार्य एवं उल्लेखनीय योगदान के लिए डॉ. अजय कुमार को 5 मई 2023 को उत्तर प्रदेश सरकार के तत्कालीन श्रम एवं रोजगार मंत्री माननीय श्री अनिल राजभर के कर-कमलों द्वारा सम्मानित किया गया।\n\nयह सम्मान कैंसर चिकित्सा के प्रति उनके समर्पण, चिकित्सकीय उत्कृष्टता एवं रोगियों की सेवा के प्रति प्रतिबद्धता को रेखांकित करता है। चिकित्सा एवं जनसेवा के क्षेत्र में उनकी यह उपलब्धि उनकी व्यावसायिक यात्रा का एक गौरवपूर्ण अध्याय है।\n\nयह सम्मान उन्हें कैंसर रोगियों के लिए बेहतर स्वास्थ्य सेवाएँ उपलब्ध कराने एवं समाज में कैंसर के प्रति जागरूकता बढ़ाने की दिशा में निरंतर कार्य करने की प्रेरणा देता है।"
    },
    {
        title: "इंस्पायरिंग इंडियन अवॉर्ड 2026",
        date: "28 नवंबर 2026",
        authority: "नई दिल्ली",
        image: "/images/inspiring-indian-award-2026-dr-ajay-kumar.jpg",
        description: "बेहतर एवं सशक्त भारत के निर्माण में उत्कृष्ट योगदान और प्रेरणादायक उपलब्धियों की मान्यता स्वरूप डॉ. अजय कुमार को ‘इंस्पायरिंग इंडियन अवॉर्ड 2026’ का प्रशस्ति पत्र प्रदान किया गया।\n\nप्रशस्ति पत्र पर 28 नवंबर 2026, नई दिल्ली का उल्लेख है। इस विशेष सम्मान समारोह की मुख्य अतिथि के रूप में पद्मश्री से सम्मानित प्रसिद्ध भारतीय एथलीट श्रीमती अंजू बॉबी जॉर्ज का नाम अंकित है।\n\nयह सम्मान डॉ. अजय कुमार के समर्पण, सामाजिक उत्तरदायित्व एवं राष्ट्र निर्माण में उनके योगदान की पहचान है। उनकी व्यावसायिक यात्रा में यह उपलब्धि एक महत्वपूर्ण एवं गौरवपूर्ण अध्याय है।"
    },
    {
        title: "हिन्दुस्तान – एक शाम डॉक्टर्स के नाम 2026",
        date: "2026",
        authority: "हिन्दुस्तान & चेतमणि (वाराणसी)",
        image: "/images/hindustan-ek-shaam-doctors-ke-naam-2026.jpg",
        description: "चिकित्सा एवं स्वास्थ्य सेवा के क्षेत्र में योगदान के लिए डॉ. अजय कुमार को हिन्दुस्तान के विशेष कार्यक्रम ‘एक शाम डॉक्टर्स के नाम 2026’ का स्मृति चिह्न प्राप्त हुआ।\n\nहिन्दुस्तान की 25वीं वर्षगांठ के उपलक्ष्य में वाराणसी में चेतमणि (Chetmani) द्वारा प्रस्तुत यह कार्यक्रम चिकित्सकों के समर्पण, सेवाभाव एवं समाज के प्रति उनके महत्वपूर्ण योगदान को समर्पित है।\n\nयह सम्मान डॉ. अजय कुमार की चिकित्सा यात्रा में एक गौरवपूर्ण उपलब्धि है, जो उन्हें मानव सेवा, रोगियों की देखभाल एवं बेहतर स्वास्थ्य सेवाओं की दिशा में निरंतर कार्य करने की प्रेरणा देता है।"
    },
    {
        title: "100 इंस्पायरिंग इंडियंस 2026",
        date: "2026",
        authority: "डॉ. तिलक तंवर",
        image: "/images/100-inspiring-indians-2026-dr-ajay-kumar.jpg",
        description: "डॉ. तिलक तंवर की विशेष पहल ‘100 Inspiring Indians 2026’ भारत की प्रेरणादायक हस्तियों को समर्पित एक विशेष प्रकाशन है। यह पहल विभिन्न क्षेत्रों में उल्लेखनीय योगदान देने वाले व्यक्तित्वों की उपलब्धियों और प्रेरणादायक जीवन यात्राओं को सामने लाती है।\n\nइस विशेष अवसर पर डॉ. अजय कुमार ‘100 Inspiring Indians 2026’ पुस्तक के साथ उपस्थित रहे। यह अवसर चिकित्सा, समाजसेवा एवं राष्ट्र निर्माण के क्षेत्र में सकारात्मक योगदान के महत्व को रेखांकित करता है।\n\nऐसी प्रेरणादायक पहल समाज में उत्कृष्टता, समर्पण एवं जनसेवा की भावना को प्रोत्साहित करती है और आने वाली पीढ़ियों को अपने कार्यों के माध्यम से सकारात्मक परिवर्तन लाने की प्रेरणा देती है।"
    },
    {
        title: "जागरण हेल्थ एंड वेलनेस अवॉर्ड 2025",
        date: "29 जून 2025",
        authority: "दैनिक जागरण (वाराणसी)",
        image: "/images/jagran-health-wellness-award-2025-dr-ajay-kumar.jpg",
        description: "चिकित्सा एवं स्वास्थ्य सेवा के क्षेत्र में उत्कृष्टता के लिए डॉ. अजय कुमार को दैनिक जागरण द्वारा ‘जागरण हेल्थ एंड वेलनेस अवॉर्ड 2025’ से सम्मानित किया गया।\n\n29 जून 2025 को वाराणसी में आयोजित इस सम्मान समारोह में चक्रपदी कैंसर एंड मल्टीस्पेशियलिटी हॉस्पिटल (Chakrapadi Cancer & Multispeciality Hospital) के कैंसर सर्जन डॉ. अजय कुमार को उत्कृष्टता प्रमाणपत्र (Certificate of Excellence) प्रदान किया गया।\n\nयह सम्मान कैंसर चिकित्सा के प्रति उनके समर्पण, चिकित्सकीय उत्कृष्टता एवं रोगियों की सेवा के प्रति प्रतिबद्धता को रेखांकित करता है। उनकी चिकित्सा यात्रा में यह उपलब्धि एक महत्वपूर्ण एवं गौरवपूर्ण अध्याय है।"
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
                                lineNumber: 188,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "font-serif-display mt-2 text-4xl font-bold text-[#0a2240] sm:text-5xl",
                                children: "Achievements & Recognition"
                            }, void 0, false, {
                                fileName: "[project]/app/achievements/page.tsx",
                                lineNumber: 191,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-3 max-w-2xl text-base text-slate-600",
                                children: "Verified awards, professional recognitions, and community service."
                            }, void 0, false, {
                                fileName: "[project]/app/achievements/page.tsx",
                                lineNumber: 194,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/achievements/page.tsx",
                        lineNumber: 187,
                        columnNumber: 9
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/app/achievements/page.tsx",
                    lineNumber: 186,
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
                                                className: `relative w-full overflow-hidden rounded-xl bg-slate-100 ${index === 0 || index === 1 || index === 5 || index === 7 || index === 8 || index === 9 || index === 11 || index === 12 || index === 15 || index === 16 || index === 17 || index === 18 || index === 19 ? "aspect-[3/4.4]" : index === 10 ? "aspect-[21/10]" : "aspect-[4/3.2]"}`,
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                                    src: award.image,
                                                    alt: award.title,
                                                    fill: true,
                                                    quality: 95,
                                                    sizes: "(max-width: 1024px) 100vw, 480px",
                                                    className: "object-cover object-top transition-transform duration-500 ease-out hover:scale-105"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/achievements/page.tsx",
                                                    lineNumber: 225,
                                                    columnNumber: 23
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/app/achievements/page.tsx",
                                                lineNumber: 216,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/app/achievements/page.tsx",
                                            lineNumber: 211,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: `space-y-4 transition-transform duration-500 ease-out group-hover:translate-x-1 lg:col-span-7 ${isReversed ? "lg:order-1" : "lg:order-2"}`,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                    className: "font-serif-display text-4xl font-bold text-[#0a2240] sm:text-5xl",
                                                    children: award.title.startsWith("100 ") ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "font-sans",
                                                                children: "100"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/achievements/page.tsx",
                                                                lineNumber: 245,
                                                                columnNumber: 27
                                                            }, this),
                                                            award.title.slice(3)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/achievements/page.tsx",
                                                        lineNumber: 244,
                                                        columnNumber: 25
                                                    }, this) : award.title
                                                }, void 0, false, {
                                                    fileName: "[project]/app/achievements/page.tsx",
                                                    lineNumber: 242,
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
                                                                    lineNumber: 255,
                                                                    columnNumber: 25
                                                                }, this),
                                                                award.authority
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/achievements/page.tsx",
                                                            lineNumber: 254,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "inline-flex items-center gap-2 text-slate-600",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Calendar$3e$__["Calendar"], {
                                                                    className: "h-4 w-4 text-[#0d7a72]"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/achievements/page.tsx",
                                                                    lineNumber: 259,
                                                                    columnNumber: 25
                                                                }, this),
                                                                award.date
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/achievements/page.tsx",
                                                            lineNumber: 258,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/achievements/page.tsx",
                                                    lineNumber: 253,
                                                    columnNumber: 21
                                                }, this),
                                                award.description && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "font-hindi border-l-3 border-[#0d7a72] pl-4 text-base leading-relaxed whitespace-pre-line text-slate-700 sm:text-lg",
                                                    children: award.description
                                                }, void 0, false, {
                                                    fileName: "[project]/app/achievements/page.tsx",
                                                    lineNumber: 265,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/achievements/page.tsx",
                                            lineNumber: 237,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, award.title, true, {
                                    fileName: "[project]/app/achievements/page.tsx",
                                    lineNumber: 206,
                                    columnNumber: 17
                                }, this);
                            })
                        }, void 0, false, {
                            fileName: "[project]/app/achievements/page.tsx",
                            lineNumber: 202,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/achievements/page.tsx",
                        lineNumber: 201,
                        columnNumber: 9
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/app/achievements/page.tsx",
                    lineNumber: 200,
                    columnNumber: 7
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/achievements/page.tsx",
            lineNumber: 185,
            columnNumber: 5
        }, this)
    }, void 0, false, {
        fileName: "[project]/app/achievements/page.tsx",
        lineNumber: 184,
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