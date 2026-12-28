(()=>{"use strict";module.exports=["[project]/components/HospitalsMap.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>HospitalsMap
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
;
;
function HospitalsMap({ hospitals }) {
    const containerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        let mapInstance = null;
        let mounted = true;
        async function initMap() {
            const L = (await __turbopack_context__.A("[project]/node_modules/leaflet/dist/leaflet-src.js [app-ssr] (ecmascript, async loader)")).default;
            if (!mounted || !containerRef.current) return;
            // Prevent double initialization in React StrictMode
            if (containerRef.current._leaflet_id) {
                return;
            }
            mapInstance = L.map(containerRef.current).setView([
                25.3176,
                82.9739
            ], 12);
            L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
                attribution: "&copy; OpenStreetMap contributors",
                maxZoom: 19
            }).addTo(mapInstance);
            const bounds = L.latLngBounds(hospitals.map((h)=>[
                    h.lat,
                    h.lng
                ]));
            if (bounds.isValid()) {
                mapInstance.fitBounds(bounds, {
                    padding: [
                        50,
                        50
                    ],
                    maxZoom: 12
                });
            }
            setTimeout(()=>{
                mapInstance?.invalidateSize();
            }, 250);
            hospitals.forEach((h)=>{
                const marker = L.circleMarker([
                    h.lat,
                    h.lng
                ], {
                    radius: 9,
                    fillColor: "#0a2240",
                    color: "#0d7a72",
                    weight: 3,
                    opacity: 1,
                    fillOpacity: 0.9
                }).addTo(mapInstance);
                marker.bindTooltip(`<strong style="color:#0a2240; font-weight:700; font-size:12px;">${h.name}</strong>`, {
                    permanent: true,
                    direction: "top",
                    offset: [
                        0,
                        -10
                    ]
                });
                marker.bindPopup(`<div style="font-family: sans-serif; min-width: 180px;">
            <strong style="color:#0a2240;">${h.name}</strong><br/>
            <span style="color:#0d7a72; font-size:12px;">${h.days}</span>
          </div>`);
            });
        }
        initMap();
        return ()=>{
            mounted = false;
            if (mapInstance) {
                mapInstance.remove();
            }
        };
    }, [
        hospitals
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: containerRef,
        className: "h-[380px] w-full rounded-xl border border-slate-200 bg-slate-100 sm:h-[440px]",
        "aria-label": "Interactive map of Dr. Ajay Kumar's affiliated hospitals"
    }, void 0, false, {
        fileName: "[project]/components/HospitalsMap.tsx",
        lineNumber: 88,
        columnNumber: 5
    }, this);
}
}),"[project]/components/ScrollReveal.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>ScrollReveal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
;
function ScrollReveal({ children, className = "", delay = 0 }) {
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [visible, setVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const el = ref.current;
        if (!el) return;
        if (("TURBOPACK compile-time value", "undefined") !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) //TURBOPACK unreachable
        ;
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
            setVisible(true);
            return;
        }
        const observer = new IntersectionObserver((entries)=>{
            if (entries[0]?.isIntersecting) {
                setVisible(true);
                observer.disconnect();
            }
        }, {
            threshold: 0.01,
            rootMargin: "0px 0px -20px 0px"
        });
        observer.observe(el);
        return ()=>observer.disconnect();
    }, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ref,
        style: {
            transitionProperty: "transform, opacity",
            transitionDuration: "650ms",
            transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
            transitionDelay: delay ? `${delay}ms` : undefined,
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(24px)"
        },
        className: className,
        children: children
    }, void 0, false, {
        fileName: "[project]/components/ScrollReveal.tsx",
        lineNumber: 52,
        columnNumber: 5
    }, this);
}
})];})()

//# sourceMappingURL=components_0-th5_6rfuxeb._.js.map