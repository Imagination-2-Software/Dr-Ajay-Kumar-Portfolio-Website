(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/components/HospitalsMap.tsx [app-client] (ecmascript)",((__turbopack_context__) => {
"use strict";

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
                L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
                    attribution: "&copy; OpenStreetMap contributors"
                }).addTo(mapInstance);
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
        lineNumber: 78,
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
})]);

//# sourceMappingURL=components_HospitalsMap_tsx_01ttxmw51p-xu._.js.map