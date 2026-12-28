(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/components/HospitalsMap.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>HospitalsMap
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function HospitalsMap({ hospitals }) {
    _s();
    const containerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "HospitalsMap.useEffect": ()=>{
            let mapInstance = null;
            let mounted = true;
            async function initMap() {
                const L = (await __turbopack_context__.A("[project]/node_modules/leaflet/dist/leaflet-src.js [app-client] (ecmascript, async loader)")).default;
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
                const bounds = L.latLngBounds(hospitals.map({
                    "HospitalsMap.useEffect.initMap.bounds": (h)=>[
                            h.lat,
                            h.lng
                        ]
                }["HospitalsMap.useEffect.initMap.bounds"]));
                if (bounds.isValid()) {
                    mapInstance.fitBounds(bounds, {
                        padding: [
                            50,
                            50
                        ],
                        maxZoom: 12
                    });
                }
                setTimeout({
                    "HospitalsMap.useEffect.initMap": ()=>{
                        mapInstance?.invalidateSize();
                    }
                }["HospitalsMap.useEffect.initMap"], 250);
                hospitals.forEach({
                    "HospitalsMap.useEffect.initMap": (h)=>{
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
                    }
                }["HospitalsMap.useEffect.initMap"]);
            }
            initMap();
            return ({
                "HospitalsMap.useEffect": ()=>{
                    mounted = false;
                    if (mapInstance) {
                        mapInstance.remove();
                    }
                }
            })["HospitalsMap.useEffect"];
        }
    }["HospitalsMap.useEffect"], [
        hospitals
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: containerRef,
        className: "h-[380px] w-full rounded-xl border border-slate-200 bg-slate-100 sm:h-[440px]",
        "aria-label": "Interactive map of Dr. Ajay Kumar's affiliated hospitals"
    }, void 0, false, {
        fileName: "[project]/components/HospitalsMap.tsx",
        lineNumber: 88,
        columnNumber: 5
    }, this);
}
_s(HospitalsMap, "8puyVO4ts1RhCfXUmci3vLI3Njw=");
_c = HospitalsMap;
var _c;
__turbopack_context__.k.register(_c, "HospitalsMap");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/components/ScrollReveal.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>ScrollReveal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
function ScrollReveal({ children, className = "", delay = 0 }) {
    _s();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [visible, setVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ScrollReveal.useEffect": ()=>{
            const el = ref.current;
            if (!el) return;
            if (("TURBOPACK compile-time value", "object") !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                setVisible(true);
                return;
            }
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight) {
                setVisible(true);
                return;
            }
            const observer = new IntersectionObserver({
                "ScrollReveal.useEffect": (entries)=>{
                    if (entries[0]?.isIntersecting) {
                        setVisible(true);
                        observer.disconnect();
                    }
                }
            }["ScrollReveal.useEffect"], {
                threshold: 0.01,
                rootMargin: "0px 0px -20px 0px"
            });
            observer.observe(el);
            return ({
                "ScrollReveal.useEffect": ()=>observer.disconnect()
            })["ScrollReveal.useEffect"];
        }
    }["ScrollReveal.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
_s(ScrollReveal, "F7BtIAxVh3vOWU1Jr24RYsj9CHc=");
_c = ScrollReveal;
var _c;
__turbopack_context__.k.register(_c, "ScrollReveal");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);})()

//# sourceMappingURL=components_0vaeypmx01t5g._.js.map