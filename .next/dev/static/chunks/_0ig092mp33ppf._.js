(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/components/apps/arcade.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ArcadeLauncher",
    ()=>ArcadeLauncher
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$open$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/desktop/open-context.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/arcade.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$best$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/best.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$scores$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/scores.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
function ArcadeLauncher() {
    _s();
    const bests = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$best$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["subscribeBest"], __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$best$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getBestSnapshot"], __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$best$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getBestServerSnapshot"]);
    const open = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$open$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useOpenCard"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "lede",
                children: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["arcade"].lede
            }, void 0, false, {
                fileName: "[project]/components/apps/arcade.tsx",
                lineNumber: 23,
                columnNumber: 7
            }, this),
            __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["arcade"].games.map((g)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    className: "item",
                    onClick: ()=>open(`game:${g.id}`),
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "yr",
                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$scores$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatScore"])(g.id, bests[g.id])
                        }, void 0, false, {
                            fileName: "[project]/components/apps/arcade.tsx",
                            lineNumber: 26,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "ttl",
                                    children: g.label
                                }, void 0, false, {
                                    fileName: "[project]/components/apps/arcade.tsx",
                                    lineNumber: 28,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "sub",
                                    children: g.sub
                                }, void 0, false, {
                                    fileName: "[project]/components/apps/arcade.tsx",
                                    lineNumber: 29,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/apps/arcade.tsx",
                            lineNumber: 27,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "tag",
                            children: g.tag
                        }, void 0, false, {
                            fileName: "[project]/components/apps/arcade.tsx",
                            lineNumber: 31,
                            columnNumber: 11
                        }, this)
                    ]
                }, g.id, true, {
                    fileName: "[project]/components/apps/arcade.tsx",
                    lineNumber: 25,
                    columnNumber: 9
                }, this))
        ]
    }, void 0, true, {
        fileName: "[project]/components/apps/arcade.tsx",
        lineNumber: 22,
        columnNumber: 5
    }, this);
}
_s(ArcadeLauncher, "vjlWOnDqogEUEeVJyq9h8VsKh0w=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$open$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useOpenCard"]
    ];
});
_c = ArcadeLauncher;
var _c;
__turbopack_context__.k.register(_c, "ArcadeLauncher");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/apps/carousel.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Carousel",
    ()=>Carousel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2d$dom$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react-dom/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$measuring$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/desktop/measuring-context.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
'use client';
;
;
;
const EASE = 'cubic-bezier(.16,1,.3,1)';
/**
 * Screen-space FLIP: the transform that would put `from` exactly where `to` is. Same shape as
 * the card's dock-icon morph, minus the canvas scale — the viewer lives outside the transformed
 * world, so a screen pixel is a screen pixel here.
 */ function morph(from, to) {
    const dx = to.left + to.width / 2 - (from.left + from.width / 2);
    const dy = to.top + to.height / 2 - (from.top + from.height / 2);
    return `translate(${dx}px,${dy}px) scale(${to.width / from.width},${to.height / from.height})`;
}
function Carousel({ slides, alt, ratio, className, zoomable = true }) {
    _s();
    const measuring = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$measuring$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMeasuring"])();
    const [index, setIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [full, setFull] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const frame = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const zoom = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const count = slides.length;
    const captioned = slides.some((s)=>s.caption);
    const go = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Carousel.useCallback[go]": (next)=>setIndex((next % count + count) % count)
    }["Carousel.useCallback[go]"], [
        count
    ]);
    /* --- arrow keys, but only while the carousel actually has focus --- */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Carousel.useEffect": ()=>{
            const el = frame.current;
            if (!el || count < 2) return;
            const onKey = {
                "Carousel.useEffect.onKey": (e)=>{
                    if (e.key === 'ArrowRight') {
                        e.preventDefault();
                        go(index + 1);
                    } else if (e.key === 'ArrowLeft') {
                        e.preventDefault();
                        go(index - 1);
                    }
                }
            }["Carousel.useEffect.onKey"];
            el.addEventListener('keydown', onKey);
            return ({
                "Carousel.useEffect": ()=>el.removeEventListener('keydown', onKey)
            })["Carousel.useEffect"];
        }
    }["Carousel.useEffect"], [
        go,
        index,
        count
    ]);
    /* --- swipe --- */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Carousel.useEffect": ()=>{
            const el = frame.current;
            if (!el || count < 2) return;
            let startX = 0;
            let dragging = false;
            const down = {
                "Carousel.useEffect.down": (e)=>{
                    if (e.button !== 0) return;
                    dragging = true;
                    startX = e.clientX;
                    // the card body doesn't pan the canvas, but stop it reaching the card's own handlers
                    e.stopPropagation();
                }
            }["Carousel.useEffect.down"];
            const up = {
                "Carousel.useEffect.up": (e)=>{
                    if (!dragging) return;
                    dragging = false;
                    const dx = e.clientX - startX;
                    if (Math.abs(dx) > 40) {
                        e.stopPropagation();
                        go(index + (dx < 0 ? 1 : -1));
                    }
                }
            }["Carousel.useEffect.up"];
            el.addEventListener('pointerdown', down);
            el.addEventListener('pointerup', up);
            el.addEventListener('pointercancel', {
                "Carousel.useEffect": ()=>dragging = false
            }["Carousel.useEffect"]);
            return ({
                "Carousel.useEffect": ()=>{
                    el.removeEventListener('pointerdown', down);
                    el.removeEventListener('pointerup', up);
                }
            })["Carousel.useEffect"];
        }
    }["Carousel.useEffect"], [
        go,
        index,
        count
    ]);
    const single = count === 1;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: className ? `carousel ${className}` : 'carousel',
        role: "group",
        "aria-roledescription": "carousel",
        "aria-label": alt,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: frame,
                className: "carousel__frame",
                style: {
                    ['--ratio']: `${ratio}`
                },
                tabIndex: count > 1 ? 0 : -1,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "carousel__track",
                        style: {
                            transform: `translateX(-${index * 100}%)`
                        },
                        children: slides.map((s, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "carousel__slide",
                                "aria-hidden": i !== index || undefined,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                    src: s.src,
                                    alt: `${alt} ${i + 1} of ${count}`,
                                    width: s.width,
                                    height: s.height,
                                    /*
                  * The first slide loads eagerly so opening a project does not flash an empty
                  * frame — but NOT inside the measurement rig, which renders every card that
                  * exists, off-screen, at boot. That was pulling every project's first
                  * screenshot down on the canvas home page for cards nobody had opened: 359KB
                  * of the 1.26MB first load. The frame is sized from build-time dimensions, so
                  * the rig still measures exactly the same height without the bytes.
                  */ loading: i === 0 && !measuring ? undefined : 'lazy',
                                    /* decode off the main thread, so a big screenshot cannot stall a pan frame */ decoding: "async",
                                    draggable: false
                                }, void 0, false, {
                                    fileName: "[project]/components/apps/carousel.tsx",
                                    lineNumber: 145,
                                    columnNumber: 15
                                }, this)
                            }, s.src, false, {
                                fileName: "[project]/components/apps/carousel.tsx",
                                lineNumber: 143,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/components/apps/carousel.tsx",
                        lineNumber: 138,
                        columnNumber: 9
                    }, this),
                    zoomable ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        ref: zoom,
                        type: "button",
                        className: "carousel__zoom",
                        "aria-label": `View ${alt} full size`,
                        onClick: ()=>setFull(true),
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Expand, {}, void 0, false, {
                            fileName: "[project]/components/apps/carousel.tsx",
                            lineNumber: 175,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/apps/carousel.tsx",
                        lineNumber: 168,
                        columnNumber: 11
                    }, this) : null,
                    !single ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "carousel__arrow carousel__arrow--prev",
                                "aria-label": "Previous image",
                                onClick: ()=>go(index - 1),
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Chevron, {}, void 0, false, {
                                    fileName: "[project]/components/apps/carousel.tsx",
                                    lineNumber: 187,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/apps/carousel.tsx",
                                lineNumber: 181,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "carousel__arrow carousel__arrow--next",
                                "aria-label": "Next image",
                                onClick: ()=>go(index + 1),
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Chevron, {}, void 0, false, {
                                    fileName: "[project]/components/apps/carousel.tsx",
                                    lineNumber: 195,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/apps/carousel.tsx",
                                lineNumber: 189,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "carousel__count",
                                "aria-live": "polite",
                                children: [
                                    index + 1,
                                    " / ",
                                    count
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/apps/carousel.tsx",
                                lineNumber: 197,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/apps/carousel.tsx",
                        lineNumber: 180,
                        columnNumber: 11
                    }, this) : null
                ]
            }, void 0, true, {
                fileName: "[project]/components/apps/carousel.tsx",
                lineNumber: 132,
                columnNumber: 7
            }, this),
            !single ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "carousel__dots",
                children: slides.map((s, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: i === index ? 'is-on' : undefined,
                        "aria-label": `Image ${i + 1}`,
                        "aria-current": i === index || undefined,
                        onClick: ()=>go(i)
                    }, s.src, false, {
                        fileName: "[project]/components/apps/carousel.tsx",
                        lineNumber: 207,
                        columnNumber: 13
                    }, this))
            }, void 0, false, {
                fileName: "[project]/components/apps/carousel.tsx",
                lineNumber: 205,
                columnNumber: 9
            }, this) : null,
            captioned ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "carousel__cap",
                children: slides[index]?.caption ?? '\u00a0'
            }, void 0, false, {
                fileName: "[project]/components/apps/carousel.tsx",
                lineNumber: 228,
                columnNumber: 9
            }, this) : null,
            full && zoomable ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Lightbox, {
                slides: slides,
                alt: alt,
                index: index,
                count: count,
                go: go,
                origin: frame,
                onClose: ()=>{
                    setFull(false);
                    // after the portal is gone, not during its teardown — React resets focus to the
                    // body on its way out, which beat a restore issued from the viewer's own cleanup
                    requestAnimationFrame(()=>zoom.current?.focus());
                }
            }, void 0, false, {
                fileName: "[project]/components/apps/carousel.tsx",
                lineNumber: 232,
                columnNumber: 9
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/components/apps/carousel.tsx",
        lineNumber: 126,
        columnNumber: 5
    }, this);
}
_s(Carousel, "7/zgHGe+HKrCYuhs29a+5zr1YtA=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$measuring$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMeasuring"]
    ];
});
_c = Carousel;
/**
 * Full-size viewer. Portalled to `document.body` on purpose: `position: fixed` inside the
 * transformed world resolves against the world rather than the screen, and the scrim's blur
 * would repaint on every pan frame. Out here it is a sibling of the dock, which is where the
 * only other glass in this build lives.
 */ function Lightbox({ slides, alt, index, count, go, origin, onClose }) {
    _s1();
    const closeBtn = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const win = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const scrim = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [closing, setClosing] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const dismissed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    /* Every dismissal — the ×, the scrim, Escape — goes through here, so the exit animation can
     never be skipped by one route or run twice by two. */ const requestClose = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Lightbox.useCallback[requestClose]": ()=>{
            if (dismissed.current) return;
            dismissed.current = true;
            setClosing(true);
        }
    }["Lightbox.useCallback[requestClose]"], []);
    /* --- grow out of the thumbnail --- */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Lightbox.useEffect": ()=>{
            const node = win.current;
            if (!node || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
            scrim.current?.animate([
                {
                    opacity: 0
                },
                {
                    opacity: 1
                }
            ], {
                duration: 180,
                easing: EASE
            });
            const from = node.getBoundingClientRect();
            const to = origin.current?.getBoundingClientRect();
            node.animate(to && to.width > 0 && from.width > 0 ? [
                {
                    transform: morph(from, to),
                    opacity: 0
                },
                {
                    transform: 'none',
                    opacity: 1
                }
            ] : [
                {
                    transform: 'scale(.96)',
                    opacity: 0
                },
                {
                    transform: 'none',
                    opacity: 1
                }
            ], {
                duration: 300,
                easing: EASE
            });
        }
    }["Lightbox.useEffect"], [
        origin
    ]);
    /*
   * Exit. The viewer can't just be dropped from state — that is what made closing feel abrupt.
   * It shrinks back into the thumbnail and only then tells the carousel to unmount it.
   *
   * `fill: 'forwards'` matters: without it the element snaps back to its own styles the instant
   * the animation ends, flashing at full opacity for a frame before React removes it.
   */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Lightbox.useEffect": ()=>{
            if (!closing) return;
            const node = win.current;
            if (!node || matchMedia('(prefers-reduced-motion: reduce)').matches) {
                onClose();
                return;
            }
            const from = node.getBoundingClientRect();
            const to = origin.current?.getBoundingClientRect();
            const opts = {
                duration: 260,
                easing: EASE,
                fill: 'forwards'
            };
            scrim.current?.animate([
                {
                    opacity: 1
                },
                {
                    opacity: 0
                }
            ], opts);
            const anim = node.animate(to && to.width > 0 && from.width > 0 ? [
                {
                    transform: 'none',
                    opacity: 1
                },
                {
                    transform: morph(from, to),
                    opacity: 0
                }
            ] : [
                {
                    transform: 'none',
                    opacity: 1
                },
                {
                    transform: 'scale(.96)',
                    opacity: 0
                }
            ], opts);
            anim.onfinish = onClose;
            anim.oncancel = onClose;
        }
    }["Lightbox.useEffect"], [
        closing,
        onClose,
        origin
    ]);
    /*
   * Escape closes, arrows page.
   *
   * Bound on `window` in the CAPTURE phase, which is the whole point: the desktop keeps a
   * bubble-phase `window` listener that closes the topmost card on Escape and pans/zooms the
   * canvas on `f`, `0` and `±`. Sharing a target means `stopPropagation` from a bubble listener
   * would be too late — Escape dismissed the viewer AND closed the card underneath it, which
   * took the button the viewer was supposed to hand focus back to. Capturing first and stopping
   * there is the only end that can win.
   */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Lightbox.useEffect": ()=>{
            const CANVAS_KEYS = [
                '=',
                '+',
                '-',
                '_',
                '0',
                'f'
            ];
            const onKey = {
                "Lightbox.useEffect.onKey": (e)=>{
                    if (e.key === 'Escape') {
                        e.preventDefault();
                        e.stopPropagation();
                        requestClose();
                    } else if (count > 1 && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
                        e.preventDefault();
                        e.stopPropagation();
                        go(index + (e.key === 'ArrowRight' ? 1 : -1));
                    } else if (!e.metaKey && !e.ctrlKey && CANVAS_KEYS.includes(e.key)) {
                        // the world must not pan or zoom behind a viewer that covers it
                        e.stopPropagation();
                    }
                }
            }["Lightbox.useEffect.onKey"];
            window.addEventListener('keydown', onKey, true);
            return ({
                "Lightbox.useEffect": ()=>window.removeEventListener('keydown', onKey, true)
            })["Lightbox.useEffect"];
        }
    }["Lightbox.useEffect"], [
        go,
        index,
        count,
        requestClose
    ]);
    /* Focus moves in on open so the viewer can be driven from the keyboard. Sending it back out
     is the carousel's job — see `onClose`. */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Lightbox.useEffect": ()=>{
            closeBtn.current?.focus();
        }
    }["Lightbox.useEffect"], []);
    /*
   * Which way the last change went, and what is on its way out.
   *
   * Swapping `src` on one element is instant, and at this size instant reads as a glitch rather
   * than a change — the picture is most of the screen, so it has to be seen to move. The
   * outgoing frame is kept mounted for the length of the cross-fade and only then dropped.
   *
   * Adjusted during render rather than from an effect: it is state derived from `index`
   * changing, and an effect would paint one frame of the new picture before the fade started.
   */ const [seen, setSeen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(index);
    const [leaving, setLeaving] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    if (index !== seen) {
        // paging past either end wraps, so the shorter way round is the direction it actually moved
        const raw = index - seen;
        const dir = Math.abs(raw) > count / 2 ? -Math.sign(raw) : Math.sign(raw);
        setLeaving({
            i: seen,
            dir
        });
        setSeen(index);
    }
    const single = count === 1;
    const captioned = slides.some((sl)=>sl.caption);
    const s = slides[index];
    const out = leaving ? slides[leaving.i] : null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2d$dom$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createPortal"])(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "lb",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": `${alt}, full size`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                ref: scrim,
                className: "lb__scrim",
                "aria-label": "Close full size view",
                onClick: requestClose
            }, void 0, false, {
                fileName: "[project]/components/apps/carousel.tsx",
                lineNumber: 407,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "lb__win",
                ref: win,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "lb__head",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "lb__title",
                                children: alt
                            }, void 0, false, {
                                fileName: "[project]/components/apps/carousel.tsx",
                                lineNumber: 415,
                                columnNumber: 11
                            }, this),
                            !single ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "lb__count",
                                "aria-live": "polite",
                                children: [
                                    index + 1,
                                    " / ",
                                    count
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/apps/carousel.tsx",
                                lineNumber: 417,
                                columnNumber: 13
                            }, this) : null,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                ref: closeBtn,
                                type: "button",
                                className: "lb__x",
                                "aria-label": "Close",
                                onClick: requestClose
                            }, void 0, false, {
                                fileName: "[project]/components/apps/carousel.tsx",
                                lineNumber: 421,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/apps/carousel.tsx",
                        lineNumber: 414,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "lb__stage",
                        children: [
                            out ? // eslint-disable-next-line @next/next/no-img-element -- dimensions known
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                className: "lb__img lb__img--out",
                                src: out.src,
                                alt: "",
                                "aria-hidden": true,
                                width: out.width,
                                height: out.height,
                                style: {
                                    ['--dx']: `${(leaving?.dir ?? 1) * 34}px`
                                },
                                onAnimationEnd: ()=>setLeaving(null)
                            }, `out-${leaving?.i}`, false, {
                                fileName: "[project]/components/apps/carousel.tsx",
                                lineNumber: 440,
                                columnNumber: 13
                            }, this) : null,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                className: "lb__img",
                                src: s.src,
                                alt: `${alt} ${index + 1} of ${count}`,
                                width: s.width,
                                height: s.height,
                                style: {
                                    ['--dx']: `${(leaving?.dir ?? 1) * 34}px`
                                }
                            }, `in-${index}`, false, {
                                fileName: "[project]/components/apps/carousel.tsx",
                                lineNumber: 453,
                                columnNumber: 11
                            }, this),
                            !single ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "lb__arrow lb__arrow--prev",
                                        "aria-label": "Previous image",
                                        onClick: ()=>go(index - 1),
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Chevron, {}, void 0, false, {
                                            fileName: "[project]/components/apps/carousel.tsx",
                                            lineNumber: 470,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/apps/carousel.tsx",
                                        lineNumber: 464,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "lb__arrow lb__arrow--next",
                                        "aria-label": "Next image",
                                        onClick: ()=>go(index + 1),
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Chevron, {}, void 0, false, {
                                            fileName: "[project]/components/apps/carousel.tsx",
                                            lineNumber: 478,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/apps/carousel.tsx",
                                        lineNumber: 472,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/apps/carousel.tsx",
                                lineNumber: 463,
                                columnNumber: 13
                            }, this) : null
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/apps/carousel.tsx",
                        lineNumber: 430,
                        columnNumber: 9
                    }, this),
                    captioned || !single ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "lb__foot",
                        children: [
                            captioned ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "lb__cap",
                                children: s.caption ?? '\u00a0'
                            }, void 0, false, {
                                fileName: "[project]/components/apps/carousel.tsx",
                                lineNumber: 497,
                                columnNumber: 26
                            }, this) : null,
                            !single ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "lb__dots",
                                children: slides.map((sl, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: i === index ? 'is-on' : undefined,
                                        "aria-label": `Image ${i + 1}`,
                                        "aria-current": i === index || undefined,
                                        onClick: ()=>go(i)
                                    }, sl.src, false, {
                                        fileName: "[project]/components/apps/carousel.tsx",
                                        lineNumber: 501,
                                        columnNumber: 19
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/components/apps/carousel.tsx",
                                lineNumber: 499,
                                columnNumber: 15
                            }, this) : null
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/apps/carousel.tsx",
                        lineNumber: 496,
                        columnNumber: 11
                    }, this) : null
                ]
            }, void 0, true, {
                fileName: "[project]/components/apps/carousel.tsx",
                lineNumber: 413,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/apps/carousel.tsx",
        lineNumber: 406,
        columnNumber: 5
    }, this), document.body);
}
_s1(Lightbox, "pTzmnz8H7ce1B0VuXkpCS6AvRzM=");
_c1 = Lightbox;
function Chevron() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        width: "16",
        height: "16",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 2.5,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": true,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "m15 6-6 6 6 6"
        }, void 0, false, {
            fileName: "[project]/components/apps/carousel.tsx",
            lineNumber: 533,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/apps/carousel.tsx",
        lineNumber: 522,
        columnNumber: 5
    }, this);
}
_c2 = Chevron;
function Expand() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        width: "14",
        height: "14",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 2.5,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": true,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M9 3H3v6M15 3h6v6M9 21H3v-6M15 21h6v-6"
        }, void 0, false, {
            fileName: "[project]/components/apps/carousel.tsx",
            lineNumber: 551,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/apps/carousel.tsx",
        lineNumber: 540,
        columnNumber: 5
    }, this);
}
_c3 = Expand;
var _c, _c1, _c2, _c3;
__turbopack_context__.k.register(_c, "Carousel");
__turbopack_context__.k.register(_c1, "Lightbox");
__turbopack_context__.k.register(_c2, "Chevron");
__turbopack_context__.k.register(_c3, "Expand");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/apps/found.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FoundIt",
    ()=>FoundIt
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$measuring$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/desktop/measuring-context.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$eggs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/eggs.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$eggs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/eggs.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
const CLAIMED = 'canvas.found';
function FoundIt() {
    _s();
    const measuring = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$measuring$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMeasuring"])();
    const [count, setCount] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [justClaimed, setJustClaimed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    /*
   * Read through useSyncExternalStore rather than copied into state in an effect, which would
   * cascade a render on every mount. Nothing else ever writes this key, so the subscribe is a
   * no-op; the snapshot is a boolean, so it stays referentially stable.
   */ const alreadyClaimed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"])({
        "FoundIt.useSyncExternalStore[alreadyClaimed]": ()=>({
                "FoundIt.useSyncExternalStore[alreadyClaimed]": ()=>{}
            })["FoundIt.useSyncExternalStore[alreadyClaimed]"]
    }["FoundIt.useSyncExternalStore[alreadyClaimed]"], {
        "FoundIt.useSyncExternalStore[alreadyClaimed]": ()=>{
            try {
                return localStorage.getItem(CLAIMED) === '1';
            } catch  {
                return false;
            }
        }
    }["FoundIt.useSyncExternalStore[alreadyClaimed]"], {
        "FoundIt.useSyncExternalStore[alreadyClaimed]": ()=>false
    }["FoundIt.useSyncExternalStore[alreadyClaimed]"]);
    const claimed = alreadyClaimed || justClaimed;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "FoundIt.useEffect": ()=>{
            if (measuring) return;
            let live = true;
            fetch('/api/found').then({
                "FoundIt.useEffect": (r)=>r.json()
            }["FoundIt.useEffect"]).then({
                "FoundIt.useEffect": (d)=>live && setCount(d.found ?? 0)
            }["FoundIt.useEffect"]).catch({
                "FoundIt.useEffect": ()=>live && setCount(0)
            }["FoundIt.useEffect"]);
            return ({
                "FoundIt.useEffect": ()=>{
                    live = false;
                }
            })["FoundIt.useEffect"];
        }
    }["FoundIt.useEffect"], [
        measuring
    ]);
    /*
   * The egg is awarded on the click, NOT on mount.
   *
   * This card is pinned, so it is placed on the canvas at every boot whether or not anyone has
   * been near it — mounting is not evidence of anything. Pressing the button is the only signal
   * that a human actually panned out here and read it.
   */ const claim = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "FoundIt.useCallback[claim]": async ()=>{
            if (claimed) return;
            setJustClaimed(true);
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$eggs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findEgg"])('deepspace');
            try {
                localStorage.setItem(CLAIMED, '1');
            } catch  {
            /* private mode */ }
            try {
                const res = await fetch('/api/found', {
                    method: 'POST'
                });
                const d = await res.json();
                if (typeof d.found === 'number') setCount(d.found);
            } catch  {
                setCount({
                    "FoundIt.useCallback[claim]": (c)=>(c ?? 0) + 1
                }["FoundIt.useCallback[claim]"]);
            }
        }
    }["FoundIt.useCallback[claim]"], [
        claimed
    ]);
    const n = count ?? 0;
    // once claimed the total includes you, so the interesting number is everyone else
    const others = Math.max(0, claimed ? n - 1 : n);
    const label = claimed ? others === 0 ? __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$eggs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["deepSpace"].claimedFirst : others === 1 ? __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$eggs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["deepSpace"].claimedOne : __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$eggs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["deepSpace"].claimedMany.replace('{n}', String(others)) : __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$eggs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["deepSpace"].claim;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "found",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "lede",
                children: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$eggs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["deepSpace"].lede
            }, void 0, false, {
                fileName: "[project]/components/apps/found.tsx",
                lineNumber: 95,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$eggs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["deepSpace"].body
            }, void 0, false, {
                fileName: "[project]/components/apps/found.tsx",
                lineNumber: 96,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                className: "btn",
                onClick: claim,
                disabled: claimed,
                children: [
                    label,
                    claimed ? null : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "found__n",
                        children: [
                            " (",
                            __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$eggs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["deepSpace"].soFar.replace('{n}', String(n)),
                            ")"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/apps/found.tsx",
                        lineNumber: 100,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/apps/found.tsx",
                lineNumber: 97,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/apps/found.tsx",
        lineNumber: 94,
        columnNumber: 5
    }, this);
}
_s(FoundIt, "ZcrBLc3wDqrVDWO5x4Kq6995q+M=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$measuring$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMeasuring"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"]
    ];
});
_c = FoundIt;
var _c;
__turbopack_context__.k.register(_c, "FoundIt");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/apps/games/board.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PostControls",
    ()=>PostControls,
    "ScoreStats",
    ()=>ScoreStats,
    "fromTextField",
    ()=>fromTextField,
    "useBoard",
    ()=>useBoard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$measuring$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/desktop/measuring-context.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/arcade.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/audio.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$best$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/best.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$scores$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/scores.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
function fromTextField(e) {
    const t = e.target;
    return !!t && typeof t.closest === 'function' && !!t.closest('input, textarea, [contenteditable]');
}
function useBoard(game, value) {
    _s();
    const measuring = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$measuring$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMeasuring"])();
    const bests = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$best$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["subscribeBest"], __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$best$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getBestSnapshot"], __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$best$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getBestServerSnapshot"]);
    const [rows, setRows] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [status, setStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('idle');
    const best = bests[game] ?? 0;
    /*
   * The name field, seeded from the last name this browser posted under.
   *
   * `draft` starts null rather than being seeded from storage, and the field falls back to the
   * store until the visitor actually types. Seeding it would mean either reading localStorage
   * during render (a hydration mismatch) or writing state from an effect (a cascading render on
   * every mount) — the two things `lib/best.ts` exists to avoid.
   */ const stored = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$scores$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["subscribePlayer"], __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$scores$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getPlayerSnapshot"], __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$scores$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getPlayerServerSnapshot"]);
    const [draft, setDraft] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const name = draft ?? stored;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useBoard.useEffect": ()=>{
            if (measuring) return;
            let live = true;
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$scores$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fetchBoard"])(game).then({
                "useBoard.useEffect": (next)=>live && setRows(next)
            }["useBoard.useEffect"]).catch({
                "useBoard.useEffect": ()=>{
                /* the game is entirely playable without a board */ }
            }["useBoard.useEffect"]);
            return ({
                "useBoard.useEffect": ()=>{
                    live = false;
                }
            })["useBoard.useEffect"];
        }
    }["useBoard.useEffect"], [
        measuring,
        game
    ]);
    /*
   * A fresh run re-arms the post button, so a second good score can also go up.
   *
   * Adjusted during render rather than from an effect: this is state derived from a prop
   * changing, which React documents as a render-time adjustment, and routing it through an
   * effect would both trip the lint rule and paint one frame with a stale button.
   */ const [seen, setSeen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(value);
    if (value !== seen) {
        setSeen(value);
        if (value === 0 && status !== 'idle') setStatus('idle');
    }
    const post = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useBoard.useCallback[post]": async ()=>{
            if (status === 'posting' || status === 'posted' || value <= 0) return;
            setStatus('posting');
            const who = name.trim();
            if (who) (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$scores$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setPlayerName"])(who);
            const next = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$scores$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["postScore"])(game, who, value).catch({
                "useBoard.useCallback[post]": ()=>null
            }["useBoard.useCallback[post]"]);
            if (!next) {
                setStatus('failed');
                return;
            }
            setRows(next);
            setStatus('posted');
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["play"])('tick');
        }
    }["useBoard.useCallback[post]"], [
        game,
        name,
        value,
        status
    ]);
    const world = rows[0] ?? null;
    return {
        /** This visitor's stored best, 0 before they have ever finished a run. */ best,
        /** The whole top-N, for the one game that shows a list rather than a single number. */ rows,
        /** The single best score anyone has posted, or null while it loads or if nobody has. */ world,
        /** True when the world record on the board was posted under this browser's name. */ isMine: !!world && !!name.trim() && world.name === name.trim(),
        /** True when the run just finished would improve this visitor's own stored best. */ isPersonalBest: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$scores$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["beats"])(game, value, best),
        /** True when the run just finished would take the world record. */ isWorldBest: !!value && (!world || (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$scores$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["beats"])(game, value, world.value)),
        name,
        setName: setDraft,
        status,
        post
    };
}
_s(useBoard, "DSANF17w+1xiaN17QGQemfGQDvw=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$measuring$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMeasuring"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"]
    ];
});
function ScoreStats({ game, value, board, runLabel }) {
    const { best, world, isMine } = board;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "stats",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "stat",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$scores$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatScore"])(game, value)
                    }, void 0, false, {
                        fileName: "[project]/components/apps/games/board.tsx",
                        lineNumber: 156,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: runLabel ?? __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["scoreboard"].score
                    }, void 0, false, {
                        fileName: "[project]/components/apps/games/board.tsx",
                        lineNumber: 157,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/apps/games/board.tsx",
                lineNumber: 155,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "stat",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$scores$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatScore"])(game, best)
                    }, void 0, false, {
                        fileName: "[project]/components/apps/games/board.tsx",
                        lineNumber: 160,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["scoreboard"].yours
                    }, void 0, false, {
                        fileName: "[project]/components/apps/games/board.tsx",
                        lineNumber: 161,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/apps/games/board.tsx",
                lineNumber: 159,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "stat stat--world",
                "data-mine": isMine || undefined,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$scores$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatScore"])(game, world?.value),
                            world ? isMine ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "crown",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["scoreboard"].mine
                            }, void 0, false, {
                                fileName: "[project]/components/apps/games/board.tsx",
                                lineNumber: 168,
                                columnNumber: 15
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                className: "who",
                                children: [
                                    "— ",
                                    world.name
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/apps/games/board.tsx",
                                lineNumber: 170,
                                columnNumber: 15
                            }, this) : null
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/apps/games/board.tsx",
                        lineNumber: 164,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["scoreboard"].world
                    }, void 0, false, {
                        fileName: "[project]/components/apps/games/board.tsx",
                        lineNumber: 174,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/apps/games/board.tsx",
                lineNumber: 163,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/apps/games/board.tsx",
        lineNumber: 154,
        columnNumber: 5
    }, this);
}
_c = ScoreStats;
function PostControls({ board }) {
    const { name, setName, status, post } = board;
    const label = status === 'posting' ? __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["scoreboard"].posting : status === 'posted' ? __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["scoreboard"].posted : status === 'failed' ? __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["scoreboard"].failed : __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["scoreboard"].submit;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                className: "game__name",
                name: "player",
                value: name,
                onChange: (e)=>setName(e.target.value.slice(0, 24)),
                placeholder: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["scoreboard"].namePlaceholder,
                "aria-label": __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["scoreboard"].namePlaceholder
            }, void 0, false, {
                fileName: "[project]/components/apps/games/board.tsx",
                lineNumber: 198,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                className: "btn btn--go",
                onClick: post,
                disabled: status === 'posting' || status === 'posted',
                children: label
            }, void 0, false, {
                fileName: "[project]/components/apps/games/board.tsx",
                lineNumber: 206,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/apps/games/board.tsx",
        lineNumber: 197,
        columnNumber: 5
    }, this);
}
_c1 = PostControls;
var _c, _c1;
__turbopack_context__.k.register(_c, "ScoreStats");
__turbopack_context__.k.register(_c1, "PostControls");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/apps/games/g2048.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BOARD",
    ()=>BOARD,
    "Game2048",
    ()=>Game2048
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$apps$2f$games$2f$board$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/apps/games/board.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/arcade.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$best$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/best.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/audio.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$use$2d$swipe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/use-swipe.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
const S = __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["g2048"].size;
/** Board geometry, mirrored by the CSS. 6 + 4×68 + 3×6 + 6 = 302px. */ const CELL = 68;
const GAP = 6;
const PAD = 6;
const BOARD = PAD * 2 + S * CELL + (S - 1) * GAP;
const at = (i)=>PAD + i * (CELL + GAP);
let seq = 0;
const nextId = ()=>++seq;
/** Cells with no tile on them, as [r, c]. */ function freeCells(tiles) {
    const taken = new Set(tiles.filter((t)=>!t.gone).map((t)=>t.r * S + t.c));
    const out = [];
    for(let r = 0; r < S; r++){
        for(let c = 0; c < S; c++)if (!taken.has(r * S + c)) out.push([
            r,
            c
        ]);
    }
    return out;
}
function spawn(tiles) {
    const free = freeCells(tiles);
    if (!free.length) return tiles;
    const [r, c] = free[Math.floor(Math.random() * free.length)];
    return [
        ...tiles,
        {
            id: nextId(),
            r,
            c,
            v: Math.random() < 0.9 ? 2 : 4,
            born: true
        }
    ];
}
/**
 * A fixed opening deal.
 *
 * Randomising it would need either an impure render — where the server and the client disagree
 * and hydration breaks — or a setState in an effect, which cascades an extra render every time
 * the card mounts. The board diverges on the first move anyway, since every move spawns.
 */ function opening() {
    return [
        {
            id: nextId(),
            r: 1,
            c: 1,
            v: 2
        },
        {
            id: nextId(),
            r: 2,
            c: 2,
            v: 2
        }
    ];
}
/** Row/column indices for line `n`, ordered so index 0 is the direction of travel. */ function line(dir, n) {
    const out = [];
    for(let i = 0; i < S; i++){
        if (dir === 'left') out.push([
            n,
            i
        ]);
        else if (dir === 'right') out.push([
            n,
            S - 1 - i
        ]);
        else if (dir === 'up') out.push([
            i,
            n
        ]);
        else out.push([
            S - 1 - i,
            n
        ]);
    }
    return out;
}
/**
 * Slides and merges, returning every tile — survivors AND the absorbed ones.
 *
 * The absorbed tile keeps its identity and is given the winner's destination, so it slides into
 * place and is only removed once the animation has played. Dropping it immediately is what makes
 * naive implementations look like tiles blink out mid-slide.
 */ function move(tiles, dir) {
    const grid = new Map();
    for (const t of tiles)if (!t.gone) grid.set(t.r * S + t.c, t);
    const next = [];
    let gained = 0;
    let moved = false;
    for(let n = 0; n < S; n++){
        const cells = line(dir, n);
        let target = 0;
        let last = null;
        let lastMergedAt = -1;
        for (const [r, c] of cells){
            const tile = grid.get(r * S + c);
            if (!tile) continue;
            // same value as the tile just placed, and that one hasn't already merged this move
            if (last && last.v === tile.v && lastMergedAt !== target - 1) {
                const [mr, mc] = cells[target - 1];
                next.push({
                    ...tile,
                    r: mr,
                    c: mc,
                    gone: true
                });
                last.v *= 2;
                last.merged = true;
                gained += last.v;
                lastMergedAt = target - 1;
                moved = true;
                last = null;
                continue;
            }
            const [tr, tc] = cells[target];
            if (tr !== tile.r || tc !== tile.c) moved = true;
            const placed = {
                ...tile,
                r: tr,
                c: tc,
                born: false,
                merged: false
            };
            next.push(placed);
            last = placed;
            target += 1;
        }
    }
    return {
        next,
        gained,
        moved
    };
}
const canMove = (tiles)=>freeCells(tiles).length > 0 || [
        'up',
        'down',
        'left',
        'right'
    ].some((d)=>move(tiles, d).moved);
const KEYS = {
    ArrowUp: 'up',
    ArrowDown: 'down',
    ArrowLeft: 'left',
    ArrowRight: 'right',
    w: 'up',
    s: 'down',
    a: 'left',
    d: 'right'
};
/** Must outlast the CSS transition on .g2048__t, or absorbed tiles vanish mid-slide. */ const SETTLE_MS = 150;
function Game2048() {
    _s();
    const [tiles, setTiles] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(opening);
    const [score, setScore] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [over, setOver] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const wrap = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const settle = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    /* Personal best and the global board. Only a finished run is offered up — see `board.tsx`. */ const board = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$apps$2f$games$2f$board$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useBoard"])('2048', over ? score : 0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Game2048.useEffect": ()=>({
                "Game2048.useEffect": ()=>{
                    if (settle.current) window.clearTimeout(settle.current);
                }
            })["Game2048.useEffect"]
    }["Game2048.useEffect"], []);
    const reset = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Game2048.useCallback[reset]": ()=>{
            if (settle.current) window.clearTimeout(settle.current);
            setTiles(spawn(spawn([])));
            setScore(0);
            setOver(false);
            wrap.current?.focus();
        }
    }["Game2048.useCallback[reset]"], []);
    /*
   * One move, whatever asked for it. A key and a swipe differ only in how the direction is
   * named, so the board logic lives here and both entry points hand it a `Dir`.
   */ const applyMove = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Game2048.useCallback[applyMove]": (dir)=>{
            if (over) return;
            const res = move(tiles, dir);
            if (!res.moved) return;
            // absorbed tiles are kept for one beat so they can finish sliding
            setTiles(res.next);
            if (res.gained) {
                const total = score + res.gained;
                setScore(total);
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$best$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["recordBest"])('2048', total);
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["play"])('tick');
            }
            if (settle.current) window.clearTimeout(settle.current);
            settle.current = window.setTimeout({
                "Game2048.useCallback[applyMove]": ()=>{
                    const survivors = res.next.filter({
                        "Game2048.useCallback[applyMove].survivors": (t)=>!t.gone
                    }["Game2048.useCallback[applyMove].survivors"]).map({
                        "Game2048.useCallback[applyMove].survivors": (t)=>({
                                ...t,
                                merged: false
                            })
                    }["Game2048.useCallback[applyMove].survivors"]);
                    const grown = spawn(survivors);
                    setTiles(grown);
                    if (!canMove(grown)) {
                        setOver(true);
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["play"])('fail');
                    }
                }
            }["Game2048.useCallback[applyMove]"], SETTLE_MS);
        }
    }["Game2048.useCallback[applyMove]"], [
        tiles,
        over,
        score
    ]);
    const onKey = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Game2048.useCallback[onKey]": (e)=>{
            // the name field lives inside this wrapper; w/a/s/d belong to it while it has focus
            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$apps$2f$games$2f$board$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fromTextField"])(e)) return;
            const dir = KEYS[e.key.length === 1 ? e.key.toLowerCase() : e.key];
            if (!dir) return;
            e.preventDefault();
            applyMove(dir);
        }
    }["Game2048.useCallback[onKey]"], [
        applyMove
    ]);
    /* SwipeDir and Dir name the same four directions, so this needs no translation table */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$use$2d$swipe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSwipe"])(wrap, applyMove);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "game",
        "data-keys": true,
        tabIndex: -1,
        ref: wrap,
        onKeyDown: onKey,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "game__board g2048",
                style: {
                    width: BOARD,
                    height: BOARD
                },
                children: [
                    Array.from({
                        length: S * S
                    }, (_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "g2048__cell",
                            style: {
                                transform: `translate(${at(i % S)}px, ${at(Math.floor(i / S))}px)`
                            }
                        }, `cell-${i}`, false, {
                            fileName: "[project]/components/apps/games/g2048.tsx",
                            lineNumber: 239,
                            columnNumber: 11
                        }, this)),
                    tiles.map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "g2048__t",
                            "data-v": t.v,
                            "data-born": t.born || undefined,
                            "data-merged": t.merged || undefined,
                            style: {
                                transform: `translate(${at(t.c)}px, ${at(t.r)}px)`,
                                zIndex: t.gone ? 1 : 2
                            },
                            children: t.v
                        }, t.id, false, {
                            fileName: "[project]/components/apps/games/g2048.tsx",
                            lineNumber: 246,
                            columnNumber: 11
                        }, this))
                ]
            }, void 0, true, {
                fileName: "[project]/components/apps/games/g2048.tsx",
                lineNumber: 236,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$apps$2f$games$2f$board$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScoreStats"], {
                game: "2048",
                value: score,
                board: board
            }, void 0, false, {
                fileName: "[project]/components/apps/games/g2048.tsx",
                lineNumber: 259,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "game__foot",
                children: [
                    over && score > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$apps$2f$games$2f$board$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PostControls"], {
                        board: board
                    }, void 0, false, {
                        fileName: "[project]/components/apps/games/g2048.tsx",
                        lineNumber: 264,
                        columnNumber: 11
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "game__hint",
                        children: over ? __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["g2048"].over : __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["g2048"].hint
                    }, void 0, false, {
                        fileName: "[project]/components/apps/games/g2048.tsx",
                        lineNumber: 266,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "btn",
                        onClick: reset,
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["g2048"].reset
                    }, void 0, false, {
                        fileName: "[project]/components/apps/games/g2048.tsx",
                        lineNumber: 268,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/apps/games/g2048.tsx",
                lineNumber: 262,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/apps/games/g2048.tsx",
        lineNumber: 235,
        columnNumber: 5
    }, this);
}
_s(Game2048, "e+WyfLPONwuQjhtKmTLwfLaPgMA=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$apps$2f$games$2f$board$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useBoard"],
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$use$2d$swipe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSwipe"]
    ];
});
_c = Game2048;
var _c;
__turbopack_context__.k.register(_c, "Game2048");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/apps/games/minesweeper.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Minesweeper",
    ()=>Minesweeper
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$apps$2f$games$2f$board$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/apps/games/board.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$measuring$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/desktop/measuring-context.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/arcade.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$best$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/best.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/audio.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
const N = __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mines"].cols * __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mines"].rows;
const blank = ()=>Array.from({
        length: N
    }, ()=>({
            mine: false,
            adj: 0,
            open: false,
            flag: false
        }));
const copy = (cells)=>cells.map((c)=>({
            ...c
        }));
const neighbours = (i)=>{
    const x = i % __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mines"].cols;
    const y = Math.floor(i / __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mines"].cols);
    const out = [];
    for(let dy = -1; dy <= 1; dy++){
        for(let dx = -1; dx <= 1; dx++){
            if (!dx && !dy) continue;
            const nx = x + dx;
            const ny = y + dy;
            if (nx >= 0 && nx < __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mines"].cols && ny >= 0 && ny < __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mines"].rows) out.push(ny * __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mines"].cols + nx);
        }
    }
    return out;
};
/**
 * Mines are laid AFTER the first click, never on it or its neighbours.
 *
 * Generating up front means the first click can lose instantly, which is not a game so much as a
 * coin toss. Clearing the 3x3 around the opening click also guarantees it cascades, so every
 * game starts with a real board to read rather than a single "1".
 */ function layMines(first) {
    const cells = blank();
    const banned = new Set([
        first,
        ...neighbours(first)
    ]);
    const spots = [];
    for(let i = 0; i < N; i++)if (!banned.has(i)) spots.push(i);
    for(let k = 0; k < __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mines"].count && spots.length; k++){
        const pick = Math.floor(Math.random() * spots.length);
        cells[spots[pick]].mine = true;
        spots.splice(pick, 1);
    }
    for(let i = 0; i < N; i++){
        cells[i].adj = neighbours(i).filter((n)=>cells[n].mine).length;
    }
    return cells;
}
/** Flood-fills from a zero cell. Mutates a copy the caller owns. */ function cascade(cells, from) {
    const queue = [
        from
    ];
    while(queue.length){
        const i = queue.pop();
        const c = cells[i];
        if (c.open || c.flag) continue;
        c.open = true;
        if (c.adj === 0 && !c.mine) queue.push(...neighbours(i));
    }
}
/** Opens every target. Returns the first mine opened, or -1 if they were all safe. */ function openAll(cells, targets) {
    let boom = -1;
    for (const t of targets){
        const c = cells[t];
        if (c.open || c.flag) continue;
        if (c.mine) {
            if (boom < 0) boom = t;
            continue;
        }
        cascade(cells, t);
    }
    return boom;
}
/**
 * The end of a lost game: every mine open, the fatal one marked, and any flag that turned out to
 * be wrong marked too.
 *
 * Showing the wrong flags is the part that matters. Without it a loss tells you only *that* you
 * misread the board, and a game whose whole content is deduction owes you the step you got wrong.
 */ function bust(cells, boom) {
    for (const c of cells){
        if (c.mine) c.open = true;
        if (c.flag && !c.mine) c.wrong = true;
    }
    cells[boom].boom = true;
}
/** True once every safe cell is open, which is the only win condition. */ const cleared = (cells)=>cells.every((c)=>c.mine || c.open);
function Minesweeper() {
    _s();
    const measuring = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$measuring$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMeasuring"])();
    const [cells, setCells] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(blank);
    const [status, setStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('idle');
    const [startedAt, setStartedAt] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [elapsed, setElapsed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const held = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const holdTimer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    /*
   * Only a cleared board is a result. A game you lost took however long it took, and a game
   * still in progress has a clock running, but neither is a time worth ranking — so both offer
   * 0 to the board, which is the value `useBoard` treats as "nothing to post".
   */ const board = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$apps$2f$games$2f$board$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useBoard"])('mines', status === 'won' ? elapsed : 0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Minesweeper.useEffect": ()=>{
            if (measuring || status !== 'playing' || startedAt === null) return;
            const id = window.setInterval({
                "Minesweeper.useEffect.id": ()=>setElapsed(Math.round((Date.now() - startedAt) / 1000))
            }["Minesweeper.useEffect.id"], 250);
            return ({
                "Minesweeper.useEffect": ()=>window.clearInterval(id)
            })["Minesweeper.useEffect"];
        }
    }["Minesweeper.useEffect"], [
        measuring,
        status,
        startedAt
    ]);
    const reset = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Minesweeper.useCallback[reset]": ()=>{
            setCells(blank());
            setStatus('idle');
            setStartedAt(null);
            setElapsed(0);
        }
    }["Minesweeper.useCallback[reset]"], []);
    /*
   * Everything is computed before any setState.
   *
   * This used to run inside a `setCells` updater that also called `setStatus`, `setStartedAt`
   * and `recordBest`. Updaters can be invoked during render and are re-invoked under
   * StrictMode, so that fired state changes mid-render and could bank the same win twice — the
   * identical bug Snake's step loop carries a comment about. Updaters must be pure; the side
   * effects belong out here, where they run once per click.
   */ const reveal = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Minesweeper.useCallback[reveal]": (i)=>{
            if (status === 'won' || status === 'lost') return;
            // the first click lays the field around itself, so it can never be the mine
            const first = status === 'idle';
            const next = first ? layMines(i) : copy(cells);
            const startAt = first ? Date.now() : startedAt;
            const cell = next[i];
            if (cell.flag) return;
            /*
       * Clicking a number you have already satisfied opens the rest of its neighbours.
       *
       * "Chording" is most of the speed in minesweeper: without it the endgame is clicking every
       * remaining square one at a time, having already done all of the thinking. It is only
       * offered when the flags around the cell match its number — and it can still lose, because
       * a flag in the wrong place is your mistake, not the board's.
       */ let targets;
            if (cell.open) {
                if (!cell.adj) return;
                const around = neighbours(i);
                if (around.filter({
                    "Minesweeper.useCallback[reveal]": (n)=>next[n].flag
                }["Minesweeper.useCallback[reveal]"]).length !== cell.adj) return;
                targets = around.filter({
                    "Minesweeper.useCallback[reveal]": (n)=>!next[n].flag && !next[n].open
                }["Minesweeper.useCallback[reveal]"]);
                if (!targets.length) return;
            } else {
                targets = [
                    i
                ];
            }
            const boom = openAll(next, targets);
            if (boom >= 0) {
                bust(next, boom);
                setCells(next);
                setStatus('lost');
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["play"])('fail');
                return;
            }
            if (cleared(next)) {
                // a cleared board flags its own mines; leaving them blank reads as unfinished
                for (const c of next)if (c.mine) c.flag = true;
                const secs = Math.max(1, Math.round((Date.now() - (startAt ?? Date.now())) / 1000));
                setCells(next);
                setElapsed(secs);
                setStatus('won');
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["play"])('score');
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$best$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["recordBest"])('mines', secs, true); // a completion time: lower wins
                return;
            }
            setCells(next);
            if (first) {
                setStatus('playing');
                setStartedAt(startAt);
            }
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["play"])('tick');
        }
    }["Minesweeper.useCallback[reveal]"], [
        status,
        startedAt,
        cells
    ]);
    const toggleFlag = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Minesweeper.useCallback[toggleFlag]": (i)=>{
            if (status === 'won' || status === 'lost' || status === 'idle') return;
            if (cells[i].open) return;
            const next = copy(cells);
            next[i].flag = !next[i].flag;
            setCells(next);
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["play"])('tick');
        }
    }["Minesweeper.useCallback[toggleFlag]"], [
        status,
        cells
    ]);
    const flagsLeft = __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mines"].count - cells.filter((c)=>c.flag).length;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "game",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "game__board ms",
                onContextMenu: (e)=>e.preventDefault(),
                style: {
                    gridTemplateColumns: `repeat(${__TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mines"].cols}, 30px)`,
                    gridTemplateRows: `repeat(${__TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mines"].rows}, 30px)`
                },
                children: cells.map((c, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "ms__c",
                        "data-open": c.open || undefined,
                        "data-n": c.open && !c.mine && c.adj ? c.adj : undefined,
                        "data-mine": c.open && c.mine ? true : undefined,
                        "data-boom": c.boom || undefined,
                        "data-wrong": c.wrong || undefined,
                        "data-flag": c.flag || undefined,
                        "aria-label": `cell ${i}`,
                        onContextMenu: (e)=>{
                            e.preventDefault();
                            toggleFlag(i);
                        },
                        /* long-press to flag, for touch where there is no right button */ onPointerDown: ()=>{
                            held.current = false;
                            holdTimer.current = window.setTimeout(()=>{
                                held.current = true;
                                toggleFlag(i);
                            }, 400);
                        },
                        onPointerUp: ()=>{
                            if (holdTimer.current) window.clearTimeout(holdTimer.current);
                            if (!held.current) reveal(i);
                        },
                        onPointerLeave: ()=>{
                            if (holdTimer.current) window.clearTimeout(holdTimer.current);
                        },
                        children: c.wrong ? '⚑' : c.flag && !c.open ? '⚑' : c.open && c.mine ? '✳' : c.open && c.adj ? c.adj : ''
                    }, i, false, {
                        fileName: "[project]/components/apps/games/minesweeper.tsx",
                        lineNumber: 242,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/components/apps/games/minesweeper.tsx",
                lineNumber: 236,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$apps$2f$games$2f$board$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScoreStats"], {
                game: "mines",
                value: elapsed,
                board: board,
                runLabel: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["scoreboard"].run
            }, void 0, false, {
                fileName: "[project]/components/apps/games/minesweeper.tsx",
                lineNumber: 279,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "game__foot",
                children: [
                    status === 'won' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$apps$2f$games$2f$board$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PostControls"], {
                        board: board
                    }, void 0, false, {
                        fileName: "[project]/components/apps/games/minesweeper.tsx",
                        lineNumber: 283,
                        columnNumber: 11
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "game__hint",
                        children: status === 'lost' ? __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mines"].lost : status === 'idle' ? __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mines"].hint : `${flagsLeft} ${__TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mines"].flagsLeft}`
                    }, void 0, false, {
                        fileName: "[project]/components/apps/games/minesweeper.tsx",
                        lineNumber: 285,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "btn",
                        onClick: reset,
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mines"].reset
                    }, void 0, false, {
                        fileName: "[project]/components/apps/games/minesweeper.tsx",
                        lineNumber: 293,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/apps/games/minesweeper.tsx",
                lineNumber: 281,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/apps/games/minesweeper.tsx",
        lineNumber: 235,
        columnNumber: 5
    }, this);
}
_s(Minesweeper, "NbhSY0KYNiR2mlcOCOq1XVlwUzY=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$measuring$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMeasuring"],
        __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$apps$2f$games$2f$board$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useBoard"]
    ];
});
_c = Minesweeper;
var _c;
__turbopack_context__.k.register(_c, "Minesweeper");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/apps/games/snake.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Snake",
    ()=>Snake
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$apps$2f$games$2f$board$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/apps/games/board.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$measuring$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/desktop/measuring-context.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/arcade.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$best$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/best.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/audio.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$use$2d$swipe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/use-swipe.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
;
const G = __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["snake"].grid;
const key = (p)=>p.y * G + p.x;
const START = [
    {
        x: 8,
        y: 8
    },
    {
        x: 7,
        y: 8
    },
    {
        x: 6,
        y: 8
    }
];
const DIRS = {
    ArrowUp: {
        x: 0,
        y: -1
    },
    ArrowDown: {
        x: 0,
        y: 1
    },
    ArrowLeft: {
        x: -1,
        y: 0
    },
    ArrowRight: {
        x: 1,
        y: 0
    },
    w: {
        x: 0,
        y: -1
    },
    s: {
        x: 0,
        y: 1
    },
    a: {
        x: -1,
        y: 0
    },
    d: {
        x: 1,
        y: 0
    }
};
const SWIPE_DIRS = {
    up: {
        x: 0,
        y: -1
    },
    down: {
        x: 0,
        y: 1
    },
    left: {
        x: -1,
        y: 0
    },
    right: {
        x: 1,
        y: 0
    }
};
function freeSpot(occupied) {
    const taken = new Set(occupied.map(key));
    const open = [];
    for(let i = 0; i < G * G; i++)if (!taken.has(i)) open.push(i);
    const pick = open[Math.floor(Math.random() * open.length)] ?? 0;
    return {
        x: pick % G,
        y: Math.floor(pick / G)
    };
}
function Snake() {
    _s();
    const measuring = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$measuring$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMeasuring"])();
    const [body, setBody] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(START);
    const [food, setFood] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        x: 12,
        y: 4
    });
    const [status, setStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('idle');
    const [score, setScore] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [bonus, setBonus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    /** The direction the last committed step used, so a fast double-tap can't reverse into itself. */ const lastDir = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])({
        x: 1,
        y: 0
    });
    /**
   * Turns waiting for a step, at most two deep.
   *
   * Writing the direction straight into a ref loses inputs: at 170ms a step, a quick up-then-left
   * round a corner arrives well inside one tick and the up is overwritten before it is ever
   * played. Worse, both were checked against the *committed* direction, so going up then
   * immediately left while still travelling right let the second turn pass the 180° test and the
   * snake reversed into its own neck. Queueing fixes both: each turn is validated against the one
   * ahead of it in the queue, and every one of them gets a step of its own.
   */ const turns = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const wrap = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    /*
   * Personal best and the global board, both from `useBoard`. The personal one comes straight
   * out of the best-store rather than being copied into state in an effect — that would cascade
   * a second render on every mount, and `recordBest` already notifies subscribers, so it
   * updates itself the moment a run beats the record.
   *
   * Only a finished run is offered to the board; a score still being played is not a result.
   */ const board = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$apps$2f$games$2f$board$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useBoard"])('snake', status === 'over' ? score : 0);
    const reset = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Snake.useCallback[reset]": ()=>{
            setBody(START);
            setFood(freeSpot(START));
            setBonus(null);
            setScore(0);
            turns.current = [];
            lastDir.current = {
                x: 1,
                y: 0
            };
            setStatus('running');
            wrap.current?.focus();
        }
    }["Snake.useCallback[reset]"], []);
    /** Queue a turn, rejecting a reversal or a repeat of whatever it would follow. */ const turn = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Snake.useCallback[turn]": (v)=>{
            const prev = turns.current[turns.current.length - 1] ?? lastDir.current;
            if (v.x === -prev.x && v.y === -prev.y) return;
            if (v.x === prev.x && v.y === prev.y) return;
            if (turns.current.length < 2) turns.current.push(v);
        }
    }["Snake.useCallback[turn]"], []);
    /*
   * Everything is computed before any setState.
   *
   * This used to run inside a `setBody` updater, with a nested `setScore` updater that called
   * `recordBest` — which notifies the best-store's subscribers. Updaters can be invoked during
   * render and are re-invoked under StrictMode, so that fired a setState in the Arcade launcher
   * mid-render and would have double-counted food. Updaters must be pure; side effects belong
   * out here.
   */ const step = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Snake.useCallback[step]": ()=>{
            const d = turns.current.shift() ?? lastDir.current;
            lastDir.current = d;
            /*
     * The edges wrap. Only the snake is solid.
     *
     * With walls, the first thirty seconds are the dangerous part and the board gets emptier the
     * better you do — exactly backwards. Wrapping moves the whole difficulty into the snake's own
     * length, so the game gets harder as it earns the right to.
     */ const head = {
                x: (body[0].x + d.x + G) % G,
                y: (body[0].y + d.y + G) % G
            };
            // the tail square is about to be vacated, so following it is legal
            if (body.slice(0, -1).some({
                "Snake.useCallback[step]": (p)=>p.x === head.x && p.y === head.y
            }["Snake.useCallback[step]"])) {
                setStatus('over');
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["play"])('fail');
                if (score > 0) (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$best$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["recordBest"])('snake', score);
                return;
            }
            const ate = head.x === food.x && head.y === food.y;
            const tookBonus = !!bonus && head.x === bonus.p.x && head.y === bonus.p.y;
            const next = ate ? [
                head,
                ...body
            ] : [
                head,
                ...body.slice(0, -1)
            ];
            setBody(next);
            let gained = 0;
            if (ate) gained += 1;
            if (tookBonus) gained += __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["snake"].bonusWorth;
            if (tookBonus) {
                setBonus(null);
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["play"])('score');
            } else if (bonus) {
                // the bonus is on a step budget rather than a clock, so pausing can't run it out
                setBonus(bonus.left > 1 ? {
                    ...bonus,
                    left: bonus.left - 1
                } : null);
            }
            if (ate) {
                const total = score + gained;
                const grown = freeSpot(bonus && !tookBonus ? [
                    ...next,
                    bonus.p
                ] : next);
                setFood(grown);
                // a bonus every few apples, so a long run has something to chase besides the next square
                if (!bonus && total > 0 && total % __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["snake"].bonusEvery === 0) {
                    setBonus({
                        p: freeSpot([
                            ...next,
                            grown
                        ]),
                        left: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["snake"].bonusSteps
                    });
                }
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["play"])('tick');
            }
            if (gained) setScore(score + gained);
        }
    }["Snake.useCallback[step]"], [
        body,
        food,
        score,
        bonus
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Snake.useEffect": ()=>{
            if (measuring || status !== 'running') return;
            // speeds up as it grows, down to a floor
            const ms = Math.max(__TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["snake"].minSpeed, __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["snake"].startSpeed - score * 4);
            const id = window.setTimeout(step, ms);
            return ({
                "Snake.useEffect": ()=>window.clearTimeout(id)
            })["Snake.useEffect"];
        }
    }["Snake.useEffect"], [
        measuring,
        status,
        step,
        score,
        body
    ]);
    const onKey = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Snake.useCallback[onKey]": (e)=>{
            // the name field lives inside this wrapper; while it has focus every key belongs to it
            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$apps$2f$games$2f$board$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fromTextField"])(e)) return;
            if (e.key === ' ') {
                e.preventDefault();
                setStatus({
                    "Snake.useCallback[onKey]": (s)=>s === 'running' ? 'paused' : s === 'paused' ? 'running' : s
                }["Snake.useCallback[onKey]"]);
                return;
            }
            if (e.key === 'Escape') {
                e.preventDefault();
                setStatus({
                    "Snake.useCallback[onKey]": (s)=>s === 'running' ? 'paused' : s
                }["Snake.useCallback[onKey]"]);
                return;
            }
            const d = DIRS[e.key.length === 1 ? e.key.toLowerCase() : e.key];
            if (!d) return;
            e.preventDefault();
            if (status === 'idle' || status === 'over') reset();
            turn(d);
        }
    }["Snake.useCallback[onKey]"], [
        status,
        reset,
        turn
    ]);
    /* the same four moves the arrow keys make, minus the 180° turn into your own neck */ const onSwipe = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Snake.useCallback[onSwipe]": (d)=>{
            if (status === 'idle' || status === 'over') reset();
            turn(SWIPE_DIRS[d]);
        }
    }["Snake.useCallback[onSwipe]"], [
        status,
        reset,
        turn
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$use$2d$swipe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSwipe"])(wrap, onSwipe);
    const bodySet = new Map(body.map((p, i)=>[
            key(p),
            i
        ]));
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "game",
        "data-keys": true,
        tabIndex: -1,
        ref: wrap,
        onKeyDown: onKey,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "game__board snake",
                style: {
                    gridTemplateColumns: `repeat(${G}, 20px)`,
                    gridTemplateRows: `repeat(${G}, 20px)`
                },
                children: Array.from({
                    length: G * G
                }, (_, i)=>{
                    const idx = bodySet.get(i);
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "snake__c",
                        "data-s": idx === undefined ? undefined : idx === 0 ? 'head' : 'body',
                        "data-food": key(food) === i ? true : undefined,
                        "data-bonus": bonus && key(bonus.p) === i ? true : undefined,
                        /* it fades over its last few steps, so it is visibly about to leave */ "data-going": bonus && key(bonus.p) === i && bonus.left <= 8 ? true : undefined
                    }, i, false, {
                        fileName: "[project]/components/apps/games/snake.tsx",
                        lineNumber: 222,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/components/apps/games/snake.tsx",
                lineNumber: 215,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$apps$2f$games$2f$board$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScoreStats"], {
                game: "snake",
                value: score,
                board: board
            }, void 0, false, {
                fileName: "[project]/components/apps/games/snake.tsx",
                lineNumber: 235,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "game__foot",
                children: [
                    status === 'over' && score > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$apps$2f$games$2f$board$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PostControls"], {
                        board: board
                    }, void 0, false, {
                        fileName: "[project]/components/apps/games/snake.tsx",
                        lineNumber: 240,
                        columnNumber: 11
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "game__hint",
                        children: status === 'paused' ? __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["snake"].paused : status === 'over' ? __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["snake"].over : __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["snake"].hint
                    }, void 0, false, {
                        fileName: "[project]/components/apps/games/snake.tsx",
                        lineNumber: 242,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "btn",
                        onClick: reset,
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["snake"].reset
                    }, void 0, false, {
                        fileName: "[project]/components/apps/games/snake.tsx",
                        lineNumber: 246,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/apps/games/snake.tsx",
                lineNumber: 238,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/apps/games/snake.tsx",
        lineNumber: 214,
        columnNumber: 5
    }, this);
}
_s(Snake, "6ZWK59cIv5GG61gs3IpcOTDoX44=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$measuring$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMeasuring"],
        __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$apps$2f$games$2f$board$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useBoard"],
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$use$2d$swipe$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSwipe"]
    ];
});
_c = Snake;
var _c;
__turbopack_context__.k.register(_c, "Snake");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/apps/games/typing.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "TypingTest",
    ()=>TypingTest
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$apps$2f$games$2f$board$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/apps/games/board.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$measuring$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/desktop/measuring-context.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/arcade.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$best$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/best.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/audio.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$scores$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/scores.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
;
/** Reserved rows on the leaderboard, so the card's height never depends on how many exist. */ const BOARD_ROWS = 5;
function pickQuote() {
    return __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["typing"].quotes[Math.floor(Math.random() * __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["typing"].quotes.length)];
}
/**
 * Which quote a fresh test opens on.
 *
 * It used to be `quotes[0]`, always, because picking at random during render makes the server and
 * the client disagree and hydration blows up. True, but the conclusion was wrong: every visitor
 * met the same sentence, and only Restart ever showed them another.
 *
 * `useSyncExternalStore` is the answer this codebase already uses for exactly this shape — see
 * lib/theme.ts and lib/best.ts. React renders the server snapshot during hydration and swaps to
 * the client one straight after, so there is nothing to mismatch. The index is chosen once per
 * page load and cached, which is what keeps the snapshot stable enough to read repeatedly.
 */ let opensOn = null;
/** Nothing changes it while a test is mounted, so there is genuinely nothing to subscribe to. */ const subscribeQuote = ()=>()=>{};
const openingSnapshot = ()=>{
    if (opensOn === null) opensOn = Math.floor(Math.random() * __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["typing"].quotes.length);
    return opensOn;
};
const openingServerSnapshot = ()=>0;
/**
 * Move on, so closing the card and opening it again is a different sentence.
 *
 * Called from an unmount cleanup rather than a setState: the component doing this is on its way
 * out and nothing needs to re-render because of it.
 */ function advanceQuote() {
    if (opensOn !== null) opensOn = (opensOn + 1) % __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["typing"].quotes.length;
}
function TypingTest() {
    _s();
    const measuring = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$measuring$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMeasuring"])();
    // explicit <string>: the content file is `as const`, so this would otherwise be a literal type
    const opening = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(subscribeQuote, openingSnapshot, openingServerSnapshot);
    const [quote, setQuote] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["typing"].quotes[0]);
    /*
   * Adopt the client's pick once hydration has handed it over. Adjusted during render, which is
   * what React documents for state derived from another value changing — an effect here would
   * paint one frame of the server's quote before correcting itself.
   */ const [adopted, setAdopted] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(opening);
    if (opening !== adopted) {
        setAdopted(opening);
        setQuote(__TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["typing"].quotes[opening]);
    }
    const [typed, setTyped] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [startedAt, setStartedAt] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [now, setNow] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const sink = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const words = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "TypingTest.useMemo[words]": ()=>quote.split(' ')
    }["TypingTest.useMemo[words]"], [
        quote
    ]);
    const typedWords = typed.split(' ');
    /*
   * The quote, exploded to characters with their absolute index in the quote.
   *
   * Words stay grouped so a word can be `white-space: nowrap` and never break mid-word; the
   * space that follows each one is its own cell, outside that group, so it remains a wrap
   * opportunity and can still hold the caret.
   */ const cells = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "TypingTest.useMemo[cells]": ()=>{
            let i = 0;
            return words.map({
                "TypingTest.useMemo[cells]": (w, wi)=>{
                    const chars = [
                        ...w
                    ].map({
                        "TypingTest.useMemo[cells].chars": (ch)=>({
                                ch,
                                i: i++
                            })
                    }["TypingTest.useMemo[cells].chars"]);
                    const space = wi < words.length - 1 ? {
                        ch: ' ',
                        i: i++
                    } : null;
                    return {
                        chars,
                        space
                    };
                }
            }["TypingTest.useMemo[cells]"]);
        }
    }["TypingTest.useMemo[cells]"], [
        words
    ]);
    const finished = typed.length > 0 && typedWords.length === words.length && typedWords[words.length - 1] === words[words.length - 1];
    // hand the next opener a different sentence; the rig's throwaway mount does not count
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "TypingTest.useEffect": ()=>{
            if (measuring) return;
            return ({
                "TypingTest.useEffect": ()=>advanceQuote()
            })["TypingTest.useEffect"];
        }
    }["TypingTest.useEffect"], [
        measuring
    ]);
    // ticking clock, only while a run is actually in progress
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "TypingTest.useEffect": ()=>{
            if (measuring || startedAt === null || finished) return;
            const id = window.setInterval({
                "TypingTest.useEffect.id": ()=>setNow(Date.now())
            }["TypingTest.useEffect.id"], 100);
            return ({
                "TypingTest.useEffect": ()=>window.clearInterval(id)
            })["TypingTest.useEffect"];
        }
    }["TypingTest.useEffect"], [
        measuring,
        startedAt,
        finished
    ]);
    /* `now` is advanced by the interval and by every keystroke; reading the clock during render
   * would be impure and would drift between renders that happen for other reasons. */ const elapsed = startedAt === null ? 0 : Math.max(0, now - startedAt) / 1000;
    /*
   * Correct characters, compared position by position against the quote.
   *
   * This used to count whole words only, which meant nothing on screen moved until you finished
   * one — WPM sat still mid-word and accuracy dipped for every character of a word you were
   * typing perfectly. Per-character is also what the display now shows, and the two disagreeing
   * was the actual bug.
   */ const correctChars = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "TypingTest.useMemo[correctChars]": ()=>{
            let n = 0;
            for(let i = 0; i < typed.length && i < quote.length; i++){
                if (typed[i] === quote[i]) n += 1;
            }
            return n;
        }
    }["TypingTest.useMemo[correctChars]"], [
        typed,
        quote
    ]);
    const wpm = elapsed > 0.5 ? Math.round(correctChars / 5 / (elapsed / 60)) : 0;
    const accuracy = typed.length ? Math.round(correctChars / typed.length * 100) : 100;
    /* Personal best and the shared board plumbing. Only a completed run is offered up. */ const board = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$apps$2f$games$2f$board$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useBoard"])('typing', finished ? wpm : 0);
    const onType = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "TypingTest.useCallback[onType]": (value)=>{
            if (finished) return;
            if (startedAt === null && value.length > 0) {
                setStartedAt(Date.now());
                setNow(Date.now());
            }
            setNow(Date.now());
            setTyped(value);
        }
    }["TypingTest.useCallback[onType]"], [
        finished,
        startedAt
    ]);
    // one-shot side effects when a run completes
    const settled = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "TypingTest.useEffect": ()=>{
            if (!finished || settled.current) return;
            settled.current = true;
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["play"])('score');
            if (wpm > 0) (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$best$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["recordBest"])('typing', wpm);
        }
    }["TypingTest.useEffect"], [
        finished,
        wpm
    ]);
    const restart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "TypingTest.useCallback[restart]": ()=>{
            settled.current = false;
            setQuote(pickQuote());
            setTyped('');
            setStartedAt(null);
            setNow(0);
            sink.current?.focus();
        }
    }["TypingTest.useCallback[restart]"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "game",
        "data-keys": true,
        tabIndex: -1,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "type__field",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "type__quote",
                        children: [
                            cells.map((cell, wi)=>{
                                const cellFor = ({ ch, i })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "type__c",
                                        "data-s": i < typed.length ? typed[i] === ch ? 'ok' : 'bad' : undefined,
                                        /* the caret sits before the next character owed, and only while a run is live */ "data-caret": i === typed.length && !finished ? true : undefined,
                                        children: ch
                                    }, i, false, {
                                        fileName: "[project]/components/apps/games/typing.tsx",
                                        lineNumber: 189,
                                        columnNumber: 15
                                    }, this);
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "type__w",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "type__word",
                                            children: cell.chars.map(cellFor)
                                        }, void 0, false, {
                                            fileName: "[project]/components/apps/games/typing.tsx",
                                            lineNumber: 201,
                                            columnNumber: 17
                                        }, this),
                                        cell.space ? cellFor(cell.space) : null
                                    ]
                                }, wi, true, {
                                    fileName: "[project]/components/apps/games/typing.tsx",
                                    lineNumber: 200,
                                    columnNumber: 15
                                }, this);
                            }),
                            typed.length >= quote.length && !finished ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "type__c",
                                "data-caret": true
                            }, void 0, false, {
                                fileName: "[project]/components/apps/games/typing.tsx",
                                lineNumber: 208,
                                columnNumber: 13
                            }, this) : null
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/apps/games/typing.tsx",
                        lineNumber: 186,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        ref: sink,
                        className: "type__sink",
                        name: "typed",
                        value: typed,
                        onChange: (e)=>onType(e.target.value),
                        "aria-label": __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["typing"].hint,
                        autoComplete: "off",
                        autoCorrect: "off",
                        /* the quotes are deliberately lowercase; a phone keyboard capitalises the first letter
             of every one of them otherwise, and the first word can never be typed correctly */ autoCapitalize: "none",
                        spellCheck: false
                    }, void 0, false, {
                        fileName: "[project]/components/apps/games/typing.tsx",
                        lineNumber: 212,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/apps/games/typing.tsx",
                lineNumber: 185,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "stats",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "stat",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: wpm
                            }, void 0, false, {
                                fileName: "[project]/components/apps/games/typing.tsx",
                                lineNumber: 230,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["typing"].wpm
                            }, void 0, false, {
                                fileName: "[project]/components/apps/games/typing.tsx",
                                lineNumber: 231,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/apps/games/typing.tsx",
                        lineNumber: 229,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "stat",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: [
                                    accuracy,
                                    "%"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/apps/games/typing.tsx",
                                lineNumber: 234,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["typing"].accuracy
                            }, void 0, false, {
                                fileName: "[project]/components/apps/games/typing.tsx",
                                lineNumber: 235,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/apps/games/typing.tsx",
                        lineNumber: 233,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "stat",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: [
                                    elapsed.toFixed(1),
                                    "s"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/apps/games/typing.tsx",
                                lineNumber: 238,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["typing"].elapsed
                            }, void 0, false, {
                                fileName: "[project]/components/apps/games/typing.tsx",
                                lineNumber: 239,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/apps/games/typing.tsx",
                        lineNumber: 237,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "stat",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$scores$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatScore"])('typing', board.best)
                            }, void 0, false, {
                                fileName: "[project]/components/apps/games/typing.tsx",
                                lineNumber: 242,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["scoreboard"].yours
                            }, void 0, false, {
                                fileName: "[project]/components/apps/games/typing.tsx",
                                lineNumber: 243,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/apps/games/typing.tsx",
                        lineNumber: 241,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/apps/games/typing.tsx",
                lineNumber: 228,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "game__foot",
                children: finished ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$apps$2f$games$2f$board$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PostControls"], {
                            board: board
                        }, void 0, false, {
                            fileName: "[project]/components/apps/games/typing.tsx",
                            lineNumber: 251,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            className: "btn",
                            onClick: restart,
                            children: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["typing"].done
                        }, void 0, false, {
                            fileName: "[project]/components/apps/games/typing.tsx",
                            lineNumber: 252,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/apps/games/typing.tsx",
                    lineNumber: 250,
                    columnNumber: 11
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "game__hint",
                            children: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["typing"].hint
                        }, void 0, false, {
                            fileName: "[project]/components/apps/games/typing.tsx",
                            lineNumber: 258,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            className: "btn",
                            onClick: restart,
                            children: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["typing"].restart
                        }, void 0, false, {
                            fileName: "[project]/components/apps/games/typing.tsx",
                            lineNumber: 259,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/apps/games/typing.tsx",
                    lineNumber: 257,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/apps/games/typing.tsx",
                lineNumber: 248,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "lead__wrap",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "lead__title",
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["typing"].boardTitle
                    }, void 0, false, {
                        fileName: "[project]/components/apps/games/typing.tsx",
                        lineNumber: 267,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                        className: "lead",
                        children: Array.from({
                            length: BOARD_ROWS
                        }, (_, i)=>{
                            const s = board.rows[i];
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                "data-empty": s ? undefined : true,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "rk",
                                        children: i + 1
                                    }, void 0, false, {
                                        fileName: "[project]/components/apps/games/typing.tsx",
                                        lineNumber: 273,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "who",
                                        children: s?.name ?? ''
                                    }, void 0, false, {
                                        fileName: "[project]/components/apps/games/typing.tsx",
                                        lineNumber: 274,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "wpm",
                                        children: s ? s.value : ''
                                    }, void 0, false, {
                                        fileName: "[project]/components/apps/games/typing.tsx",
                                        lineNumber: 275,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, i, true, {
                                fileName: "[project]/components/apps/games/typing.tsx",
                                lineNumber: 272,
                                columnNumber: 15
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/components/apps/games/typing.tsx",
                        lineNumber: 268,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/apps/games/typing.tsx",
                lineNumber: 266,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/apps/games/typing.tsx",
        lineNumber: 175,
        columnNumber: 5
    }, this);
}
_s(TypingTest, "coXvYjcRM+nYbjPyP5vlPGokQwU=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$measuring$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMeasuring"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$apps$2f$games$2f$board$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useBoard"]
    ];
});
_c = TypingTest;
var _c;
__turbopack_context__.k.register(_c, "TypingTest");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/apps/interactive.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DetailRow",
    ()=>DetailRow,
    "OpenCardButton",
    ()=>OpenCardButton,
    "OpenLink",
    ()=>OpenLink
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$open$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/desktop/open-context.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature();
'use client';
;
function DetailRow({ cardId, year, title, sub, tag }) {
    _s();
    const open = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$open$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useOpenCard"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        className: "item",
        onClick: ()=>open(cardId),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "yr",
                children: year
            }, void 0, false, {
                fileName: "[project]/components/apps/interactive.tsx",
                lineNumber: 24,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "ttl",
                        children: title
                    }, void 0, false, {
                        fileName: "[project]/components/apps/interactive.tsx",
                        lineNumber: 26,
                        columnNumber: 9
                    }, this),
                    sub ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "sub",
                        children: sub
                    }, void 0, false, {
                        fileName: "[project]/components/apps/interactive.tsx",
                        lineNumber: 27,
                        columnNumber: 16
                    }, this) : null
                ]
            }, void 0, true, {
                fileName: "[project]/components/apps/interactive.tsx",
                lineNumber: 25,
                columnNumber: 7
            }, this),
            tag ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "tag",
                children: tag
            }, void 0, false, {
                fileName: "[project]/components/apps/interactive.tsx",
                lineNumber: 29,
                columnNumber: 14
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/components/apps/interactive.tsx",
        lineNumber: 23,
        columnNumber: 5
    }, this);
}
_s(DetailRow, "FcZN0E5vpZl9mZQzsuP9vd8Jq3I=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$open$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useOpenCard"]
    ];
});
_c = DetailRow;
function OpenCardButton({ cardId, className, label, children }) {
    _s1();
    const open = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$open$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useOpenCard"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        className: className,
        "aria-label": label,
        onClick: ()=>open(cardId),
        children: children
    }, void 0, false, {
        fileName: "[project]/components/apps/interactive.tsx",
        lineNumber: 48,
        columnNumber: 5
    }, this);
}
_s1(OpenCardButton, "FcZN0E5vpZl9mZQzsuP9vd8Jq3I=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$open$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useOpenCard"]
    ];
});
_c1 = OpenCardButton;
function OpenLink({ cardId, children }) {
    _s2();
    const open = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$open$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useOpenCard"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        className: "link",
        onClick: ()=>open(cardId),
        children: children
    }, void 0, false, {
        fileName: "[project]/components/apps/interactive.tsx",
        lineNumber: 57,
        columnNumber: 5
    }, this);
}
_s2(OpenLink, "FcZN0E5vpZl9mZQzsuP9vd8Jq3I=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$open$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useOpenCard"]
    ];
});
_c2 = OpenLink;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "DetailRow");
__turbopack_context__.k.register(_c1, "OpenCardButton");
__turbopack_context__.k.register(_c2, "OpenLink");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/apps/notes.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "NotesWall",
    ()=>NotesWall
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$measuring$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/desktop/measuring-context.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$notes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/notes.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/audio.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
/** Compact relative time. Only ever rendered after the client fetch, so it can't desync SSR. */ function ago(at) {
    const s = Math.max(0, Math.round((Date.now() - at) / 1000));
    if (s < 60) return 'just now';
    const m = Math.round(s / 60);
    if (m < 60) return `${m}m ago`;
    const h = Math.round(m / 60);
    if (h < 24) return `${h}h ago`;
    const d = Math.round(h / 24);
    if (d < 30) return `${d}d ago`;
    return new Date(at).toLocaleDateString(undefined, {
        month: 'short',
        year: 'numeric'
    });
}
function NotesWall() {
    _s();
    const measuring = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$measuring$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMeasuring"])();
    const [notes, setNotes] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [text, setText] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [name, setName] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [hp, setHp] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [status, setStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('idle');
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "NotesWall.useEffect": ()=>{
            if (measuring) return;
            let live = true;
            fetch('/api/notes').then({
                "NotesWall.useEffect": (r)=>r.json()
            }["NotesWall.useEffect"]).then({
                "NotesWall.useEffect": (d)=>{
                    if (live) setNotes(d.notes ?? []);
                }
            }["NotesWall.useEffect"]).catch({
                "NotesWall.useEffect": ()=>{
                    if (live) setNotes([]);
                }
            }["NotesWall.useEffect"]);
            return ({
                "NotesWall.useEffect": ()=>{
                    live = false;
                }
            })["NotesWall.useEffect"];
        }
    }["NotesWall.useEffect"], [
        measuring
    ]);
    const submit = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "NotesWall.useCallback[submit]": async (e)=>{
            e.preventDefault();
            const clean = text.trim();
            if (!clean || status === 'posting') return;
            setStatus('posting');
            try {
                const res = await fetch('/api/notes', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        text: clean,
                        name: name.trim(),
                        website: hp
                    })
                });
                if (res.status === 429) {
                    setStatus('limited');
                    return;
                }
                const data = await res.json();
                if (!res.ok || !data.ok) {
                    setStatus('error');
                    return;
                }
                // the honeypot path answers ok without a note; nothing to add in that case
                if (data.note) setNotes({
                    "NotesWall.useCallback[submit]": (n)=>[
                            data.note,
                            ...n ?? []
                        ]
                }["NotesWall.useCallback[submit]"]);
                setText('');
                setStatus('idle');
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["play"])('click');
            } catch  {
                setStatus('error');
            }
        }
    }["NotesWall.useCallback[submit]"], [
        text,
        name,
        hp,
        status
    ]);
    const over = text.length > __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$notes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NOTE_MAX"] - 10;
    const busy = status === 'posting';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "lede",
                children: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$notes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["notesCopy"].lede
            }, void 0, false, {
                fileName: "[project]/components/apps/notes.tsx",
                lineNumber: 102,
                columnNumber: 7
            }, this),
            notes === null ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "notes__empty",
                children: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$notes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["notesCopy"].loading
            }, void 0, false, {
                fileName: "[project]/components/apps/notes.tsx",
                lineNumber: 105,
                columnNumber: 9
            }, this) : notes.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "notes__empty",
                children: [
                    __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$notes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["notesCopy"].empty,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$notes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["notesCopy"].emptyHint
                    }, void 0, false, {
                        fileName: "[project]/components/apps/notes.tsx",
                        lineNumber: 109,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/apps/notes.tsx",
                lineNumber: 107,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "notes__list",
                children: notes.map((n)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "note",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: n.text
                            }, void 0, false, {
                                fileName: "[project]/components/apps/notes.tsx",
                                lineNumber: 116,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "note__by",
                                children: [
                                    n.name || __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$notes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["notesCopy"].anon,
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("time", {
                                        dateTime: new Date(n.at).toISOString(),
                                        children: ago(n.at)
                                    }, void 0, false, {
                                        fileName: "[project]/components/apps/notes.tsx",
                                        lineNumber: 118,
                                        columnNumber: 44
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/apps/notes.tsx",
                                lineNumber: 117,
                                columnNumber: 15
                            }, this)
                        ]
                    }, n.id, true, {
                        fileName: "[project]/components/apps/notes.tsx",
                        lineNumber: 114,
                        columnNumber: 13
                    }, this))
            }, void 0, false, {
                fileName: "[project]/components/apps/notes.tsx",
                lineNumber: 112,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                className: "compose",
                onSubmit: submit,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                        name: "note",
                        value: text,
                        onChange: (e)=>setText(e.target.value.slice(0, __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$notes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NOTE_MAX"])),
                        placeholder: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$notes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["notesCopy"].placeholder,
                        maxLength: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$notes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NOTE_MAX"],
                        "aria-label": __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$notes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["notesCopy"].placeholder
                    }, void 0, false, {
                        fileName: "[project]/components/apps/notes.tsx",
                        lineNumber: 126,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        className: "compose__hp",
                        /* a plausible name is the point — bots fill fields by name, people never see it */ name: "website",
                        tabIndex: -1,
                        autoComplete: "off",
                        "aria-hidden": true,
                        value: hp,
                        onChange: (e)=>setHp(e.target.value),
                        placeholder: "Leave blank"
                    }, void 0, false, {
                        fileName: "[project]/components/apps/notes.tsx",
                        lineNumber: 135,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "compose__foot",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                name: "author",
                                value: name,
                                onChange: (e)=>setName(e.target.value.slice(0, __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$notes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NAME_MAX"])),
                                placeholder: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$notes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["notesCopy"].namePlaceholder,
                                maxLength: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$notes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NAME_MAX"],
                                "aria-label": __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$notes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["notesCopy"].namePlaceholder
                            }, void 0, false, {
                                fileName: "[project]/components/apps/notes.tsx",
                                lineNumber: 147,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: over ? 'compose__count over' : 'compose__count',
                                children: [
                                    text.length,
                                    "/",
                                    __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$notes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NOTE_MAX"]
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/apps/notes.tsx",
                                lineNumber: 155,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "btn",
                                type: "submit",
                                disabled: busy || !text.trim(),
                                children: busy ? __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$notes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["notesCopy"].submitting : __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$notes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["notesCopy"].submit
                            }, void 0, false, {
                                fileName: "[project]/components/apps/notes.tsx",
                                lineNumber: 158,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/apps/notes.tsx",
                        lineNumber: 146,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "compose__msg",
                        role: "status",
                        children: status === 'limited' ? __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$notes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["notesCopy"].rateLimited : status === 'error' ? __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$notes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["notesCopy"].error : ''
                    }, void 0, false, {
                        fileName: "[project]/components/apps/notes.tsx",
                        lineNumber: 167,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/apps/notes.tsx",
                lineNumber: 125,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/apps/notes.tsx",
        lineNumber: 101,
        columnNumber: 5
    }, this);
}
_s(NotesWall, "DU+0iPdnmi3zqDV9eoqkfoAyFM8=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$measuring$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMeasuring"]
    ];
});
_c = NotesWall;
var _c;
__turbopack_context__.k.register(_c, "NotesWall");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/apps/terminal.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Terminal",
    ()=>Terminal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$open$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/desktop/open-context.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$measuring$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/desktop/measuring-context.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$eggs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/eggs.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$apps$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/apps.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$themes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/themes.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$eggs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/eggs.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/theme.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/audio.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
;
;
;
let seq = 0;
const line = (kind, text)=>({
        id: seq++,
        kind,
        text
    });
function Terminal() {
    _s();
    const measuring = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$measuring$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMeasuring"])();
    const open = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$open$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useOpenCard"])();
    const eggs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$eggs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["subscribeEggs"], __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$eggs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getEggsSnapshot"], __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$eggs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getEggsServerSnapshot"]);
    const [lines, setLines] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        "Terminal.useState": ()=>[
                line('dim', __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$eggs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["terminal"].boot)
            ]
    }["Terminal.useState"]);
    const [value, setValue] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const scroll = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const input = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    // finding it at all counts
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Terminal.useEffect": ()=>{
            if (!measuring) (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$eggs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findEgg"])('terminal');
        }
    }["Terminal.useEffect"], [
        measuring
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Terminal.useEffect": ()=>{
            if (scroll.current) scroll.current.scrollTop = scroll.current.scrollHeight;
        }
    }["Terminal.useEffect"], [
        lines
    ]);
    const run = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Terminal.useCallback[run]": (raw)=>{
            const cmd = raw.trim();
            const [head, ...rest] = cmd.split(/\s+/);
            const arg = rest.join(' ');
            const out = [
                line('in', `${__TURBOPACK__imported__module__$5b$project$5d2f$content$2f$eggs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["terminal"].prompt} ${cmd}`)
            ];
            switch(head.toLowerCase()){
                case '':
                    break;
                case 'help':
                    out.push(...__TURBOPACK__imported__module__$5b$project$5d2f$content$2f$eggs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["terminal"].help.map({
                        "Terminal.useCallback[run]": (h)=>line('out', h)
                    }["Terminal.useCallback[run]"]));
                    break;
                case 'whoami':
                    out.push(line('out', __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$eggs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["terminal"].whoami));
                    break;
                case 'ls':
                    out.push(line('out', __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$apps$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apps"].map({
                        "Terminal.useCallback[run]": (a)=>a.id
                    }["Terminal.useCallback[run]"]).join('  ')));
                    break;
                case 'open':
                    {
                        if (!arg) {
                            out.push(line('err', __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$eggs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["terminal"].openUsage));
                            break;
                        }
                        const target = __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$apps$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apps"].find({
                            "Terminal.useCallback[run].target": (a)=>a.id === arg.toLowerCase()
                        }["Terminal.useCallback[run].target"]);
                        if (!target) {
                            out.push(line('err', __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$eggs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["terminal"].openUnknown(arg)));
                            break;
                        }
                        out.push(line('dim', __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$eggs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["terminal"].opened(target.id)));
                        open(target.id);
                        break;
                    }
                case 'theme':
                    {
                        if (!arg) {
                            out.push(line('err', __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$eggs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["terminal"].themeUsage));
                            break;
                        }
                        if (arg.toLowerCase() === 'list') {
                            out.push(line('out', __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$themes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["themes"].map({
                                "Terminal.useCallback[run]": (t)=>t.id
                            }["Terminal.useCallback[run]"]).join('  ')));
                            break;
                        }
                        const found = __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$themes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["themes"].find({
                            "Terminal.useCallback[run].found": (t)=>t.id === arg.toLowerCase()
                        }["Terminal.useCallback[run].found"]);
                        if (!found) {
                            out.push(line('err', __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$eggs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["terminal"].themeUnknown(arg)));
                            break;
                        }
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setTheme"])(found.id);
                        out.push(line('dim', __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$eggs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["terminal"].themeSet(found.id)));
                        break;
                    }
                case 'eggs':
                    {
                        const got = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$eggs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EGGS"].filter({
                            "Terminal.useCallback[run].got": (e)=>eggs.includes(e.id)
                        }["Terminal.useCallback[run].got"]);
                        if (!got.length) {
                            out.push(line('dim', __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$eggs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["terminal"].eggsNone));
                            break;
                        }
                        out.push(...__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$eggs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EGGS"].map({
                            "Terminal.useCallback[run]": (e)=>eggs.includes(e.id) ? line('out', `[x] ${e.label}`) : line('dim', `[ ] ${e.hint}`)
                        }["Terminal.useCallback[run]"]));
                        break;
                    }
                // the oldest easter egg in software, and it does exactly as much here as it did there
                case 'xyzzy':
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$eggs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findEgg"])('xyzzy');
                    out.push(line('out', __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$eggs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["terminal"].xyzzy));
                    break;
                case 'sudo':
                    out.push(line('err', __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$eggs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["terminal"].sudo));
                    break;
                case 'clear':
                    setLines([]);
                    setValue('');
                    return;
                default:
                    out.push(line('err', __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$eggs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["terminal"].unknown(head)));
            }
            setLines({
                "Terminal.useCallback[run]": (prev)=>[
                        ...prev,
                        ...out
                    ]
            }["Terminal.useCallback[run]"]);
            setValue('');
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["play"])('tick');
        }
    }["Terminal.useCallback[run]"], [
        open,
        eggs
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-keys": true,
        tabIndex: -1,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "term",
            ref: scroll,
            onClick: ()=>input.current?.focus(),
            children: [
                lines.map((l)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "term__l",
                        "data-k": l.kind === 'out' ? undefined : l.kind,
                        children: l.text
                    }, l.id, false, {
                        fileName: "[project]/components/apps/terminal.tsx",
                        lineNumber: 152,
                        columnNumber: 11
                    }, this)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "term__p",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$eggs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["terminal"].prompt
                        }, void 0, false, {
                            fileName: "[project]/components/apps/terminal.tsx",
                            lineNumber: 157,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                            ref: input,
                            name: "command",
                            value: value,
                            spellCheck: false,
                            autoComplete: "off",
                            "aria-label": "terminal command",
                            onChange: (e)=>setValue(e.target.value),
                            onKeyDown: (e)=>{
                                if (e.key === 'Enter') {
                                    e.preventDefault();
                                    run(value);
                                }
                            }
                        }, void 0, false, {
                            fileName: "[project]/components/apps/terminal.tsx",
                            lineNumber: 158,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/apps/terminal.tsx",
                    lineNumber: 156,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/apps/terminal.tsx",
            lineNumber: 150,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/apps/terminal.tsx",
        lineNumber: 149,
        columnNumber: 5
    }, this);
}
_s(Terminal, "E79Q8wbzxtzxKsYWg6YqQkLTWcg=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$measuring$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMeasuring"],
        __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$open$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useOpenCard"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"]
    ];
});
_c = Terminal;
var _c;
__turbopack_context__.k.register(_c, "Terminal");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/apps/theme-picker.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ThemePicker",
    ()=>ThemePicker
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$themes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/themes.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/audio.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/theme.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
function ThemePicker() {
    _s();
    const active = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["subscribeTheme"], __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getThemeSnapshot"], __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getThemeServerSnapshot"]);
    const group = (label, list)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: "theme-group",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                    children: [
                        label,
                        " ",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: list.length
                        }, void 0, false, {
                            fileName: "[project]/components/apps/theme-picker.tsx",
                            lineNumber: 28,
                            columnNumber: 17
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/apps/theme-picker.tsx",
                    lineNumber: 27,
                    columnNumber: 7
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "themes",
                    children: list.map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            className: "theme",
                            "aria-pressed": active === t.id,
                            onClick: ()=>{
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setTheme"])(t.id);
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["play"])('theme');
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "theme__chip",
                                    style: {
                                        background: t.tokens.canvas,
                                        borderColor: t.tokens.border
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "theme__bar",
                                            style: {
                                                background: t.tokens.accent
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/components/apps/theme-picker.tsx",
                                            lineNumber: 46,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "theme__bar theme__bar--thin",
                                            style: {
                                                background: t.tokens.ink
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/components/apps/theme-picker.tsx",
                                            lineNumber: 47,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "theme__bar theme__bar--thin",
                                            style: {
                                                background: t.tokens.inkSubtle
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/components/apps/theme-picker.tsx",
                                            lineNumber: 48,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/apps/theme-picker.tsx",
                                    lineNumber: 42,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "theme__name",
                                    children: t.label
                                }, void 0, false, {
                                    fileName: "[project]/components/apps/theme-picker.tsx",
                                    lineNumber: 53,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, t.id, true, {
                            fileName: "[project]/components/apps/theme-picker.tsx",
                            lineNumber: 32,
                            columnNumber: 11
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/components/apps/theme-picker.tsx",
                    lineNumber: 30,
                    columnNumber: 7
                }, this)
            ]
        }, label, true, {
            fileName: "[project]/components/apps/theme-picker.tsx",
            lineNumber: 26,
            columnNumber: 5
        }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            group('Light', __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$themes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["themes"].filter((t)=>!t.dark)),
            group('Dark', __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$themes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["themes"].filter((t)=>t.dark))
        ]
    }, void 0, true, {
        fileName: "[project]/components/apps/theme-picker.tsx",
        lineNumber: 61,
        columnNumber: 5
    }, this);
}
_s(ThemePicker, "AfRDRua2RR8ILPu9Yuzapx16dis=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"]
    ];
});
_c = ThemePicker;
var _c;
__turbopack_context__.k.register(_c, "ThemePicker");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/apps/visitors.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Visitors",
    ()=>Visitors
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$measuring$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/desktop/measuring-context.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$visitors$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/visitors.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$visits$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/visits.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
/**
 * Who else has been here.
 *
 * Two things shape this card. Its height is measured exactly once, from the skeleton, before any
 * data exists — so every part of it is a fixed shape: the chart is always `DAYS` bars whatever
 * the numbers, and the countries row scrolls sideways instead of wrapping to a second line. A
 * card that grew when the fetch landed would leave every layout downstream (collision
 * avoidance, fit-all, tidy) working from a stale box.
 *
 * And the numbers are deliberately shallow. The server counts distinct people into a
 * HyperLogLog and can't answer anything finer than "how many" — so the personal line at the
 * bottom is counted in localStorage instead, and says so.
 */ /** Kept in step with `VISITOR_DAYS` in lib/store.ts, which is server-only and can't be imported. */ const DAYS = 14;
const ORDINAL = new Intl.PluralRules('en', {
    type: 'ordinal'
});
function nth(n) {
    const rules = __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$visitors$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["visitors"].ordinals;
    return `${n}${rules[ORDINAL.select(n)] ?? rules.other}`;
}
/**
 * `IN` → `India`, via the browser's own region table rather than a shipped list of 250 names.
 * Undefined until first use, then either the formatter or null if the engine lacks it.
 */ let regions;
function countryName(code) {
    if (regions === undefined) {
        try {
            regions = new Intl.DisplayNames([
                'en'
            ], {
                type: 'region'
            });
        } catch  {
            regions = null;
        }
    }
    try {
        return regions?.of(code) ?? code;
    } catch  {
        // `of` throws on anything that isn't a well-formed region code
        return code;
    }
}
/** Day-granularity relative time for the "you" line, which never needs to say "3 minutes ago". */ function agoLabel(at) {
    const days = Math.floor((Date.now() - at) / 86_400_000);
    if (days <= 0) return __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$visitors$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["visitors"].ago.today;
    if (days === 1) return __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$visitors$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["visitors"].ago.yesterday;
    if (days < 14) return __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$visitors$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["visitors"].ago.days.replace('{n}', String(days));
    if (days < 60) return __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$visitors$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["visitors"].ago.weeks.replace('{n}', String(Math.round(days / 7)));
    return __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$visitors$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["visitors"].ago.months.replace('{n}', String(Math.round(days / 30)));
}
function Empty() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "vis__empty",
        children: [
            __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$visitors$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["visitors"].empty,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                children: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$visitors$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["visitors"].emptyHint
            }, void 0, false, {
                fileName: "[project]/components/apps/visitors.tsx",
                lineNumber: 80,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/apps/visitors.tsx",
        lineNumber: 78,
        columnNumber: 5
    }, this);
}
_c = Empty;
/** The chart, sized against its own tallest day so a quiet fortnight still reads as a shape. */ function Chart({ daily, days }) {
    const peak = Math.max(1, ...daily);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "vis__chart",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "vis__bars",
                children: daily.map((n, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                        className: `vis__bar${n === 0 ? ' vis__bar--zero' : ''}${i === daily.length - 1 ? ' vis__bar--today' : ''}`,
                        style: {
                            height: n === 0 ? undefined : `${Math.max(4, n / peak * 100)}%`
                        },
                        title: days[i] ? `${n} on ${days[i]}` : undefined
                    }, days[i] ?? i, false, {
                        fileName: "[project]/components/apps/visitors.tsx",
                        lineNumber: 92,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/components/apps/visitors.tsx",
                lineNumber: 90,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "vis__axis",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$visitors$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["visitors"].chartStart.replace('{n}', String(daily.length))
                    }, void 0, false, {
                        fileName: "[project]/components/apps/visitors.tsx",
                        lineNumber: 103,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$visitors$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["visitors"].chartEnd
                    }, void 0, false, {
                        fileName: "[project]/components/apps/visitors.tsx",
                        lineNumber: 104,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/apps/visitors.tsx",
                lineNumber: 102,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/apps/visitors.tsx",
        lineNumber: 89,
        columnNumber: 5
    }, this);
}
_c1 = Chart;
function Visitors({ configured }) {
    _s();
    const measuring = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$measuring$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMeasuring"])();
    const [stats, setStats] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    /*
   * Read through useSyncExternalStore rather than copied into state in an effect, which would
   * cascade a render on every mount. `<VisitPing/>` is the only thing that ever writes this key
   * and it does so once, before this card can be opened, so the subscribe is a no-op.
   */ const raw = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"])({
        "Visitors.useSyncExternalStore[raw]": ()=>({
                "Visitors.useSyncExternalStore[raw]": ()=>{}
            })["Visitors.useSyncExternalStore[raw]"]
    }["Visitors.useSyncExternalStore[raw]"], __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$visits$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["visitsSnapshot"], {
        "Visitors.useSyncExternalStore[raw]": ()=>null
    }["Visitors.useSyncExternalStore[raw]"]);
    const own = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "Visitors.useMemo[own]": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$visits$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["parseVisits"])(raw)
    }["Visitors.useMemo[own]"], [
        raw
    ]);
    /*
   * Skipped while measuring, or every page load would issue this request twice — once from the
   * hidden rig, for a card nobody opened.
   */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Visitors.useEffect": ()=>{
            if (measuring || !configured) return;
            let alive = true;
            fetch('/api/visitors').then({
                "Visitors.useEffect": (r)=>r.json()
            }["Visitors.useEffect"]).then({
                "Visitors.useEffect": (d)=>alive && setStats(d)
            }["Visitors.useEffect"]).catch({
                "Visitors.useEffect": ()=>{
                /* leave the skeleton up rather than claiming zero visitors */ }
            }["Visitors.useEffect"]);
            return ({
                "Visitors.useEffect": ()=>{
                    alive = false;
                }
            })["Visitors.useEffect"];
        }
    }["Visitors.useEffect"], [
        measuring,
        configured
    ]);
    if (!configured || stats?.live === false) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "vis",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Empty, {}, void 0, false, {
                fileName: "[project]/components/apps/visitors.tsx",
                lineNumber: 147,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/apps/visitors.tsx",
            lineNumber: 146,
            columnNumber: 7
        }, this);
    }
    const loading = !stats;
    const daily = stats?.daily ?? Array(DAYS).fill(0);
    const days = stats?.days ?? [];
    const today = daily[daily.length - 1] ?? 0;
    const unique = stats?.unique ?? 0;
    const views = stats?.views ?? 0;
    /*
   * Split rather than replaced, so the count itself carries the emphasis — the same treatment
   * the contributions card gives its yearly total.
   */ const [ledeHead, ledeTail] = __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$visitors$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["visitors"].lede.split('{n}');
    const lede = loading || unique === 0 || unique === 1 ? null : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            ledeHead,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                children: unique.toLocaleString()
            }, void 0, false, {
                fileName: "[project]/components/apps/visitors.tsx",
                lineNumber: 168,
                columnNumber: 9
            }, this),
            ledeTail
        ]
    }, void 0, true, {
        fileName: "[project]/components/apps/visitors.tsx",
        lineNumber: 166,
        columnNumber: 7
    }, this);
    const ledeText = loading ? __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$visitors$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["visitors"].loading : unique === 0 ? __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$visitors$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["visitors"].ledeNone : unique === 1 ? __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$visitors$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["visitors"].ledeOne : null;
    const online = stats?.online ?? 0;
    const onlineLabel = online <= 1 ? __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$visitors$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["visitors"].onlineOne : __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$visitors$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["visitors"].online.replace('{n}', online.toLocaleString());
    const youLine = own && own.n > 1 ? __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$visitors$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["visitors"].you.replace('{nth}', nth(own.n)).replace('{ago}', agoLabel(own.first)) : __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$visitors$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["visitors"].youFirst;
    const countries = stats?.countries ?? [];
    const hidden = Math.max(0, (stats?.countryCount ?? 0) - countries.length);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "vis",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "vis__head",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "lede",
                                children: lede ?? ledeText
                            }, void 0, false, {
                                fileName: "[project]/components/apps/visitors.tsx",
                                lineNumber: 196,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: `vis__live${loading ? ' vis__ghost' : ''}`,
                                "aria-hidden": loading,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "vis__dot"
                                    }, void 0, false, {
                                        fileName: "[project]/components/apps/visitors.tsx",
                                        lineNumber: 203,
                                        columnNumber: 13
                                    }, this),
                                    loading ? '—' : onlineLabel
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/apps/visitors.tsx",
                                lineNumber: 202,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/apps/visitors.tsx",
                        lineNumber: 195,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Chart, {
                        daily: daily,
                        days: days
                    }, void 0, false, {
                        fileName: "[project]/components/apps/visitors.tsx",
                        lineNumber: 208,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "vis__geo",
                        children: [
                            countries.length === 0 ? /*
             * Holds the row open at exactly one chip's height while the fetch is in flight, and
             * on a host that sends no geo header at all. A hidden real chip rather than a pixel
             * value on the row: the height then follows the chip's own metrics instead of a
             * constant that goes stale the first time the type scale moves.
             */ /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "chip vis__ghost",
                                "aria-hidden": true,
                                children: " "
                            }, void 0, false, {
                                fileName: "[project]/components/apps/visitors.tsx",
                                lineNumber: 223,
                                columnNumber: 13
                            }, this) : countries.map((c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "chip",
                                    children: [
                                        countryName(c.code),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                            children: c.n.toLocaleString()
                                        }, void 0, false, {
                                            fileName: "[project]/components/apps/visitors.tsx",
                                            lineNumber: 230,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, c.code, true, {
                                    fileName: "[project]/components/apps/visitors.tsx",
                                    lineNumber: 228,
                                    columnNumber: 15
                                }, this)),
                            hidden > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "chip",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$visitors$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["visitors"].moreCountries.replace('{n}', String(hidden))
                            }, void 0, false, {
                                fileName: "[project]/components/apps/visitors.tsx",
                                lineNumber: 235,
                                columnNumber: 13
                            }, this) : null
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/apps/visitors.tsx",
                        lineNumber: 215,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/apps/visitors.tsx",
                lineNumber: 194,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "stats",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "stat",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: loading ? '—' : today.toLocaleString()
                            }, void 0, false, {
                                fileName: "[project]/components/apps/visitors.tsx",
                                lineNumber: 242,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$visitors$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["visitors"].stats.today
                            }, void 0, false, {
                                fileName: "[project]/components/apps/visitors.tsx",
                                lineNumber: 243,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/apps/visitors.tsx",
                        lineNumber: 241,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "stat",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: loading ? '—' : views.toLocaleString()
                            }, void 0, false, {
                                fileName: "[project]/components/apps/visitors.tsx",
                                lineNumber: 246,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$visitors$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["visitors"].stats.views
                            }, void 0, false, {
                                fileName: "[project]/components/apps/visitors.tsx",
                                lineNumber: 247,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/apps/visitors.tsx",
                        lineNumber: 245,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "stat",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: loading || unique === 0 ? '—' : (views / unique).toFixed(1)
                            }, void 0, false, {
                                fileName: "[project]/components/apps/visitors.tsx",
                                lineNumber: 250,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$visitors$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["visitors"].stats.perVisitor
                            }, void 0, false, {
                                fileName: "[project]/components/apps/visitors.tsx",
                                lineNumber: 251,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/apps/visitors.tsx",
                        lineNumber: 249,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "stat",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: loading ? '—' : (stats?.countryCount ?? 0).toLocaleString()
                            }, void 0, false, {
                                fileName: "[project]/components/apps/visitors.tsx",
                                lineNumber: 254,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$visitors$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["visitors"].stats.countries
                            }, void 0, false, {
                                fileName: "[project]/components/apps/visitors.tsx",
                                lineNumber: 255,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/apps/visitors.tsx",
                        lineNumber: 253,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/apps/visitors.tsx",
                lineNumber: 240,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "vis__you",
                children: youLine
            }, void 0, false, {
                fileName: "[project]/components/apps/visitors.tsx",
                lineNumber: 259,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/apps/visitors.tsx",
        lineNumber: 193,
        columnNumber: 5
    }, this);
}
_s(Visitors, "J2PAP8kFQa6LF7v22jB69coEAcY=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$measuring$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMeasuring"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"]
    ];
});
_c2 = Visitors;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "Empty");
__turbopack_context__.k.register(_c1, "Chart");
__turbopack_context__.k.register(_c2, "Visitors");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/desktop/app-icon.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AppIcon",
    ()=>AppIcon
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
;
/**
 * Dock and card-header icons.
 *
 * These replace the Unicode glyphs the prototype used (`◆ ▦ ⚙ ◑ ⌥`), which came from different
 * type designers at different optical weights and looked accidental next to real vendor logos.
 * One geometry for all of them: 24×24, 2px strokes, round joins, `currentColor`.
 */ const S = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round'
};
const ICONS = {
    // a cabinet with a joystick: the arcade
    arcade: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        ...S,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "4",
                y: "3",
                width: "16",
                height: "13",
                rx: "2"
            }, void 0, false, {
                fileName: "[project]/components/desktop/app-icon.tsx",
                lineNumber: 24,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M8 19h8M10 16v3M14 16v3"
            }, void 0, false, {
                fileName: "[project]/components/desktop/app-icon.tsx",
                lineNumber: 25,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "12",
                cy: "8",
                r: "1.6"
            }, void 0, false, {
                fileName: "[project]/components/desktop/app-icon.tsx",
                lineNumber: 26,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M12 9.6V12"
            }, void 0, false, {
                fileName: "[project]/components/desktop/app-icon.tsx",
                lineNumber: 27,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/components/desktop/app-icon.tsx",
        lineNumber: 23,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0)),
    // a pinned note: the notes wall
    notes: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        ...S,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M5 4h14v11l-4 5H5V4Z"
            }, void 0, false, {
                fileName: "[project]/components/desktop/app-icon.tsx",
                lineNumber: 33,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M19 15h-4v5"
            }, void 0, false, {
                fileName: "[project]/components/desktop/app-icon.tsx",
                lineNumber: 34,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M8.5 9h7M8.5 12.5h4"
            }, void 0, false, {
                fileName: "[project]/components/desktop/app-icon.tsx",
                lineNumber: 35,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/components/desktop/app-icon.tsx",
        lineNumber: 32,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0)),
    // a grid of squares: the contribution calendar
    graph: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        ...S,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "3",
                y: "4",
                width: "5",
                height: "5",
                rx: "1"
            }, void 0, false, {
                fileName: "[project]/components/desktop/app-icon.tsx",
                lineNumber: 41,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "10",
                y: "4",
                width: "5",
                height: "5",
                rx: "1"
            }, void 0, false, {
                fileName: "[project]/components/desktop/app-icon.tsx",
                lineNumber: 42,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "3",
                y: "11",
                width: "5",
                height: "5",
                rx: "1"
            }, void 0, false, {
                fileName: "[project]/components/desktop/app-icon.tsx",
                lineNumber: 43,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "17",
                y: "11",
                width: "4",
                height: "5",
                rx: "1"
            }, void 0, false, {
                fileName: "[project]/components/desktop/app-icon.tsx",
                lineNumber: 44,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "10",
                y: "11",
                width: "5",
                height: "5",
                rx: "1"
            }, void 0, false, {
                fileName: "[project]/components/desktop/app-icon.tsx",
                lineNumber: 45,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "3",
                y: "18",
                width: "12",
                height: "2.5",
                rx: "1"
            }, void 0, false, {
                fileName: "[project]/components/desktop/app-icon.tsx",
                lineNumber: 46,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/components/desktop/app-icon.tsx",
        lineNumber: 40,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0)),
    // pages with a pen line: everything written down — writing, archive, résumé
    words: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        ...S,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M7 3h7l4 4v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"
            }, void 0, false, {
                fileName: "[project]/components/desktop/app-icon.tsx",
                lineNumber: 52,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M14 3v4h4"
            }, void 0, false, {
                fileName: "[project]/components/desktop/app-icon.tsx",
                lineNumber: 53,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M8.5 12h7M8.5 15.5h4.5"
            }, void 0, false, {
                fileName: "[project]/components/desktop/app-icon.tsx",
                lineNumber: 54,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/components/desktop/app-icon.tsx",
        lineNumber: 51,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0)),
    // a pulse: the cards that change without anyone editing them
    live: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        ...S,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M3 12h4l2.5-6 4 12L16 12h5"
        }, void 0, false, {
            fileName: "[project]/components/desktop/app-icon.tsx",
            lineNumber: 60,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/components/desktop/app-icon.tsx",
        lineNumber: 59,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0)),
    // a clock: what is happening at the moment
    now: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        ...S,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "12",
                cy: "12",
                r: "8.5"
            }, void 0, false, {
                fileName: "[project]/components/desktop/app-icon.tsx",
                lineNumber: 66,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M12 7.5V12l3 2"
            }, void 0, false, {
                fileName: "[project]/components/desktop/app-icon.tsx",
                lineNumber: 67,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/components/desktop/app-icon.tsx",
        lineNumber: 65,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0)),
    // a pointer with motion trails: how to drive the thing
    tutorial: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        ...S,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M5.5 3.5 12 20l2.2-5.8L20 12 5.5 3.5Z"
            }, void 0, false, {
                fileName: "[project]/components/desktop/app-icon.tsx",
                lineNumber: 73,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M3.6 9.3 2 8.8M4.6 6.2 3.4 5M8.8 4.6 8.3 3"
            }, void 0, false, {
                fileName: "[project]/components/desktop/app-icon.tsx",
                lineNumber: 74,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/components/desktop/app-icon.tsx",
        lineNumber: 72,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0)),
    // rising bars: the visitor chart
    visitors: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        ...S,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M4 20V13.5M9.33 20V9M14.67 20v-8M20 20V4.5"
        }, void 0, false, {
            fileName: "[project]/components/desktop/app-icon.tsx",
            lineNumber: 80,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/components/desktop/app-icon.tsx",
        lineNumber: 79,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0)),
    // a person: about
    about: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        ...S,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "12",
                cy: "8",
                r: "3.5"
            }, void 0, false, {
                fileName: "[project]/components/desktop/app-icon.tsx",
                lineNumber: 86,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6"
            }, void 0, false, {
                fileName: "[project]/components/desktop/app-icon.tsx",
                lineNumber: 87,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/components/desktop/app-icon.tsx",
        lineNumber: 85,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0)),
    // stacked panels: selected work
    work: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        ...S,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "3",
                y: "8",
                width: "18",
                height: "12",
                rx: "2"
            }, void 0, false, {
                fileName: "[project]/components/desktop/app-icon.tsx",
                lineNumber: 93,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M7 8V5.5A1.5 1.5 0 0 1 8.5 4h7A1.5 1.5 0 0 1 17 5.5V8"
            }, void 0, false, {
                fileName: "[project]/components/desktop/app-icon.tsx",
                lineNumber: 94,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/components/desktop/app-icon.tsx",
        lineNumber: 92,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0)),
    // timeline: experience
    experience: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        ...S,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M6 4v16"
            }, void 0, false, {
                fileName: "[project]/components/desktop/app-icon.tsx",
                lineNumber: 100,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "6",
                cy: "8",
                r: "2"
            }, void 0, false, {
                fileName: "[project]/components/desktop/app-icon.tsx",
                lineNumber: 101,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "6",
                cy: "16",
                r: "2"
            }, void 0, false, {
                fileName: "[project]/components/desktop/app-icon.tsx",
                lineNumber: 102,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M11 8h8M11 16h6"
            }, void 0, false, {
                fileName: "[project]/components/desktop/app-icon.tsx",
                lineNumber: 103,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/components/desktop/app-icon.tsx",
        lineNumber: 99,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0)),
    // layers: the stack
    stack: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        ...S,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M12 3 3 7.5l9 4.5 9-4.5L12 3Z"
            }, void 0, false, {
                fileName: "[project]/components/desktop/app-icon.tsx",
                lineNumber: 109,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "m3 12.5 9 4.5 9-4.5"
            }, void 0, false, {
                fileName: "[project]/components/desktop/app-icon.tsx",
                lineNumber: 110,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "m3 17 9 4.5L21 17"
            }, void 0, false, {
                fileName: "[project]/components/desktop/app-icon.tsx",
                lineNumber: 111,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/components/desktop/app-icon.tsx",
        lineNumber: 108,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0)),
    // pen: writing
    writing: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        ...S,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M4 20h4L19.5 8.5a2.1 2.1 0 0 0-3-3L5 17v3Z"
            }, void 0, false, {
                fileName: "[project]/components/desktop/app-icon.tsx",
                lineNumber: 117,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M14.5 6.5l3 3"
            }, void 0, false, {
                fileName: "[project]/components/desktop/app-icon.tsx",
                lineNumber: 118,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/components/desktop/app-icon.tsx",
        lineNumber: 116,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0)),
    // document: résumé
    resume: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        ...S,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M6 3h8l4 4v14H6V3Z"
            }, void 0, false, {
                fileName: "[project]/components/desktop/app-icon.tsx",
                lineNumber: 124,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M14 3v4h4"
            }, void 0, false, {
                fileName: "[project]/components/desktop/app-icon.tsx",
                lineNumber: 125,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M9 12h6M9 16h6"
            }, void 0, false, {
                fileName: "[project]/components/desktop/app-icon.tsx",
                lineNumber: 126,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/components/desktop/app-icon.tsx",
        lineNumber: 123,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0)),
    // half-filled circle: themes
    themes: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        ...S,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "12",
                cy: "12",
                r: "8.5"
            }, void 0, false, {
                fileName: "[project]/components/desktop/app-icon.tsx",
                lineNumber: 132,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M12 3.5a8.5 8.5 0 0 1 0 17V3.5Z",
                fill: "currentColor",
                stroke: "none"
            }, void 0, false, {
                fileName: "[project]/components/desktop/app-icon.tsx",
                lineNumber: 133,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/components/desktop/app-icon.tsx",
        lineNumber: 131,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0)),
    // envelope: contact
    contact: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        ...S,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "3",
                y: "5",
                width: "18",
                height: "14",
                rx: "2"
            }, void 0, false, {
                fileName: "[project]/components/desktop/app-icon.tsx",
                lineNumber: 139,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "m3.5 7 8.5 6 8.5-6"
            }, void 0, false, {
                fileName: "[project]/components/desktop/app-icon.tsx",
                lineNumber: 140,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/components/desktop/app-icon.tsx",
        lineNumber: 138,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0)),
    // a box of kept things
    archive: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        ...S,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "3",
                y: "4",
                width: "18",
                height: "5",
                rx: "1.5"
            }, void 0, false, {
                fileName: "[project]/components/desktop/app-icon.tsx",
                lineNumber: 146,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M5 9v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9"
            }, void 0, false, {
                fileName: "[project]/components/desktop/app-icon.tsx",
                lineNumber: 147,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M10 13h4"
            }, void 0, false, {
                fileName: "[project]/components/desktop/app-icon.tsx",
                lineNumber: 148,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/components/desktop/app-icon.tsx",
        lineNumber: 145,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0)),
    // arrow out of a box: external links
    external: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        ...S,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M14 4h6v6"
            }, void 0, false, {
                fileName: "[project]/components/desktop/app-icon.tsx",
                lineNumber: 154,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M20 4 11 13"
            }, void 0, false, {
                fileName: "[project]/components/desktop/app-icon.tsx",
                lineNumber: 155,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"
            }, void 0, false, {
                fileName: "[project]/components/desktop/app-icon.tsx",
                lineNumber: 156,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/components/desktop/app-icon.tsx",
        lineNumber: 153,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0)),
    linkedin: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        fill: "currentColor",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M6.94 8.5v11.5H3.5V8.5h3.44Zm.23-3.35a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM20.5 14.2V20h-3.43v-5.4c0-1.36-.49-2.28-1.7-2.28-.93 0-1.48.62-1.72 1.22-.09.22-.11.52-.11.82V20H10.1s.05-10.42 0-11.5h3.44v1.63c.45-.7 1.27-1.7 3.1-1.7 2.26 0 3.96 1.48 3.96 4.66Z"
        }, void 0, false, {
            fileName: "[project]/components/desktop/app-icon.tsx",
            lineNumber: 161,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/components/desktop/app-icon.tsx",
        lineNumber: 160,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0)),
    // diamond: a single project
    project: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        ...S,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M12 3 21 12l-9 9-9-9 9-9Z"
        }, void 0, false, {
            fileName: "[project]/components/desktop/app-icon.tsx",
            lineNumber: 167,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/components/desktop/app-icon.tsx",
        lineNumber: 166,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0)),
    // framed picture: a screenshot card
    shot: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        ...S,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "3",
                y: "5",
                width: "18",
                height: "14",
                rx: "2"
            }, void 0, false, {
                fileName: "[project]/components/desktop/app-icon.tsx",
                lineNumber: 173,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "8.5",
                cy: "10",
                r: "1.5"
            }, void 0, false, {
                fileName: "[project]/components/desktop/app-icon.tsx",
                lineNumber: 174,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "m4 17 5-4.5 4.5 4 3-2.5L21 18"
            }, void 0, false, {
                fileName: "[project]/components/desktop/app-icon.tsx",
                lineNumber: 175,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/components/desktop/app-icon.tsx",
        lineNumber: 172,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0))
};
/** Real vendor marks stay as their shipped assets rather than being redrawn from memory. */ const ASSETS = {
    github: '/logos/github-original.svg'
};
function AppIcon({ name, size = 21 }) {
    const asset = ASSETS[name];
    if (asset) // eslint-disable-next-line @next/next/no-img-element -- fixed-size inline mark
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
        src: asset,
        alt: "",
        width: size,
        height: size,
        style: {
            display: 'block'
        }
    }, void 0, false, {
        fileName: "[project]/components/desktop/app-icon.tsx",
        lineNumber: 189,
        columnNumber: 12
    }, this);
    const icon = ICONS[name] ?? ICONS.external;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cloneElement"])(icon, {
        width: size,
        height: size,
        'aria-hidden': true
    });
}
_c = AppIcon;
var _c;
__turbopack_context__.k.register(_c, "AppIcon");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/desktop/arrange-menu.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ArrangeMenu",
    ()=>ArrangeMenu
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$canvas$2f$arrange$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/canvas/arrange.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
function ArrangeMenu({ onPick, onReset }) {
    _s();
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const wrap = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    // close on outside click or Escape, so it never strands itself over the canvas
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ArrangeMenu.useEffect": ()=>{
            if (!open) return;
            const away = {
                "ArrangeMenu.useEffect.away": (e)=>{
                    if (!wrap.current?.contains(e.target)) setOpen(false);
                }
            }["ArrangeMenu.useEffect.away"];
            const key = {
                "ArrangeMenu.useEffect.key": (e)=>{
                    if (e.key === 'Escape') setOpen(false);
                }
            }["ArrangeMenu.useEffect.key"];
            window.addEventListener('pointerdown', away);
            window.addEventListener('keydown', key);
            return ({
                "ArrangeMenu.useEffect": ()=>{
                    window.removeEventListener('pointerdown', away);
                    window.removeEventListener('keydown', key);
                }
            })["ArrangeMenu.useEffect"];
        }
    }["ArrangeMenu.useEffect"], [
        open
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "arrange",
        ref: wrap,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                "aria-expanded": open,
                "aria-haspopup": "menu",
                className: open ? 'on' : undefined,
                onClick: ()=>setOpen((o)=>!o),
                children: [
                    "Arrange ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        "aria-hidden": true,
                        children: "▾"
                    }, void 0, false, {
                        fileName: "[project]/components/desktop/arrange-menu.tsx",
                        lineNumber: 44,
                        columnNumber: 17
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/desktop/arrange-menu.tsx",
                lineNumber: 37,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "arrange__menu",
                role: "menu",
                "data-open": open || undefined,
                children: [
                    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$canvas$2f$arrange$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["arrangements"].map((a)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            role: "menuitem",
                            onClick: ()=>{
                                setOpen(false);
                                onPick(a.id);
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "arrange__label",
                                    children: a.label
                                }, void 0, false, {
                                    fileName: "[project]/components/desktop/arrange-menu.tsx",
                                    lineNumber: 57,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "arrange__hint",
                                    children: a.hint
                                }, void 0, false, {
                                    fileName: "[project]/components/desktop/arrange-menu.tsx",
                                    lineNumber: 58,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, a.id, true, {
                            fileName: "[project]/components/desktop/arrange-menu.tsx",
                            lineNumber: 48,
                            columnNumber: 13
                        }, this)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "arrange__reset",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            role: "menuitem",
                            onClick: ()=>{
                                setOpen(false);
                                onReset();
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "arrange__label",
                                    children: "Reset layout"
                                }, void 0, false, {
                                    fileName: "[project]/components/desktop/arrange-menu.tsx",
                                    lineNumber: 71,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "arrange__hint",
                                    children: "forget saved positions, deal again"
                                }, void 0, false, {
                                    fileName: "[project]/components/desktop/arrange-menu.tsx",
                                    lineNumber: 72,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/desktop/arrange-menu.tsx",
                            lineNumber: 63,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/desktop/arrange-menu.tsx",
                        lineNumber: 62,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/desktop/arrange-menu.tsx",
                lineNumber: 46,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/desktop/arrange-menu.tsx",
        lineNumber: 36,
        columnNumber: 5
    }, this);
}
_s(ArrangeMenu, "MSaZ7p3b/vgzzD1HUem9sU6gxkM=");
_c = ArrangeMenu;
var _c;
__turbopack_context__.k.register(_c, "ArrangeMenu");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/desktop/card.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Card",
    ()=>Card,
    "MAX_CARD_H",
    ()=>MAX_CARD_H
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$canvas$2f$use$2d$drag$2d$object$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/canvas/use-drag-object.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$app$2d$icon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/desktop/app-icon.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
const MAX_CARD_H = 640;
function Card({ def, x, y, z, focused, origin, closing, rotate, arranging, onMeasure, onMove, onRaise, onClose, onClosed, onFocusInto, toWorld, scale }) {
    _s();
    const el = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const head = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const body = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const played = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const tilt = rotate ?? def.rotate;
    // Height is measured, never declared. Every hand-picked height in the prototype was wrong
    // (one by 243px) because checking scrollHeight vs clientHeight detects overflow but is
    // structurally blind to slack.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"])({
        "Card.useLayoutEffect": ()=>{
            if (el.current) onMeasure(def.id, el.current.offsetHeight);
        }
    }["Card.useLayoutEffect"], [
        def.id,
        onMeasure
    ]);
    /*
   * `data-scrolls` marks a card whose body has more than it can show, which is the only card
   * where taking focus buys you anything. It drives the scroll mark in the title bar.
   *
   * Written straight to the DOM rather than held in state: this is a cosmetic hint that can
   * change on every resize, and a card re-render costs a re-measure. It is also allowed to go
   * momentarily stale — whether the wheel is actually handed over is measured live in
   * `use-canvas`, so nothing about the behaviour depends on this attribute being current.
   */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Card.useEffect": ()=>{
            const node = el.current;
            const inner = body.current;
            if (!node || !inner) return;
            const sync = {
                "Card.useEffect.sync": ()=>{
                    if (inner.scrollHeight > inner.clientHeight + 1) node.dataset.scrolls = 'true';
                    else delete node.dataset.scrolls;
                }
            }["Card.useEffect.sync"];
            sync();
            // the body's own box is pinned by the card's max-height, so its content is what changes size
            const ro = new ResizeObserver(sync);
            ro.observe(inner);
            for (const child of inner.children)ro.observe(child);
            return ({
                "Card.useEffect": ()=>ro.disconnect()
            })["Card.useEffect"];
        }
    }["Card.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$canvas$2f$use$2d$drag$2d$object$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useDragObject"])({
        nodeRef: el,
        handleRef: head,
        x,
        y,
        toWorld,
        onMove: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
            "Card.useDragObject.useCallback": (nx, ny)=>onMove(def.id, nx, ny)
        }["Card.useDragObject.useCallback"], [
            def.id,
            onMove
        ]),
        onRaise: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
            "Card.useDragObject.useCallback": ()=>onRaise(def.id)
        }["Card.useDragObject.useCallback"], [
            def.id,
            onRaise
        ]),
        onDoubleTap: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
            "Card.useDragObject.useCallback": ()=>onFocusInto(def.id)
        }["Card.useDragObject.useCallback"], [
            def.id,
            onFocusInto
        ]),
        disabled: def.pinned
    });
    /**
   * Transform that takes this card's screen rect onto `target`'s screen rect.
   *
   * The card sits inside `#world`, which is scaled, so a transform written here is applied in
   * LOCAL space and then multiplied by the camera scale. Screen-space deltas must therefore be
   * divided by that scale, or the card flies to the wrong place at any zoom but 100%. The size
   * ratio needs no correction — it's a ratio of two screen measurements, so the scale cancels.
   * Deltas are measured centre-to-centre because `transform-origin` is the centre.
   */ const morphTo = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Card.useCallback[morphTo]": (from, target)=>{
            const s = scale() || 1;
            const dx = (target.left + target.width / 2 - (from.left + from.width / 2)) / s;
            const dy = (target.top + target.height / 2 - (from.top + from.height / 2)) / s;
            return `translate(${dx}px,${dy}px) rotate(${tilt}deg) scale(${target.width / from.width},${target.height / from.height})`;
        }
    }["Card.useCallback[morphTo]"], [
        tilt,
        scale
    ]);
    /* --- open animation: grow out of the dock icon, or pop in place --- */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Card.useEffect": ()=>{
            const node = el.current;
            if (!node || played.current) return;
            played.current = true;
            if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
            const rect = node.getBoundingClientRect();
            if (origin && rect.width > 0) {
                node.animate([
                    {
                        transform: morphTo(rect, origin),
                        opacity: 0,
                        borderRadius: '23.5%'
                    },
                    {
                        transform: `rotate(${tilt}deg)`,
                        opacity: 1,
                        borderRadius: 'var(--radius-card)'
                    }
                ], {
                    duration: 340,
                    easing: 'cubic-bezier(.16,1,.3,1)'
                });
            } else {
                node.animate([
                    {
                        transform: `rotate(${tilt}deg) scale(.92)`,
                        opacity: 0
                    },
                    {
                        transform: `rotate(${tilt}deg) scale(1)`,
                        opacity: 1
                    }
                ], {
                    duration: 300,
                    easing: 'cubic-bezier(.16,1,.3,1)'
                });
            }
        }
    }["Card.useEffect"], [
        origin,
        tilt,
        morphTo
    ]);
    /*
   * Exit animation. The card can't just be dropped from state — unmounting it immediately is
   * what made closing feel abrupt. It shrinks back into its dock icon (or in place, for cards
   * with no dock home) and only then tells the parent to remove it.
   */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Card.useEffect": ()=>{
            if (!closing) return;
            const node = el.current;
            const finish = {
                "Card.useEffect.finish": ()=>onClosed(def.id)
            }["Card.useEffect.finish"];
            if (!node || matchMedia('(prefers-reduced-motion: reduce)').matches) {
                finish();
                return;
            }
            const from = node.getBoundingClientRect();
            const icon = document.querySelector(`[data-app-id="${def.id}"]`);
            const to = icon?.getBoundingClientRect();
            /*
     * `fill: 'forwards'` matters here. Without it the animation reverts to the element's own
     * styles the instant it finishes, so the card flashes back at full opacity for the frame or
     * two before React unmounts it — reading as a ghost of the card you just closed.
     */ const opts = {
                duration: to ? 300 : 220,
                easing: 'cubic-bezier(.16,1,.3,1)',
                fill: 'forwards'
            };
            const anim = to ? node.animate([
                {
                    transform: `rotate(${tilt}deg)`,
                    opacity: 1
                },
                {
                    transform: morphTo(from, to),
                    opacity: 0,
                    borderRadius: '23.5%'
                }
            ], opts) : node.animate([
                {
                    transform: `rotate(${tilt}deg) scale(1)`,
                    opacity: 1
                },
                {
                    transform: `rotate(${tilt}deg) scale(.9)`,
                    opacity: 0
                }
            ], opts);
            anim.onfinish = finish;
            anim.oncancel = finish;
        }
    }["Card.useEffect"], [
        closing,
        def.id,
        tilt,
        onClosed,
        morphTo
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: el,
        "data-obj": true,
        "data-card": true,
        "data-pinned": def.pinned || undefined,
        className: arranging ? 'card is-arranging' : 'card',
        style: {
            left: x,
            top: y,
            zIndex: z,
            width: def.width,
            maxHeight: MAX_CARD_H,
            transform: def.rotate ? `rotate(${tilt}deg)` : undefined,
            ['--c']: def.colour,
            ['--c-soft']: def.tint
        },
        "data-focused": focused || undefined,
        /*
       * Left button only. A middle press here is a pan that happens to start over this card —
       * it should move the world, not hand this card the scroll wheel it was not asked for.
       */ onPointerDownCapture: (e)=>{
            if (e.button === 0) onRaise(def.id);
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: head,
                className: "card__head",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "card__ico",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$app$2d$icon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AppIcon"], {
                            name: def.icon,
                            size: 15
                        }, void 0, false, {
                            fileName: "[project]/components/desktop/card.tsx",
                            lineNumber: 249,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/desktop/card.tsx",
                        lineNumber: 248,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "card__name",
                        children: def.label
                    }, void 0, false, {
                        fileName: "[project]/components/desktop/card.tsx",
                        lineNumber: 251,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "card__scroll",
                        "aria-hidden": true,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            viewBox: "0 0 24 24",
                            width: 13,
                            height: 13,
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: 2.4,
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M8 10l4-4 4 4M8 14l4 4 4-4"
                            }, void 0, false, {
                                fileName: "[project]/components/desktop/card.tsx",
                                lineNumber: 269,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/desktop/card.tsx",
                            lineNumber: 259,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/desktop/card.tsx",
                        lineNumber: 258,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "card__x",
                        "aria-label": `Close ${def.label}`,
                        onClick: (e)=>{
                            e.stopPropagation();
                            onClose(def.id);
                        }
                    }, void 0, false, {
                        fileName: "[project]/components/desktop/card.tsx",
                        lineNumber: 272,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/desktop/card.tsx",
                lineNumber: 247,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: body,
                className: "card__body",
                children: def.body
            }, void 0, false, {
                fileName: "[project]/components/desktop/card.tsx",
                lineNumber: 282,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/desktop/card.tsx",
        lineNumber: 222,
        columnNumber: 5
    }, this);
}
_s(Card, "23xdWeB1lKrygLvCKnAHIm8JTus=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$canvas$2f$use$2d$drag$2d$object$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useDragObject"]
    ];
});
_c = Card;
var _c;
__turbopack_context__.k.register(_c, "Card");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/desktop/coach.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "COACH_ARRANGE",
    ()=>COACH_ARRANGE,
    "COACH_TOUR",
    ()=>COACH_TOUR,
    "CoachTip",
    ()=>CoachTip,
    "CoachTour",
    ()=>CoachTour,
    "dismissCoach",
    ()=>dismissCoach,
    "useCoachDone",
    ()=>useCoachDone
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature();
'use client';
;
const COACH_TOUR = 'canvas.coach-tour';
const COACH_ARRANGE = 'canvas.coach-arrange';
const stores = new Map();
const caches = new Map();
const listeners = new Map();
function storeFor(key) {
    const existing = stores.get(key);
    if (existing) return existing;
    const set = new Set();
    listeners.set(key, set);
    const store = {
        subscribe: (fn)=>{
            set.add(fn);
            return ()=>set.delete(fn);
        },
        read: ()=>{
            const cached = caches.get(key);
            if (cached !== undefined) return cached;
            let off = false;
            if (typeof localStorage !== 'undefined') {
                try {
                    off = localStorage.getItem(key) === 'off';
                } catch  {
                    off = false;
                }
            }
            caches.set(key, off);
            return off;
        }
    };
    stores.set(key, store);
    return store;
}
function dismissCoach(key) {
    if (caches.get(key) === true) return;
    caches.set(key, true);
    try {
        localStorage.setItem(key, 'off');
    } catch  {
    // private mode: it stays hidden for this session, which is the whole ask
    }
    for (const fn of listeners.get(key) ?? [])fn();
}
function useCoachDone(key) {
    _s();
    const store = storeFor(key);
    // the server always renders it; the client hides it after hydration if it has been seen
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(store.subscribe, store.read, {
        "useCoachDone.useSyncExternalStore": ()=>false
    }["useCoachDone.useSyncExternalStore"]);
}
_s(useCoachDone, "FpwL93IKMLJZuQQXefVtWynbBPQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"]
    ];
});
/* ------------------------------------------------------------------- panel */ function Panel({ badge, title, children, onDismiss, dismissLabel, tail, foot }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
        id: "coach",
        "data-tail": tail || undefined,
        role: "note",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "coach__top",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "coach__badge",
                        children: badge
                    }, void 0, false, {
                        fileName: "[project]/components/desktop/coach.tsx",
                        lineNumber: 120,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "coach__skip",
                        onClick: onDismiss,
                        children: dismissLabel
                    }, void 0, false, {
                        fileName: "[project]/components/desktop/coach.tsx",
                        lineNumber: 121,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/desktop/coach.tsx",
                lineNumber: 119,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "coach__title",
                children: title
            }, void 0, false, {
                fileName: "[project]/components/desktop/coach.tsx",
                lineNumber: 125,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "coach__body",
                children: children
            }, void 0, false, {
                fileName: "[project]/components/desktop/coach.tsx",
                lineNumber: 126,
                columnNumber: 7
            }, this),
            foot
        ]
    }, void 0, true, {
        fileName: "[project]/components/desktop/coach.tsx",
        lineNumber: 118,
        columnNumber: 5
    }, this);
}
_c = Panel;
function CoachTour({ steps, nextLabel, doneLabel, skipLabel, stepLabel }) {
    _s1();
    const done = useCoachDone(COACH_TOUR);
    const [i, setI] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const finish = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CoachTour.useCallback[finish]": ()=>dismissCoach(COACH_TOUR)
    }["CoachTour.useCallback[finish]"], []);
    if (done || !steps.length) return null;
    const step = steps[Math.min(i, steps.length - 1)];
    const last = i >= steps.length - 1;
    const advance = ()=>setI((n)=>Math.min(n + 1, steps.length - 1));
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Panel, {
        badge: stepLabel(i + 1, steps.length),
        title: step.title,
        onDismiss: finish,
        dismissLabel: skipLabel,
        tail: step.tail,
        foot: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "coach__foot",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "coach__dots",
                    "aria-hidden": true,
                    children: steps.map((s, n)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                            className: n === i ? 'is-on' : undefined
                        }, s.title, false, {
                            fileName: "[project]/components/desktop/coach.tsx",
                            lineNumber: 180,
                            columnNumber: 15
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/components/desktop/coach.tsx",
                    lineNumber: 178,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    className: "coach__next",
                    onClick: last ? finish : advance,
                    children: last ? doneLabel : nextLabel
                }, void 0, false, {
                    fileName: "[project]/components/desktop/coach.tsx",
                    lineNumber: 183,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/desktop/coach.tsx",
            lineNumber: 177,
            columnNumber: 9
        }, this),
        children: step.body
    }, void 0, false, {
        fileName: "[project]/components/desktop/coach.tsx",
        lineNumber: 170,
        columnNumber: 5
    }, this);
}
_s1(CoachTour, "/5JfvaclxxhDFY4iaoKpshd3WtU=", false, function() {
    return [
        useCoachDone
    ];
});
_c1 = CoachTour;
function CoachTip({ storageKey, badge, title, children, dismissLabel }) {
    _s2();
    const done = useCoachDone(storageKey);
    const dismiss = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CoachTip.useCallback[dismiss]": ()=>dismissCoach(storageKey)
    }["CoachTip.useCallback[dismiss]"], [
        storageKey
    ]);
    if (done) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Panel, {
        badge: badge,
        title: title,
        onDismiss: dismiss,
        dismissLabel: dismissLabel,
        children: children
    }, void 0, false, {
        fileName: "[project]/components/desktop/coach.tsx",
        lineNumber: 212,
        columnNumber: 5
    }, this);
}
_s2(CoachTip, "zNFrSYUaW3mhI6TOxx73irRRFmE=", false, function() {
    return [
        useCoachDone
    ];
});
_c2 = CoachTip;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "Panel");
__turbopack_context__.k.register(_c1, "CoachTour");
__turbopack_context__.k.register(_c2, "CoachTip");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/desktop/command-palette.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CommandPalette",
    ()=>CommandPalette
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$apps$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/apps.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$themes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/themes.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$canvas$2f$arrange$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/canvas/arrange.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ambience$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/ambience.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/audio.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/theme.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
;
;
/**
 * Rank: a hit at the start of the label beats one at a word boundary, which beats one anywhere.
 * Deliberately not a fuzzy subsequence matcher — with short labels like "Work" and "Ring" that
 * produces confident nonsense, and typing two letters should not surface every card that
 * happens to contain them.
 */ function score(cmd, q) {
    if (!q) return 0;
    const label = cmd.label.toLowerCase();
    const hay = `${label} ${cmd.group.toLowerCase()} ${(cmd.keywords ?? '').toLowerCase()}`;
    if (label.startsWith(q)) return 100 - label.length;
    if (new RegExp(`\\b${q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`).test(label)) return 60;
    if (label.includes(q)) return 40;
    if (hay.includes(q)) return 20;
    return -1;
}
/*
 * The chips exist because a flat list of forty rows does not tell you what the palette is FOR.
 * Seven labels across the top answer that in one glance, and double as filters.
 */ const CHIPS = [
    'On the canvas',
    'Cards',
    'Canvas',
    'Arrange',
    'Theme',
    'Sound',
    'Elsewhere'
];
/** How many rows of each group to show before you have typed anything. */ const PREVIEW_PER_GROUP = 4;
function CommandPalette({ cards, dockIds, openIds, actions }) {
    _s();
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [query, setQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [cursor, setCursor] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [chip, setChip] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const inputRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const listRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const theme = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["subscribeTheme"], __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getThemeSnapshot"], __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getThemeServerSnapshot"]);
    const soundOn = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["subscribeSound"], __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getSoundSnapshot"], __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getSoundServerSnapshot"]);
    const amb = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ambience$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["subscribeAmbience"], __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ambience$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getAmbienceSnapshot"], __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ambience$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getAmbienceServerSnapshot"]);
    const dock = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "CommandPalette.useMemo[dock]": ()=>new Set(dockIds)
    }["CommandPalette.useMemo[dock]"], [
        dockIds
    ]);
    const commands = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "CommandPalette.useMemo[commands]": ()=>{
            const out = [];
            const byId = new Map(cards.map({
                "CommandPalette.useMemo[commands]": (c)=>[
                        c.id,
                        c
                    ]
            }["CommandPalette.useMemo[commands]"]));
            // 1. what's already on the canvas — the reason this exists
            for (const id of openIds){
                const def = byId.get(id);
                if (!def) continue;
                /*
       * Secret cards are skipped even when open. The deep-space card is pinned, so it is on the
       * canvas from the first paint whether or not anyone has been near it — listing it here
       * would offer a one-keystroke teleport to a card whose entire point is the journey.
       */ if (def.secret) continue;
                out.push({
                    id: `go:${id}`,
                    group: 'On the canvas',
                    chip: 'On the canvas',
                    label: def.label,
                    hint: 'jump to it',
                    keywords: 'go to find where locate reveal',
                    run: {
                        "CommandPalette.useMemo[commands]": ()=>actions.goTo(id)
                    }["CommandPalette.useMemo[commands]"]
                });
            }
            // 2. everything openable, detail cards included — those have no dock icon
            for (const def of cards){
                if (openIds.has(def.id)) continue;
                // an easter egg you can reach by typing its name here is not an easter egg
                if (def.secret) continue;
                const isDetail = !dock.has(def.id);
                out.push({
                    id: `open:${def.id}`,
                    group: isDetail ? 'Projects & details' : 'Cards',
                    chip: 'Cards',
                    label: def.label,
                    hint: isDetail ? 'open card' : undefined,
                    keywords: def.id.replace(/[:_-]/g, ' '),
                    run: {
                        "CommandPalette.useMemo[commands]": ()=>actions.open(def.id)
                    }["CommandPalette.useMemo[commands]"]
                });
            }
            // 3. close a specific card, useful when it is somewhere off-screen
            for (const id of openIds){
                const def = byId.get(id);
                if (!def) continue;
                // naming a secret card here would give it away just as readily as offering to open it
                if (def.secret) continue;
                out.push({
                    id: `close:${id}`,
                    group: 'Close',
                    chip: 'On the canvas',
                    label: `Close ${def.label}`,
                    keywords: 'dismiss hide remove',
                    run: {
                        "CommandPalette.useMemo[commands]": ()=>actions.close(id)
                    }["CommandPalette.useMemo[commands]"]
                });
            }
            out.push({
                id: 'c:fit',
                group: 'Canvas',
                chip: 'Canvas',
                label: 'Fit all',
                hint: 'frame everything',
                keywords: 'zoom show overview',
                run: actions.fitAll
            }, {
                id: 'c:min',
                group: 'Canvas',
                chip: 'Canvas',
                label: 'Minimise all',
                hint: 'clear the canvas',
                keywords: 'close hide empty',
                run: actions.minimiseAll
            }, {
                id: 'c:rand',
                group: 'Canvas',
                chip: 'Canvas',
                label: 'Random',
                hint: 'deal three cards',
                keywords: 'shuffle surprise',
                run: actions.randomise
            }, {
                id: 'c:reset',
                group: 'Canvas',
                chip: 'Canvas',
                label: 'Reset layout',
                hint: 'forget saved positions',
                keywords: 'clear session default',
                run: actions.resetLayout
            }, {
                id: 'c:in',
                group: 'Canvas',
                chip: 'Canvas',
                label: 'Zoom in',
                keywords: 'closer bigger',
                run: {
                    "CommandPalette.useMemo[commands]": ()=>actions.zoomBy(1.25)
                }["CommandPalette.useMemo[commands]"]
            }, {
                id: 'c:out',
                group: 'Canvas',
                chip: 'Canvas',
                label: 'Zoom out',
                keywords: 'further smaller',
                run: {
                    "CommandPalette.useMemo[commands]": ()=>actions.zoomBy(1 / 1.25)
                }["CommandPalette.useMemo[commands]"]
            });
            for (const a of __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$canvas$2f$arrange$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["arrangements"])out.push({
                id: `arr:${a.id}`,
                group: 'Arrange',
                chip: 'Arrange',
                label: a.label,
                hint: a.hint,
                keywords: 'arrange layout tidy organise',
                run: {
                    "CommandPalette.useMemo[commands]": ()=>actions.arrange(a.id)
                }["CommandPalette.useMemo[commands]"]
            });
            for (const t of __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$themes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["themes"])out.push({
                id: `theme:${t.id}`,
                group: 'Theme',
                chip: 'Theme',
                label: t.label,
                hint: t.id === theme ? 'current' : t.dark ? 'dark' : 'light',
                keywords: `theme colour color ${t.dark ? 'dark' : 'light'}`,
                run: {
                    "CommandPalette.useMemo[commands]": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setTheme"])(t.id)
                }["CommandPalette.useMemo[commands]"]
            });
            out.push({
                id: 'snd:ui',
                group: 'Sound',
                chip: 'Sound',
                label: soundOn ? 'Turn interface sounds off' : 'Turn interface sounds on',
                keywords: 'audio mute lofi clicks',
                run: {
                    "CommandPalette.useMemo[commands]": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setSoundOn"])(!soundOn)
                }["CommandPalette.useMemo[commands]"]
            });
            out.push({
                id: 'snd:amb',
                group: 'Sound',
                chip: 'Sound',
                label: amb.playing || amb.loading ? 'Stop ambience' : 'Play ambience',
                hint: amb.station.label,
                keywords: 'music radio lofi beats',
                run: {
                    "CommandPalette.useMemo[commands]": ()=>amb.playing || amb.loading ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ambience$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["stopAmbience"])() : void (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ambience$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["playAmbience"])(amb.station)
                }["CommandPalette.useMemo[commands]"]
            });
            /* Stations sit under the Sound header rather than a second one of their own: the toggles and
       the stations are one control surface, and each station's blurb already identifies it. */ for (const s of __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ambience$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STATIONS"])out.push({
                id: `st:${s.id}`,
                group: 'Sound',
                chip: 'Sound',
                label: s.label,
                hint: s.blurb,
                keywords: 'station radio music play',
                run: {
                    "CommandPalette.useMemo[commands]": ()=>void (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ambience$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["playAmbience"])(s)
                }["CommandPalette.useMemo[commands]"]
            });
            /*
     * `ext:`, not `go:` — `go:` is taken by the jump-to-card rows, which are keyed off card ids,
     * and there is a card called `resume`. Sharing the prefix produced two rows keyed `go:resume`
     * whenever that card was open, which React reports as a duplicate key.
     */ out.push({
                id: 'ext:site',
                group: 'Elsewhere',
                chip: 'Elsewhere',
                label: 'Open the site',
                hint: '/',
                keywords: 'cv resume print pdf page scrolling',
                run: {
                    "CommandPalette.useMemo[commands]": ()=>router.push('/')
                }["CommandPalette.useMemo[commands]"]
            });
            for (const { id, label, href } of __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$apps$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["externalApps"]){
                if (!href) continue;
                out.push({
                    id: `ext:${id}`,
                    group: 'Elsewhere',
                    chip: 'Elsewhere',
                    label,
                    keywords: id === 'github' ? 'code repo profile' : 'profile work',
                    run: {
                        "CommandPalette.useMemo[commands]": ()=>window.open(href, '_blank', 'noopener,noreferrer')
                    }["CommandPalette.useMemo[commands]"]
                });
            }
            return out;
        }
    }["CommandPalette.useMemo[commands]"], [
        cards,
        openIds,
        dock,
        actions,
        theme,
        soundOn,
        amb,
        router
    ]);
    const results = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "CommandPalette.useMemo[results]": ()=>{
            const q = query.trim().toLowerCase();
            const pool = chip ? commands.filter({
                "CommandPalette.useMemo[results]": (c)=>c.chip === chip
            }["CommandPalette.useMemo[results]"]) : commands;
            if (q) {
                return pool.map({
                    "CommandPalette.useMemo[results]": (c)=>({
                            c,
                            s: score(c, q)
                        })
                }["CommandPalette.useMemo[results]"]).filter({
                    "CommandPalette.useMemo[results]": (r)=>r.s >= 0
                }["CommandPalette.useMemo[results]"]).sort({
                    "CommandPalette.useMemo[results]": (a, b)=>b.s - a.s
                }["CommandPalette.useMemo[results]"]).slice(0, 40).map({
                    "CommandPalette.useMemo[results]": (r)=>r.c
                }["CommandPalette.useMemo[results]"]);
            }
            /*
     * Nothing typed: show a few of every group rather than forty rows of one. A capped preview
     * per group is what makes the range of the palette visible instead of burying Theme and
     * Sound under whatever happens to be open.
     */ const order = chip ? [
                chip
            ] : [
                ...CHIPS
            ];
            const out = [];
            for (const g of order){
                const rows = pool.filter({
                    "CommandPalette.useMemo[results].rows": (c)=>c.chip === g && c.group !== 'Close'
                }["CommandPalette.useMemo[results].rows"]);
                out.push(...chip ? rows : rows.slice(0, PREVIEW_PER_GROUP));
            }
            return out;
        }
    }["CommandPalette.useMemo[results]"], [
        commands,
        query,
        chip
    ]);
    /* --- open / close --- */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CommandPalette.useEffect": ()=>{
            const onKey = {
                "CommandPalette.useEffect.onKey": (e)=>{
                    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
                        e.preventDefault();
                        setOpen({
                            "CommandPalette.useEffect.onKey": (o)=>!o
                        }["CommandPalette.useEffect.onKey"]);
                        setQuery('');
                        setCursor(0);
                        setChip(null);
                    }
                }
            }["CommandPalette.useEffect.onKey"];
            window.addEventListener('keydown', onKey);
            return ({
                "CommandPalette.useEffect": ()=>window.removeEventListener('keydown', onKey)
            })["CommandPalette.useEffect"];
        }
    }["CommandPalette.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CommandPalette.useEffect": ()=>{
            if (open) inputRef.current?.focus();
        }
    }["CommandPalette.useEffect"], [
        open
    ]);
    // keep the highlighted row in view as you arrow through a long list
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CommandPalette.useEffect": ()=>{
            listRef.current?.querySelector('[data-active]')?.scrollIntoView({
                block: 'nearest'
            });
        }
    }["CommandPalette.useEffect"], [
        cursor,
        query
    ]);
    const runAt = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CommandPalette.useCallback[runAt]": (i)=>{
            const cmd = results[i];
            if (!cmd) return;
            setOpen(false);
            setQuery('');
            cmd.run();
        }
    }["CommandPalette.useCallback[runAt]"], [
        results
    ]);
    const onInputKey = (e)=>{
        if (e.key === 'Escape') {
            e.stopPropagation();
            setOpen(false);
            return;
        }
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setCursor((c)=>Math.min(results.length - 1, c + 1));
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setCursor((c)=>Math.max(0, c - 1));
        } else if (e.key === 'Enter') {
            e.preventDefault();
            runAt(cursor);
        }
    };
    if (!open) return null;
    let lastGroup = '';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "cmdk",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": "Command palette",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "cmdk__scrim",
                "aria-label": "Close",
                onClick: ()=>setOpen(false)
            }, void 0, false, {
                fileName: "[project]/components/desktop/command-palette.tsx",
                lineNumber: 351,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "cmdk__panel",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        ref: inputRef,
                        className: "cmdk__input",
                        placeholder: "Jump to a card, switch theme, run a command…",
                        value: query,
                        role: "combobox",
                        "aria-expanded": true,
                        "aria-controls": "cmdk-list",
                        "aria-autocomplete": "list",
                        onChange: (e)=>{
                            setQuery(e.target.value);
                            setCursor(0);
                        },
                        onKeyDown: onInputKey
                    }, void 0, false, {
                        fileName: "[project]/components/desktop/command-palette.tsx",
                        lineNumber: 353,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "cmdk__chips",
                        role: "tablist",
                        "aria-label": "Filter commands",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                role: "tab",
                                "aria-selected": chip === null,
                                className: "cmdk__chip",
                                onClick: ()=>{
                                    setChip(null);
                                    setCursor(0);
                                },
                                children: "All"
                            }, void 0, false, {
                                fileName: "[project]/components/desktop/command-palette.tsx",
                                lineNumber: 369,
                                columnNumber: 11
                            }, this),
                            CHIPS.map((c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": chip === c,
                                    className: "cmdk__chip",
                                    onClick: ()=>{
                                        setChip((v)=>v === c ? null : c);
                                        setCursor(0);
                                    },
                                    children: c
                                }, c, false, {
                                    fileName: "[project]/components/desktop/command-palette.tsx",
                                    lineNumber: 382,
                                    columnNumber: 13
                                }, this))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/desktop/command-palette.tsx",
                        lineNumber: 368,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "cmdk__list",
                        id: "cmdk-list",
                        role: "listbox",
                        ref: listRef,
                        children: results.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "cmdk__empty",
                            children: [
                                "Nothing matches “",
                                query,
                                "”"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/desktop/command-palette.tsx",
                            lineNumber: 399,
                            columnNumber: 13
                        }, this) : results.map((c, i)=>{
                            const header = c.group !== lastGroup ? c.group : null;
                            lastGroup = c.group;
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    header ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "cmdk__group",
                                        children: header
                                    }, void 0, false, {
                                        fileName: "[project]/components/desktop/command-palette.tsx",
                                        lineNumber: 406,
                                        columnNumber: 29
                                    }, this) : null,
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        role: "option",
                                        "aria-selected": i === cursor,
                                        "data-active": i === cursor || undefined,
                                        className: "cmdk__row",
                                        onMouseMove: ()=>setCursor(i),
                                        onClick: ()=>runAt(i),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "cmdk__label",
                                                children: c.label
                                            }, void 0, false, {
                                                fileName: "[project]/components/desktop/command-palette.tsx",
                                                lineNumber: 416,
                                                columnNumber: 21
                                            }, this),
                                            c.hint ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "cmdk__hint",
                                                children: c.hint
                                            }, void 0, false, {
                                                fileName: "[project]/components/desktop/command-palette.tsx",
                                                lineNumber: 417,
                                                columnNumber: 31
                                            }, this) : null
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/desktop/command-palette.tsx",
                                        lineNumber: 407,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, c.id, true, {
                                fileName: "[project]/components/desktop/command-palette.tsx",
                                lineNumber: 405,
                                columnNumber: 17
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/components/desktop/command-palette.tsx",
                        lineNumber: 397,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "cmdk__foot",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("kbd", {
                                        children: "↑"
                                    }, void 0, false, {
                                        fileName: "[project]/components/desktop/command-palette.tsx",
                                        lineNumber: 425,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("kbd", {
                                        children: "↓"
                                    }, void 0, false, {
                                        fileName: "[project]/components/desktop/command-palette.tsx",
                                        lineNumber: 425,
                                        columnNumber: 29
                                    }, this),
                                    " move"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/desktop/command-palette.tsx",
                                lineNumber: 425,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("kbd", {
                                        children: "↵"
                                    }, void 0, false, {
                                        fileName: "[project]/components/desktop/command-palette.tsx",
                                        lineNumber: 426,
                                        columnNumber: 17
                                    }, this),
                                    " run"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/desktop/command-palette.tsx",
                                lineNumber: 426,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("kbd", {
                                        children: "esc"
                                    }, void 0, false, {
                                        fileName: "[project]/components/desktop/command-palette.tsx",
                                        lineNumber: 427,
                                        columnNumber: 17
                                    }, this),
                                    " close"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/desktop/command-palette.tsx",
                                lineNumber: 427,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/desktop/command-palette.tsx",
                        lineNumber: 424,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/desktop/command-palette.tsx",
                lineNumber: 352,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/desktop/command-palette.tsx",
        lineNumber: 350,
        columnNumber: 5
    }, this);
}
_s(CommandPalette, "9Z0U2bHdslckCurZ8JnY+n1Q4VU=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"]
    ];
});
_c = CommandPalette;
var _c;
__turbopack_context__.k.register(_c, "CommandPalette");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/desktop/cursor.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Cursor",
    ()=>Cursor
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
function Cursor() {
    _s();
    const dot = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Cursor.useEffect": ()=>{
            const el = dot.current;
            if (!el) return;
            if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
            let cx = window.innerWidth / 2;
            let cy = window.innerHeight / 2;
            let tx = cx;
            let ty = cy;
            const move = {
                "Cursor.useEffect.move": (e)=>{
                    if (e.pointerType === 'touch') return;
                    tx = e.clientX;
                    ty = e.clientY;
                    el.classList.add('on');
                    const t = e.target;
                    // form controls get the small dot too: the 22px ring hides the caret you're aiming at
                    const precise = t.closest('.card__x,.tool,.chip,.link,a,input,textarea');
                    const big = !precise && t.closest('.dock__item,.card__head,#hero,button');
                    el.classList.toggle('precise', !!precise);
                    el.classList.toggle('big', !!big);
                }
            }["Cursor.useEffect.move"];
            const leave = {
                "Cursor.useEffect.leave": ()=>el.classList.remove('on')
            }["Cursor.useEffect.leave"];
            window.addEventListener('pointermove', move);
            window.addEventListener('pointerleave', leave);
            let raf = 0;
            const frame = {
                "Cursor.useEffect.frame": ()=>{
                    cx += (tx - cx) * 0.35;
                    cy += (ty - cy) * 0.35;
                    el.style.transform = `translate(${cx}px,${cy}px) translate(-50%,-50%)`;
                    raf = requestAnimationFrame(frame);
                }
            }["Cursor.useEffect.frame"];
            raf = requestAnimationFrame(frame);
            return ({
                "Cursor.useEffect": ()=>{
                    window.removeEventListener('pointermove', move);
                    window.removeEventListener('pointerleave', leave);
                    cancelAnimationFrame(raf);
                }
            })["Cursor.useEffect"];
        }
    }["Cursor.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: dot,
        id: "cursor",
        "aria-hidden": true
    }, void 0, false, {
        fileName: "[project]/components/desktop/cursor.tsx",
        lineNumber: 57,
        columnNumber: 10
    }, this);
}
_s(Cursor, "oqSlB5aJsBQqOX9lKvVLCat7uh0=");
_c = Cursor;
var _c;
__turbopack_context__.k.register(_c, "Cursor");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/desktop/desk-only.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DeskOnly",
    ()=>DeskOnly
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/content/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$mobile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/mobile.ts [app-client] (ecmascript)");
;
;
;
;
function DeskOnly() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-scroll-page": true,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "deskonly",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "deskonly__eyebrow",
                    children: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$mobile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mobile"].heroNote
                }, void 0, false, {
                    fileName: "[project]/components/desktop/desk-only.tsx",
                    lineNumber: 27,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                    children: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$mobile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mobile"].onlyDesktopTitle
                }, void 0, false, {
                    fileName: "[project]/components/desktop/desk-only.tsx",
                    lineNumber: 28,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "deskonly__body",
                    children: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$mobile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mobile"].onlyDesktopBody
                }, void 0, false, {
                    fileName: "[project]/components/desktop/desk-only.tsx",
                    lineNumber: 29,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "deskonly__try",
                    children: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$mobile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mobile"].onlyDesktopTry
                }, void 0, false, {
                    fileName: "[project]/components/desktop/desk-only.tsx",
                    lineNumber: 30,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    className: "deskonly__back",
                    href: "/",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            "aria-hidden": true,
                            children: "←"
                        }, void 0, false, {
                            fileName: "[project]/components/desktop/desk-only.tsx",
                            lineNumber: 32,
                            columnNumber: 11
                        }, this),
                        " ",
                        __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$mobile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mobile"].onlyDesktopBack
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/desktop/desk-only.tsx",
                    lineNumber: 31,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/desktop/desk-only.tsx",
            lineNumber: 26,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/desktop/desk-only.tsx",
        lineNumber: 25,
        columnNumber: 5
    }, this);
}
_c = DeskOnly;
var _c;
__turbopack_context__.k.register(_c, "DeskOnly");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/desktop/desk-props.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DeskProps",
    ()=>DeskProps
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$props$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/props.ts [app-client] (ecmascript)");
;
;
/**
 * The notes left on the desk. Server-rendered, inert, and never in anyone's way.
 *
 * No `data-obj`, so the canvas treats a press on one as a press on the background and keeps
 * panning. No entry in `takenRects`, so a note never shifts where a card lands and never drags
 * the framing out when you fit everything.
 *
 * The pads keep their own colours on every theme, the way `apps.ts` keeps the per-card pastels:
 * a pad of notes does not restyle itself to match the desk it is lying on. The text is dark on
 * all four tints, so that holds in a dark room too.
 */ function Note({ p }) {
    const style = {
        left: p.x,
        top: p.y,
        ['--rot']: `${p.rotate ?? 0}deg`
    };
    if (p.glyph) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "prop prop--sticky prop--glyph",
            "data-tint": p.tint ?? 'yellow',
            style: style,
            "aria-hidden": true,
            children: p.glyph
        }, void 0, false, {
            fileName: "[project]/components/desktop/desk-props.tsx",
            lineNumber: 19,
            columnNumber: 7
        }, this);
    }
    const [label, body] = p.lines ?? [
        '',
        ''
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "prop prop--sticky",
        "data-tint": p.tint ?? 'yellow',
        style: style,
        "aria-hidden": true,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                children: label
            }, void 0, false, {
                fileName: "[project]/components/desktop/desk-props.tsx",
                lineNumber: 33,
                columnNumber: 7
            }, this),
            body
        ]
    }, void 0, true, {
        fileName: "[project]/components/desktop/desk-props.tsx",
        lineNumber: 32,
        columnNumber: 5
    }, this);
}
_c = Note;
function DeskProps() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$props$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["props"].map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Note, {
                p: p
            }, p.id, false, {
                fileName: "[project]/components/desktop/desk-props.tsx",
                lineNumber: 43,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/components/desktop/desk-props.tsx",
        lineNumber: 41,
        columnNumber: 5
    }, this);
}
_c1 = DeskProps;
var _c, _c1;
__turbopack_context__.k.register(_c, "Note");
__turbopack_context__.k.register(_c1, "DeskProps");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/desktop/desktop.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Desktop",
    ()=>Desktop
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$canvas$2f$geometry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/canvas/geometry.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$canvas$2f$arrange$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/canvas/arrange.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$deep$2d$link$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/deep-link.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$opens$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/opens.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$canvas$2f$session$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/canvas/session.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$canvas$2f$use$2d$canvas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/canvas/use-canvas.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$use$2d$mobile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/use-mobile.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$canvas$2f$use$2d$drag$2d$object$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/canvas/use-drag-object.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ambience$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/ambience.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/audio.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$eggs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/eggs.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$themes$2d$seen$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/themes-seen.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/theme.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/content/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$site$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/site.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$tutorial$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/tutorial.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/desktop/card.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$desk$2d$only$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/desktop/desk-only.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$desk$2d$props$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/desktop/desk-props.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$cursor$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/desktop/cursor.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$arrange$2d$menu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/desktop/arrange-menu.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$goto$2d$menu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/desktop/goto-menu.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$theme$2d$menu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/desktop/theme-menu.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$sound$2d$menu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/desktop/sound-menu.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$dock$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/desktop/dock.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$measure$2d$rig$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/desktop/measure-rig.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$coach$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/desktop/coach.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$command$2d$palette$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/desktop/command-palette.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$open$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/desktop/open-context.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
const HERO = '__hero';
/** The code. Compared case-insensitively so caps lock doesn't ruin it. */ const KONAMI = [
    'ArrowUp',
    'ArrowUp',
    'ArrowDown',
    'ArrowDown',
    'ArrowLeft',
    'ArrowRight',
    'ArrowLeft',
    'ArrowRight',
    'b',
    'a'
];
function Desktop(props) {
    _s();
    const mobile = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$use$2d$mobile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useIsMobile"])();
    /*
   * A phone gets a notice and nothing else — see components/desktop/desk-only.tsx for why the
   * résumé-first landing and the cut-down touch shell both went away.
   */ if (mobile) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$desk$2d$only$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DeskOnly"], {}, void 0, false, {
        fileName: "[project]/components/desktop/desktop.tsx",
        lineNumber: 95,
        columnNumber: 22
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CanvasDesktop, {
        ...props
    }, void 0, false, {
        fileName: "[project]/components/desktop/desktop.tsx",
        lineNumber: 97,
        columnNumber: 10
    }, this);
}
_s(Desktop, "WWlzKR670bRHBMS18KVR/PDjKeQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$use$2d$mobile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useIsMobile"]
    ];
});
_c = Desktop;
/*
 * The konami detector, the pinned-card handling and the arcade's keyboard guard all live in this
 * shell rather than in `Desktop` above: they are canvas concerns, and the mobile shell has no
 * camera to hijack or arrangement to run.
 */ /** How long the canvas has to sit untouched before it notices. Three minutes, not a nap. */ const IDLE_MS = 180_000;
function CanvasDesktop({ cards, dock, dockEntries, externals, bootIds, hero, heroWidth }) {
    _s1();
    const viewportRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const worldRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const gridRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    /** Last whole percent painted into the zoom readout, so an unchanged one is not rewritten. */ const shownZoom = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(-1);
    const heroRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const zoomRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const byId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(new Map(cards.map({
        "CanvasDesktop.useRef[byId]": (c)=>[
                c.id,
                c
            ]
    }["CanvasDesktop.useRef[byId]"])));
    const heights = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(new Map());
    const zTop = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(10);
    /** Latest `placed`, readable from callbacks that must not re-create on every position change. */ const placedRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])({});
    const heroPosRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])({
        x: 0,
        y: 0
    });
    const timers = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const [placed, setPlaced] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    const [measured, setMeasured] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    /** Cards playing their exit animation. They stay mounted until it finishes. */ const [closing, setClosing] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(new Set());
    const [heroPos, setHeroPos] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        x: -heroWidth / 2,
        y: -150
    });
    /** True only while an arrangement animates, so the CSS transition can't fight dragging. */ const [arranging, setArranging] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [focused, setFocused] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [ready, setReady] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CanvasDesktop.useEffect": ()=>{
            placedRef.current = placed;
        }
    }["CanvasDesktop.useEffect"], [
        placed
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CanvasDesktop.useEffect": ()=>{
            heroPosRef.current = heroPos;
        }
    }["CanvasDesktop.useEffect"], [
        heroPos
    ]);
    // staggered actions schedule timeouts; drop them if the component goes away mid-sequence
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CanvasDesktop.useEffect": ()=>({
                "CanvasDesktop.useEffect": ()=>timers.current.forEach(clearTimeout)
            })["CanvasDesktop.useEffect"]
    }["CanvasDesktop.useEffect"], []);
    // if ambience was playing last visit, start it again at the first gesture
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CanvasDesktop.useEffect": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ambience$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resumeAmbienceOnFirstGesture"])()
    }["CanvasDesktop.useEffect"], []);
    /*
   * The theme tally, subscribed once rather than wired into each of the four places that can
   * set one — the menu, the palette, the Themes card and the terminal. Subscribing catches all
   * of them, and anything added later, for free.
   */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CanvasDesktop.useEffect": ()=>{
            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$themes$2d$seen$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["seeTheme"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getThemeSnapshot"])())) (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$eggs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findEgg"])('chameleon');
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["subscribeTheme"])({
                "CanvasDesktop.useEffect": ()=>{
                    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$themes$2d$seen$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["seeTheme"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getThemeSnapshot"])())) (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$eggs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findEgg"])('chameleon');
                }
            }["CanvasDesktop.useEffect"]);
        }
    }["CanvasDesktop.useEffect"], []);
    /*
   * Left alone long enough to notice. Every real input restarts the clock, so this only fires
   * for someone who genuinely wandered off with the tab open — which is the joke.
   */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CanvasDesktop.useEffect": ()=>{
            let timer = 0;
            const arm = {
                "CanvasDesktop.useEffect.arm": ()=>{
                    window.clearTimeout(timer);
                    timer = window.setTimeout({
                        "CanvasDesktop.useEffect.arm": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$eggs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findEgg"])('still-here')
                    }["CanvasDesktop.useEffect.arm"], IDLE_MS);
                }
            }["CanvasDesktop.useEffect.arm"];
            const events = [
                'pointerdown',
                'pointermove',
                'wheel',
                'keydown'
            ];
            for (const e of events)window.addEventListener(e, arm, {
                passive: true
            });
            arm();
            return ({
                "CanvasDesktop.useEffect": ()=>{
                    window.clearTimeout(timer);
                    for (const e of events)window.removeEventListener(e, arm);
                }
            })["CanvasDesktop.useEffect"];
        }
    }["CanvasDesktop.useEffect"], []);
    const canvas = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$canvas$2f$use$2d$canvas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCanvas"])({
        viewportRef,
        worldRef,
        gridRef,
        /*
     * The readout is written only when the number on it actually changes.
     *
     * The eased zoom moves the scale every frame, but it crosses a whole percent far less
     * often — and writing the same string back into a text node still dirties it, which costs a
     * layout on a `position: fixed` element in the middle of the zoom it is reporting on.
     */ onScale: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
            "CanvasDesktop.useCanvas[canvas]": (s)=>{
                /*
       * The ceiling is tested before the readout's early return, not after.
       *
       * The readout skips frames where the rounded percent has not moved, and the last stretch
       * of an eased zoom lives entirely inside one of those: 1.996 already reads "200%", so the
       * frame that actually lands on 2.0 would have returned before ever reaching this. Nobody
       * presses right up against the glass by accident, so it is worth noticing when they do.
       */ if (s >= __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$canvas$2f$geometry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MAX_SCALE"]) (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$eggs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findEgg"])('nose-to-glass');
                const pct = Math.round(s * 100);
                if (pct === shownZoom.current) return;
                shownZoom.current = pct;
                if (zoomRef.current) zoomRef.current.textContent = `${pct}%`;
            }
        }["CanvasDesktop.useCanvas[canvas]"], [])
    });
    /** Stable getter for the live camera scale, so Card's callbacks don't churn. */ const scaleOf = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CanvasDesktop.useCallback[scaleOf]": ()=>canvas.get().s
    }["CanvasDesktop.useCallback[scaleOf]"], [
        canvas
    ]);
    const camBefore = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    /** Rolling buffer of the last few keys, for the konami detector. */ const konami = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    /** Which arrangements have been run this session, for the "tried every arrangement" egg. */ const ranArrangements = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(new Set());
    const focusedOn = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    /* --- geometry helpers --- */ const rectOf = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CanvasDesktop.useCallback[rectOf]": (id)=>{
            const p = id === HERO ? heroPos : placed[id];
            if (!p) return null;
            const w = id === HERO ? heroWidth : byId.current.get(id)?.width ?? 0;
            const h = heights.current.get(id) ?? 0;
            return {
                x: p.x,
                y: p.y,
                w,
                h
            };
        }
    }["CanvasDesktop.useCallback[rectOf]"], [
        placed,
        heroPos,
        heroWidth
    ]);
    /**
   * A pinned card sits far outside the normal camera bounds on purpose, so it is excluded from
   * every layout algorithm: framing it would shrink everything else to nothing, and packing
   * around it would push new cards halfway across the world to avoid a box nobody can see.
   */ const isPinned = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CanvasDesktop.useCallback[isPinned]": (id)=>byId.current.get(id)?.pinned === true
    }["CanvasDesktop.useCallback[isPinned]"], []);
    const takenRects = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CanvasDesktop.useCallback[takenRects]": ()=>{
            const out = [];
            const hero = rectOf(HERO);
            if (hero) out.push(hero);
            for (const id of Object.keys(placed)){
                if (isPinned(id)) continue;
                const r = rectOf(id);
                if (r && r.x > -50000) out.push(r);
            }
            return out;
        }
    }["CanvasDesktop.useCallback[takenRects]"], [
        placed,
        rectOf,
        isPinned
    ]);
    const onMeasure = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CanvasDesktop.useCallback[onMeasure]": (id, h)=>{
            heights.current.set(id, h);
        }
    }["CanvasDesktop.useCallback[onMeasure]"], []);
    const onMeasured = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CanvasDesktop.useCallback[onMeasured]": (all)=>{
            for (const [id, h] of all)heights.current.set(id, h);
            setMeasured(true);
        }
    }["CanvasDesktop.useCallback[onMeasured]"], []);
    /* --- opening layout: random every visit, never overlapping, never clipped --- */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"])({
        "CanvasDesktop.useLayoutEffect": ()=>{
            if (ready || !measured) return;
            if (heroRef.current) heights.current.set(HERO, heroRef.current.offsetHeight);
            /*
     * A returning visitor gets their own desktop back, not a fresh random deal. Only fall
     * through to the opening layout when there is no usable session — which also covers a
     * first visit, a version bump, and content edits that invalidated every saved card.
     */ /*
     * Cards with a fixed home go down on every boot, and win over anything a saved session says
     * about them — otherwise closing the deep-space card would retire the easter egg for good.
     */ const pinned = {};
            for (const def of byId.current.values()){
                if (def.at) pinned[def.id] = {
                    x: def.at.x,
                    y: def.at.y,
                    z: 1
                };
            }
            const saved = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$canvas$2f$session$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["loadSession"])(new Set(byId.current.keys()));
            if (saved && saved.cards.length) {
                const restored = {};
                for (const c of saved.cards){
                    restored[c.id] = {
                        x: c.x,
                        y: c.y,
                        z: c.z,
                        rot: c.rot
                    };
                    zTop.current = Math.max(zTop.current, c.z);
                }
                canvas.set(saved.cam);
                setHeroPos(saved.hero);
                setPlaced({
                    ...restored,
                    ...pinned
                });
                setReady(true);
                return;
            }
            // seeded after mount, never during SSR — Math.random() on the server is a hydration bug
            const rand = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$canvas$2f$geometry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeRandom"])((Date.now() ^ 0x9e3779b9) >>> 0);
            const vp = canvas.viewport();
            const PAD = 34;
            /*
     * Legibility beats card count. Rather than cramming every card in at any zoom, drop one
     * (then another) so the type stays readable on a small viewport — a 48% opening layout is
     * a valid packing and practically unreadable.
     */ const plans = [
                {
                    n: bootIds.length,
                    floor: 0.68
                },
                {
                    n: Math.max(1, bootIds.length - 1),
                    floor: 0.6
                },
                {
                    n: 1,
                    floor: 0.45
                }
            ];
            for (const plan of plans){
                const ids = bootIds.slice(0, plan.n);
                for(let s = 0.88; s >= plan.floor; s -= 0.04){
                    for(let attempt = 0; attempt < 5; attempt++){
                        const viewW = vp.width / s;
                        const viewH = (vp.height - vp.top - vp.bottom) / s;
                        const rect = {
                            x: -viewW / 2 + PAD / s,
                            y: -viewH / 2 + PAD / s,
                            w: viewW - PAD * 2 / s,
                            h: viewH - PAD * 2 / s
                        };
                        const heroH = heights.current.get(HERO) ?? 0;
                        const hero = {
                            x: -heroWidth / 2 + (rand() - 0.5) * 130,
                            y: -heroH / 2 + (rand() - 0.5) * 90
                        };
                        const taken = [
                            {
                                ...hero,
                                w: heroWidth,
                                h: heroH
                            }
                        ];
                        const next = {};
                        let ok = true;
                        for (const id of [
                            ...ids
                        ].sort({
                            "CanvasDesktop.useLayoutEffect": ()=>rand() - 0.5
                        }["CanvasDesktop.useLayoutEffect"])){
                            const w = byId.current.get(id)?.width ?? 0;
                            const h = heights.current.get(id) ?? 0;
                            const spot = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$canvas$2f$geometry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findFreeSpotInRect"])(w, h, rect, taken, rand);
                            if (!spot) {
                                ok = false;
                                break;
                            }
                            taken.push({
                                ...spot,
                                w,
                                h
                            });
                            next[id] = {
                                x: spot.x,
                                y: spot.y,
                                z: ++zTop.current
                            };
                        }
                        if (ok) {
                            canvas.set({
                                x: vp.width / 2,
                                y: vp.top + (vp.height - vp.top - vp.bottom) / 2,
                                s
                            });
                            setHeroPos(hero);
                            setPlaced({
                                ...next,
                                ...pinned
                            });
                            setReady(true);
                            return;
                        }
                    }
                }
            }
            // every plan failed (a very small viewport) — the pinned cards still belong on the canvas
            setPlaced(pinned);
            setReady(true);
        }
    }["CanvasDesktop.useLayoutEffect"], [
        ready,
        measured,
        bootIds,
        canvas,
        heroWidth
    ]);
    /*
   * "Opened everything" — every dock card on the canvas at once. Checked here rather than in
   * `open`, because Random and a restored session can also get you there.
   */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CanvasDesktop.useEffect": ()=>{
            if (!ready || !dock.length) return;
            const onCanvas = new Set(Object.keys(placed));
            if (dock.every({
                "CanvasDesktop.useEffect": (d)=>onCanvas.has(d.id)
            }["CanvasDesktop.useEffect"])) (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$eggs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findEgg"])('completionist');
        }
    }["CanvasDesktop.useEffect"], [
        placed,
        dock,
        ready
    ]);
    /*
   * Persist the desktop.
   *
   * Layout changes are discrete (open, close, drag end, arrange) so a debounce on `placed` is
   * enough for those. The camera is the exception — it changes on every pan frame and never
   * goes through React — so it is read from the ref at save time, and a save is also forced
   * when the page is hidden, which is the only reliable "user is leaving" signal on mobile.
   */ const persist = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CanvasDesktop.useCallback[persist]": ()=>{
            if (!ready) return;
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$canvas$2f$session$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["saveSession"])({
                cards: Object.entries(placedRef.current).map({
                    "CanvasDesktop.useCallback[persist]": ([id, p])=>({
                            id,
                            x: p.x,
                            y: p.y,
                            z: p.z,
                            rot: p.rot
                        })
                }["CanvasDesktop.useCallback[persist]"]),
                hero: heroPosRef.current,
                cam: canvas.get()
            });
        }
    }["CanvasDesktop.useCallback[persist]"], [
        ready,
        canvas
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CanvasDesktop.useEffect": ()=>{
            if (!ready) return;
            const t = window.setTimeout(persist, 400);
            return ({
                "CanvasDesktop.useEffect": ()=>clearTimeout(t)
            })["CanvasDesktop.useEffect"];
        }
    }["CanvasDesktop.useEffect"], [
        placed,
        heroPos,
        ready,
        persist
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CanvasDesktop.useEffect": ()=>{
            if (!ready) return;
            const onHide = {
                "CanvasDesktop.useEffect.onHide": ()=>{
                    if (document.visibilityState === 'hidden') persist();
                }
            }["CanvasDesktop.useEffect.onHide"];
            // pagehide is the one that fires reliably on mobile Safari; visibilitychange covers tab switches
            window.addEventListener('pagehide', persist);
            document.addEventListener('visibilitychange', onHide);
            return ({
                "CanvasDesktop.useEffect": ()=>{
                    window.removeEventListener('pagehide', persist);
                    document.removeEventListener('visibilitychange', onHide);
                }
            })["CanvasDesktop.useEffect"];
        }
    }["CanvasDesktop.useEffect"], [
        ready,
        persist
    ]);
    /* --- card actions --- */ const raise = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CanvasDesktop.useCallback[raise]": (id)=>{
            setFocused(id);
            setPlaced({
                "CanvasDesktop.useCallback[raise]": (p)=>p[id] ? {
                        ...p,
                        [id]: {
                            ...p[id],
                            z: ++zTop.current
                        }
                    } : p
            }["CanvasDesktop.useCallback[raise]"]);
        }
    }["CanvasDesktop.useCallback[raise]"], []);
    const move = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CanvasDesktop.useCallback[move]": (id, x, y)=>{
            setPlaced({
                "CanvasDesktop.useCallback[move]": (p)=>p[id] ? {
                        ...p,
                        [id]: {
                            ...p[id],
                            x,
                            y
                        }
                    } : p
            }["CanvasDesktop.useCallback[move]"]);
        }
    }["CanvasDesktop.useCallback[move]"], []);
    const close = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CanvasDesktop.useCallback[close]": (id)=>{
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["play"])('close');
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$deep$2d$link$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clearCardParam"])(id);
            setClosing({
                "CanvasDesktop.useCallback[close]": (c)=>new Set(c).add(id)
            }["CanvasDesktop.useCallback[close]"]);
        }
    }["CanvasDesktop.useCallback[close]"], []);
    const onClosed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CanvasDesktop.useCallback[onClosed]": (id)=>{
            // a closed card must not keep the focus, or the wheel is owned by something no longer there
            setFocused({
                "CanvasDesktop.useCallback[onClosed]": (f)=>f === id ? null : f
            }["CanvasDesktop.useCallback[onClosed]"]);
            setPlaced({
                "CanvasDesktop.useCallback[onClosed]": (p)=>{
                    const next = {
                        ...p
                    };
                    delete next[id];
                    return next;
                }
            }["CanvasDesktop.useCallback[onClosed]"]);
            setClosing({
                "CanvasDesktop.useCallback[onClosed]": (c)=>{
                    const next = new Set(c);
                    next.delete(id);
                    return next;
                }
            }["CanvasDesktop.useCallback[onClosed]"]);
        }
    }["CanvasDesktop.useCallback[onClosed]"], []);
    const open = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CanvasDesktop.useCallback[open]": (id, origin, fromDock = false)=>{
            if (placed[id]) {
                // clicking a dock icon is a toggle; a link from inside another card just focuses it
                if (fromDock) {
                    close(id);
                    return;
                }
                raise(id);
                if (!byId.current.get(id)?.secret) (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$deep$2d$link$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["writeCardParam"])(id);
                const r = rectOf(id);
                if (r) canvas.reveal(r);
                return;
            }
            const def = byId.current.get(id);
            if (!def) return;
            // secret cards stay out of the address bar; a shared link should not give away an egg
            if (!def.secret) (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$deep$2d$link$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["writeCardParam"])(id);
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$opens$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["noteOpen"])(id);
            const h = heights.current.get(id) ?? 320 // rig fills these in; fallback is a last resort
            ;
            const vp = canvas.viewport();
            const centre = canvas.screenToWorld(vp.width / 2, vp.height / 2);
            const spot = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$canvas$2f$geometry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findFreeSpot"])(def.width, h, centre, takenRects());
            // the dock-FLIP only reads correctly if the card lands where you can see it
            const cam = canvas.get();
            const L = spot.x * cam.s + cam.x;
            const T = spot.y * cam.s + cam.y;
            const onScreen = L > -30 && L + def.width * cam.s < vp.width + 30 && T > 40 && T + h * cam.s < vp.height - 60;
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["play"])('open');
            setPlaced({
                "CanvasDesktop.useCallback[open]": (p)=>({
                        ...p,
                        [id]: {
                            x: spot.x,
                            y: spot.y,
                            z: ++zTop.current,
                            origin: onScreen ? origin : null
                        }
                    })
            }["CanvasDesktop.useCallback[open]"]);
            setFocused(id);
            canvas.reveal({
                ...spot,
                w: def.width,
                h
            });
        }
    }["CanvasDesktop.useCallback[open]"], [
        placed,
        raise,
        close,
        rectOf,
        canvas,
        takenRects
    ]);
    /** Double-tap a card to fly into it; again to fly back where you were. */ const focusInto = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CanvasDesktop.useCallback[focusInto]": (id)=>{
            const r = rectOf(id);
            if (!r) return;
            if (focusedOn.current === id && camBefore.current) {
                canvas.flyTo(camBefore.current);
                camBefore.current = null;
                focusedOn.current = null;
                return;
            }
            camBefore.current ??= canvas.get();
            focusedOn.current = id;
            canvas.focus(r);
        }
    }["CanvasDesktop.useCallback[focusInto]"], [
        canvas,
        rectOf
    ]);
    /** Forget the saved desktop and re-run the opening layout. */ const resetLayout = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CanvasDesktop.useCallback[resetLayout]": ()=>{
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$canvas$2f$session$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clearSession"])();
            zTop.current = 10;
            setPlaced({});
            setReady(false); // re-arms the opening-layout effect, which now finds no session
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["play"])('arrange');
        }
    }["CanvasDesktop.useCallback[resetLayout]"], []);
    const fitAll = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CanvasDesktop.useCallback[fitAll]": ()=>{
            const rects = takenRects();
            if (rects.length) canvas.fit(rects);
        }
    }["CanvasDesktop.useCallback[fitAll]"], [
        canvas,
        takenRects
    ]);
    const minimiseAll = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CanvasDesktop.useCallback[minimiseAll]": ()=>{
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["play"])('minimise');
            setClosing({
                "CanvasDesktop.useCallback[minimiseAll]": (c)=>{
                    const next = new Set(c);
                    for (const id of Object.keys(placedRef.current))next.add(id);
                    return next;
                }
            }["CanvasDesktop.useCallback[minimiseAll]"]);
        }
    }["CanvasDesktop.useCallback[minimiseAll]"], []);
    /*
   * Deal three cards out one at a time. Positions are computed up front so the layout is
   * guaranteed collision-free, then revealed on a stagger — dropping them all in on the same
   * frame is what made this feel like a jump cut rather than a shuffle.
   */ const randomise = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CanvasDesktop.useCallback[randomise]": ()=>{
            const rand = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$canvas$2f$geometry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeRandom"])((Date.now() ^ 0x85ebca6b) >>> 0);
            const pool = [
                ...dock
            ].sort({
                "CanvasDesktop.useCallback[randomise].pool": ()=>rand() - 0.5
            }["CanvasDesktop.useCallback[randomise].pool"]).slice(0, 3);
            const heroRect = rectOf(HERO);
            const centre = heroRect ? {
                x: heroRect.x + heroRect.w / 2,
                y: heroRect.y + heroRect.h / 2
            } : {
                x: 0,
                y: 0
            };
            const taken = heroRect ? [
                heroRect
            ] : [];
            const deal = [];
            for (const item of pool){
                const def = byId.current.get(item.id);
                if (!def) continue;
                const h = heights.current.get(item.id) ?? 320;
                const spot = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$canvas$2f$geometry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findFreeSpot"])(def.width, h, centre, taken);
                taken.push({
                    ...spot,
                    w: def.width,
                    h
                });
                deal.push({
                    id: item.id,
                    spot
                });
            }
            minimiseAll();
            // wait out the close animation, then lay them down one by one
            deal.forEach({
                "CanvasDesktop.useCallback[randomise]": (d, i)=>{
                    timers.current.push(window.setTimeout({
                        "CanvasDesktop.useCallback[randomise]": ()=>{
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["play"])('open');
                            setPlaced({
                                "CanvasDesktop.useCallback[randomise]": (p)=>({
                                        ...p,
                                        [d.id]: {
                                            x: d.spot.x,
                                            y: d.spot.y,
                                            z: ++zTop.current
                                        }
                                    })
                            }["CanvasDesktop.useCallback[randomise]"]);
                        }
                    }["CanvasDesktop.useCallback[randomise]"], 320 + i * 130));
                }
            }["CanvasDesktop.useCallback[randomise]"]);
            timers.current.push(window.setTimeout({
                "CanvasDesktop.useCallback[randomise]": ()=>canvas.fit(taken)
            }["CanvasDesktop.useCallback[randomise]"], 320 + deal.length * 130 + 220));
        }
    }["CanvasDesktop.useCallback[randomise]"], [
        dock,
        rectOf,
        canvas,
        minimiseAll
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CanvasDesktop.useEffect": ()=>{
            const onKey = {
                "CanvasDesktop.useEffect.onKey": (e)=>{
                    const t = e.target;
                    /*
       * `[data-keys]` marks a subtree that owns its keyboard completely — the games.
       *
       * The shortcuts below are bare single letters, so without this, typing "f" in a typing
       * test fits the canvas, "-" zooms out mid-game, and Escape closes the card you are
       * playing in. Matching `input,textarea` alone isn't enough: a focusable div, a
       * contenteditable or a <select> all fall through it.
       */ /*
       * Konami is tracked BEFORE the focus guard, not after it.
       *
       * The guard exists so bare letters cannot reach the canvas while someone is typing — but
       * it was also silently killing the code whenever any field had focus, which on a canvas
       * carrying a notes wall, a typing test and a name box is most of the time. Ten specific
       * keys in one specific order are never accidental text, so this one sequence is allowed
       * to listen everywhere. The shortcuts below stay behind the guard, where they belong.
       */ konami.current = [
                        ...konami.current,
                        e.key
                    ].slice(-KONAMI.length);
                    if (konami.current.length === KONAMI.length && konami.current.every({
                        "CanvasDesktop.useEffect.onKey": (k, i)=>k.toLowerCase() === KONAMI[i].toLowerCase()
                    }["CanvasDesktop.useEffect.onKey"])) {
                        konami.current = [];
                        // findEgg plays the unlock cue itself, and only the first time
                        if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$eggs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findEgg"])('konami')) (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["play"])('unlock');
                        /*
         * Centre it, don't just open it.
         *
         * `open` on an already-placed card calls `reveal`, which pans the minimum needed and
         * stops the moment the card clears the padding — so for a terminal already fully on
         * screen it did nothing at all. And the terminal is restored by the saved session, so
         * after the first unlock EVERY later entry of the code looked broken. Same trap the
         * command palette's goTo fell into, fixed the same way.
         */ if (!placedRef.current.terminal) {
                            open('terminal');
                        } else {
                            raise('terminal');
                            const r = rectOf('terminal');
                            if (r) canvas.centre(r);
                        }
                    }
                    if (t.matches('input,textarea') || t.closest('[data-keys]') || e.metaKey || e.ctrlKey) return;
                    if (e.key === '=' || e.key === '+') canvas.zoomBy(1.25);
                    else if (e.key === '-' || e.key === '_') canvas.zoomBy(1 / 1.25);
                    else if (e.key === '0' || e.key === 'f') fitAll();
                    else if (e.key === 'Escape') {
                        const top = Object.entries(placedRef.current).sort({
                            "CanvasDesktop.useEffect.onKey": (a, b)=>b[1].z - a[1].z
                        }["CanvasDesktop.useEffect.onKey"])[0];
                        if (top) close(top[0]);
                    }
                }
            }["CanvasDesktop.useEffect.onKey"];
            window.addEventListener('keydown', onKey);
            return ({
                "CanvasDesktop.useEffect": ()=>window.removeEventListener('keydown', onKey)
            })["CanvasDesktop.useEffect"];
        }
    }["CanvasDesktop.useEffect"], [
        canvas,
        fitAll,
        close,
        open,
        raise,
        rectOf
    ]);
    /**
   * Re-lay everything currently on the canvas, hero included. The layout functions are pure and
   * live in lib/canvas/arrange.ts; this only applies the result and frames it.
   */ const arrange = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CanvasDesktop.useCallback[arrange]": (layoutId)=>{
            const arrangement = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$canvas$2f$arrange$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["arrangements"].find({
                "CanvasDesktop.useCallback[arrange].arrangement": (a)=>a.id === layoutId
            }["CanvasDesktop.useCallback[arrange].arrangement"]);
            if (!arrangement) return;
            const heroH = heights.current.get(HERO) ?? 0;
            /*
       * Canonical reading order: hero, then the dock's own order (About → Work → Experience →
       * Stack → Writing → Résumé → Themes → Contact), then anything spawned from a card. Object
       * key order is insertion order, which is arbitrary — Tidy has to be reproducible.
       */ const rank = new Map(dock.map({
                "CanvasDesktop.useCallback[arrange]": (d, i)=>[
                        d.id,
                        i
                    ]
            }["CanvasDesktop.useCallback[arrange]"]));
            const items = [
                {
                    id: HERO,
                    w: heroWidth,
                    h: heroH
                },
                ...Object.keys(placedRef.current).filter({
                    "CanvasDesktop.useCallback[arrange]": (id)=>!isPinned(id)
                }["CanvasDesktop.useCallback[arrange]"]).sort({
                    "CanvasDesktop.useCallback[arrange]": (a, b)=>(rank.get(a) ?? 999) - (rank.get(b) ?? 999) || a.localeCompare(b)
                }["CanvasDesktop.useCallback[arrange]"]).map({
                    "CanvasDesktop.useCallback[arrange]": (id)=>({
                            id,
                            w: byId.current.get(id)?.width ?? 0,
                            h: heights.current.get(id) ?? 0
                        })
                }["CanvasDesktop.useCallback[arrange]"])
            ];
            /*
       * Shape of the band the result will actually be framed in, so Tidy can pack rows to match
       * it instead of aiming at a square. Without this, enough open cards produce a layout too
       * tall for the camera to fit and the bottom rows clip off screen.
       */ const vp = canvas.viewport();
            const aspect = vp.width / Math.max(1, vp.height - vp.top - vp.bottom);
            const layout = arrangement.run(items, (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$canvas$2f$geometry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeRandom"])((Date.now() ^ 0xc2b2ae35) >>> 0), aspect);
            setArranging(true);
            const heroAt = layout[HERO];
            if (heroAt) setHeroPos({
                x: heroAt.x,
                y: heroAt.y
            });
            setPlaced({
                "CanvasDesktop.useCallback[arrange]": (p)=>{
                    const next = {};
                    for (const [id, v] of Object.entries(p)){
                        const at = layout[id];
                        next[id] = at ? {
                            ...v,
                            x: at.x,
                            y: at.y,
                            rot: at.rot
                        } : v;
                    }
                    return next;
                }
            }["CanvasDesktop.useCallback[arrange]"]);
            // frame the result once the cards have arrived, then drop the transition class
            timers.current.push(window.setTimeout({
                "CanvasDesktop.useCallback[arrange]": ()=>{
                    canvas.fit(items.map({
                        "CanvasDesktop.useCallback[arrange]": (i)=>({
                                ...layout[i.id],
                                w: i.w,
                                h: i.h
                            })
                    }["CanvasDesktop.useCallback[arrange]"]));
                }
            }["CanvasDesktop.useCallback[arrange]"], 60));
            timers.current.push(window.setTimeout({
                "CanvasDesktop.useCallback[arrange]": ()=>setArranging(false)
            }["CanvasDesktop.useCallback[arrange]"], 620));
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["play"])('arrange');
            // the nudge has been acted on, so it has no business appearing again
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$coach$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["dismissCoach"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$coach$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COACH_ARRANGE"]);
            // "tried every arrangement" — the set is per visitor and survives reloads
            ranArrangements.current.add(layoutId);
            if (ranArrangements.current.size >= __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$canvas$2f$arrange$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["arrangements"].length) (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$eggs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findEgg"])('tidy-freak');
        }
    }["CanvasDesktop.useCallback[arrange]"], [
        heroWidth,
        canvas,
        dock,
        isPinned
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$canvas$2f$use$2d$drag$2d$object$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useDragObject"])({
        nodeRef: heroRef,
        handleRef: heroRef,
        x: heroPos.x,
        y: heroPos.y,
        toWorld: canvas.screenToWorld,
        onMove: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
            "CanvasDesktop.useDragObject.useCallback": (x, y)=>setHeroPos({
                    x,
                    y
                })
        }["CanvasDesktop.useDragObject.useCallback"], []),
        onRaise: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
            "CanvasDesktop.useDragObject.useCallback": ()=>setFocused(null)
        }["CanvasDesktop.useDragObject.useCallback"], []),
        onDoubleTap: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
            "CanvasDesktop.useDragObject.useCallback": ()=>focusInto(HERO)
        }["CanvasDesktop.useDragObject.useCallback"], [
            focusInto
        ])
    });
    const openIds = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "CanvasDesktop.useMemo[openIds]": ()=>new Set(Object.keys(placed))
    }["CanvasDesktop.useMemo[openIds]"], [
        placed
    ]);
    /**
   * Is the desk crowded enough for tidying it to be worth suggesting?
   *
   * A count, not a measurement of how far the cards have spread. Spread is the better signal in
   * principle and the worse one here: dragging one card into the distance would trip it, which
   * is a deliberate act rather than a mess. Opening is what accumulates. Boot deals three, so
   * six is the point where someone has clearly gone looking rather than glanced.
   *
   * Pinned cards are excluded for the reason they are excluded everywhere else — the deep-space
   * card is on the canvas from the first paint and belongs to no layout.
   */ /* the crowded tip waits its turn; two panels in one slot is worse than either alone */ const tourDone = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$coach$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCoachDone"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$coach$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COACH_TOUR"]);
    const crowded = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "CanvasDesktop.useMemo[crowded]": ()=>Object.keys(placed).filter({
                "CanvasDesktop.useMemo[crowded]": (id)=>!isPinned(id)
            }["CanvasDesktop.useMemo[crowded]"]).length >= 6
    }["CanvasDesktop.useMemo[crowded]"], [
        placed,
        isPinned
    ]);
    const dockIds = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "CanvasDesktop.useMemo[dockIds]": ()=>dock.map({
                "CanvasDesktop.useMemo[dockIds]": (d)=>d.id
            }["CanvasDesktop.useMemo[dockIds]"])
    }["CanvasDesktop.useMemo[dockIds]"], [
        dock
    ]);
    /*
   * What the "Go to" menu lists: everything on the canvas, in `cards` order rather than by
   * z-index. A menu that reorders itself as you raise cards moves the row you were reaching for
   * out from under the cursor, and the front-most card is the one you are already looking at.
   *
   * Secret cards are skipped for the same reason the palette skips them: the deep-space card is
   * pinned, so it is on the canvas from the first paint whether or not anyone has been near it,
   * and offering a one-click teleport to it would give away a card whose whole point is the
   * journey out there.
   */ const gotoItems = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "CanvasDesktop.useMemo[gotoItems]": ()=>cards.filter({
                "CanvasDesktop.useMemo[gotoItems]": (c)=>openIds.has(c.id) && !c.secret
            }["CanvasDesktop.useMemo[gotoItems]"]).map({
                "CanvasDesktop.useMemo[gotoItems]": (c)=>({
                        id: c.id,
                        label: c.label,
                        icon: c.icon,
                        colour: c.colour
                    })
            }["CanvasDesktop.useMemo[gotoItems]"])
    }["CanvasDesktop.useMemo[gotoItems]"], [
        cards,
        openIds
    ]);
    /*
   * The palette drives the same handlers the chrome does, so there is one implementation of
   * each action. `goTo` is the exception: it centres rather than reveals. `reveal` stops as soon
   * as the card clears the padding, which leaves a card you named by name sitting against an
   * edge — fine as a side effect of opening something, wrong as an answer to "where did it go".
   */ const paletteActions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "CanvasDesktop.useMemo[paletteActions]": ()=>({
                goTo: ({
                    "CanvasDesktop.useMemo[paletteActions]": (id)=>{
                        if (!placed[id]) return open(id);
                        raise(id);
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$deep$2d$link$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["writeCardParam"])(id);
                        const r = rectOf(id);
                        if (r) canvas.centre(r);
                    }
                })["CanvasDesktop.useMemo[paletteActions]"],
                open: ({
                    "CanvasDesktop.useMemo[paletteActions]": (id)=>open(id)
                })["CanvasDesktop.useMemo[paletteActions]"],
                close,
                fitAll,
                minimiseAll,
                randomise,
                arrange,
                resetLayout,
                zoomBy: canvas.zoomBy
            })
    }["CanvasDesktop.useMemo[paletteActions]"], [
        open,
        placed,
        raise,
        rectOf,
        close,
        fitAll,
        minimiseAll,
        randomise,
        arrange,
        resetLayout,
        canvas
    ]);
    /*
   * Arriving on `/?card=project:konta` — the inbound half of the deep link.
   *
   * Waits for `ready`, because opening a card needs its measured height and a settled camera;
   * run any earlier and the card is placed against a viewport the boot layout is about to
   * replace. `goTo` rather than `open` so a card the saved session already had on the canvas is
   * centred rather than left wherever it happened to be — following a link to something should
   * always end with that thing in front of you.
   *
   * The ref makes it strictly once per page load. Without it, closing the card would clear the
   * parameter, the effect would see the change and re-open it, and the card could not be closed.
   */ const linkTarget = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(undefined);
    /*
   * useLayoutEffect, like the boot layout above and for the same reason: this places a card and
   * moves the camera, and doing it after paint shows one frame of the canvas at the wrong
   * position before it snaps. Phase 2 in particular would flash the card revealed-but-off-centre.
   */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"])({
        "CanvasDesktop.useLayoutEffect": ()=>{
            if (!ready) return;
            // phase 1, once: work out what was asked for and put it on the canvas
            if (linkTarget.current === undefined) {
                linkTarget.current = null;
                const id = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$deep$2d$link$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["readCardParam"])();
                if (!id) return;
                const def = byId.current.get(id);
                // an unknown or secret id is treated as no id at all, rather than 404-ing the canvas
                if (!def || def.secret) return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$deep$2d$link$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["writeCardParam"])(null);
                linkTarget.current = id;
                /*
       * eslint-disable-next-line react-hooks/set-state-in-effect --
       * This is the case the rule's own guidance allows: a one-time read FROM an external system
       * (the address bar) into React state. The heuristic cannot see that, and it fires the same
       * way for a direct setPlaced here, so there is no phrasing that satisfies it. The boot
       * layout above does the same work and escapes only because its calls sit deeper in loops.
       * The cost is one extra commit, once per load, and only when a deep link was followed.
       */ // eslint-disable-next-line react-hooks/set-state-in-effect
                if (!placed[id]) open(id);
                return;
            }
            /*
     * Phase 2: centre it, once it has a rect to centre.
     *
     * `open` reveals rather than centres — it pans the minimum needed and stops the moment the
     * card clears the padding, which is right when a card is a side effect of clicking a dock
     * icon and wrong when the card is the entire reason someone followed the link. Placement
     * only lands on the next commit, so this cannot happen in the same pass as the open.
     */ const id = linkTarget.current;
            if (!id || !placed[id]) return;
            linkTarget.current = null;
            raise(id);
            const r = rectOf(id);
            if (r) canvas.centre(r);
        }
    }["CanvasDesktop.useLayoutEffect"], [
        ready,
        placed,
        open,
        raise,
        rectOf,
        canvas
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$open$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["OpenCardContext"].Provider, {
        value: open,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: viewportRef,
                id: "viewport",
                /*
         * Clicking bare canvas drops the focus, handing the wheel back to the world.
         *
         * Bubble phase plus a target test, rather than a listener further down: a card body
         * doesn't stop propagation, so an untested handler here would clear the focus that the
         * very same click just set on the card.
         */ onPointerDown: (e)=>{
                    if (!e.target.closest('[data-obj]')) setFocused(null);
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        ref: gridRef,
                        id: "grid",
                        "aria-hidden": true
                    }, void 0, false, {
                        fileName: "[project]/components/desktop/desktop.tsx",
                        lineNumber: 840,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        ref: worldRef,
                        id: "world",
                        style: {
                            opacity: ready ? 1 : 0
                        },
                        children: [
                            !measured ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$measure$2d$rig$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeasureRig"], {
                                cards: cards,
                                onMeasured: onMeasured
                            }, void 0, false, {
                                fileName: "[project]/components/desktop/desktop.tsx",
                                lineNumber: 843,
                                columnNumber: 24
                            }, this) : null,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$desk$2d$props$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DeskProps"], {}, void 0, false, {
                                fileName: "[project]/components/desktop/desktop.tsx",
                                lineNumber: 846,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                ref: heroRef,
                                "data-obj": true,
                                id: "hero",
                                className: arranging ? 'is-arranging' : undefined,
                                style: {
                                    left: heroPos.x,
                                    top: heroPos.y,
                                    width: heroWidth
                                },
                                children: hero
                            }, void 0, false, {
                                fileName: "[project]/components/desktop/desktop.tsx",
                                lineNumber: 848,
                                columnNumber: 11
                            }, this),
                            cards.map((def)=>{
                                const p = placed[def.id];
                                if (!p) return null;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
                                    def: def,
                                    x: p.x,
                                    y: p.y,
                                    z: p.z,
                                    origin: p.origin,
                                    closing: closing.has(def.id),
                                    rotate: p.rot,
                                    arranging: arranging,
                                    focused: focused === def.id,
                                    onMeasure: onMeasure,
                                    onMove: move,
                                    onRaise: raise,
                                    onClose: close,
                                    onClosed: onClosed,
                                    onFocusInto: focusInto,
                                    toWorld: canvas.screenToWorld,
                                    scale: scaleOf
                                }, def.id, false, {
                                    fileName: "[project]/components/desktop/desktop.tsx",
                                    lineNumber: 856,
                                    columnNumber: 15
                                }, this);
                            })
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/desktop/desktop.tsx",
                        lineNumber: 842,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/desktop/desktop.tsx",
                lineNumber: 825,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                id: "pill",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: fitAll,
                        children: "Fit all"
                    }, void 0, false, {
                        fileName: "[project]/components/desktop/desktop.tsx",
                        lineNumber: 882,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: minimiseAll,
                        children: "Minimise all"
                    }, void 0, false, {
                        fileName: "[project]/components/desktop/desktop.tsx",
                        lineNumber: 883,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$goto$2d$menu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GotoMenu"], {
                        items: gotoItems,
                        onPick: paletteActions.goTo
                    }, void 0, false, {
                        fileName: "[project]/components/desktop/desktop.tsx",
                        lineNumber: 884,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: randomise,
                        children: "Random"
                    }, void 0, false, {
                        fileName: "[project]/components/desktop/desktop.tsx",
                        lineNumber: 885,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$arrange$2d$menu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ArrangeMenu"], {
                        onPick: arrange,
                        onReset: resetLayout
                    }, void 0, false, {
                        fileName: "[project]/components/desktop/desktop.tsx",
                        lineNumber: 886,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "pill__div",
                        "aria-hidden": true
                    }, void 0, false, {
                        fileName: "[project]/components/desktop/desktop.tsx",
                        lineNumber: 887,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$theme$2d$menu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ThemeMenu"], {
                        onOpenThemes: ()=>paletteActions.goTo('themes')
                    }, void 0, false, {
                        fileName: "[project]/components/desktop/desktop.tsx",
                        lineNumber: 888,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        className: "pill__link",
                        href: "/",
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$site$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["site"].desk.exit
                    }, void 0, false, {
                        fileName: "[project]/components/desktop/desktop.tsx",
                        lineNumber: 896,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$sound$2d$menu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SoundMenu"], {}, void 0, false, {
                        fileName: "[project]/components/desktop/desktop.tsx",
                        lineNumber: 899,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/desktop/desktop.tsx",
                lineNumber: 881,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$dock$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Dock"], {
                entries: dockEntries,
                externals: externals,
                openIds: openIds,
                onOpen: (id, origin)=>open(id, origin, true),
                onHover: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["play"])('hover')
            }, void 0, false, {
                fileName: "[project]/components/desktop/desktop.tsx",
                lineNumber: 902,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                id: "zoom-controls",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        "aria-label": "Zoom out",
                        onClick: ()=>canvas.zoomBy(1 / 1.25),
                        children: "−"
                    }, void 0, false, {
                        fileName: "[project]/components/desktop/desktop.tsx",
                        lineNumber: 911,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "zoom-readout",
                        "aria-label": "Fit everything on screen",
                        onClick: fitAll,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            ref: zoomRef,
                            children: "100%"
                        }, void 0, false, {
                            fileName: "[project]/components/desktop/desktop.tsx",
                            lineNumber: 920,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/desktop/desktop.tsx",
                        lineNumber: 914,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        "aria-label": "Zoom in",
                        onClick: ()=>canvas.zoomBy(1.25),
                        children: "+"
                    }, void 0, false, {
                        fileName: "[project]/components/desktop/desktop.tsx",
                        lineNumber: 922,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/desktop/desktop.tsx",
                lineNumber: 910,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$coach$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CoachTour"], {
                steps: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$tutorial$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tutorial"].coach.steps,
                stepLabel: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$tutorial$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tutorial"].coach.stepOf,
                nextLabel: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$tutorial$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tutorial"].coach.next,
                doneLabel: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$tutorial$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tutorial"].coach.done,
                skipLabel: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$tutorial$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tutorial"].coach.skip
            }, void 0, false, {
                fileName: "[project]/components/desktop/desktop.tsx",
                lineNumber: 930,
                columnNumber: 7
            }, this),
            tourDone && crowded ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$coach$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CoachTip"], {
                storageKey: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$coach$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COACH_ARRANGE"],
                badge: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$tutorial$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tutorial"].arrangeTip.badge,
                title: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$tutorial$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tutorial"].arrangeTip.title,
                dismissLabel: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$tutorial$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tutorial"].arrangeTip.dismiss,
                children: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$tutorial$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tutorial"].arrangeTip.body
            }, void 0, false, {
                fileName: "[project]/components/desktop/desktop.tsx",
                lineNumber: 938,
                columnNumber: 9
            }, this) : null,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$command$2d$palette$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CommandPalette"], {
                cards: cards,
                dockIds: dockIds,
                openIds: openIds,
                actions: paletteActions
            }, void 0, false, {
                fileName: "[project]/components/desktop/desktop.tsx",
                lineNumber: 947,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$cursor$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Cursor"], {}, void 0, false, {
                fileName: "[project]/components/desktop/desktop.tsx",
                lineNumber: 953,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/desktop/desktop.tsx",
        lineNumber: 824,
        columnNumber: 5
    }, this);
}
_s1(CanvasDesktop, "tmnzc5iX7PL7eGQd9GaQ+Qo65Fk=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$canvas$2f$use$2d$canvas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCanvas"],
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$canvas$2f$use$2d$drag$2d$object$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useDragObject"],
        __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$coach$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCoachDone"]
    ];
});
_c1 = CanvasDesktop;
var _c, _c1;
__turbopack_context__.k.register(_c, "Desktop");
__turbopack_context__.k.register(_c1, "CanvasDesktop");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/desktop/dock.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Dock",
    ()=>Dock
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/audio.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$dock$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/dock.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$app$2d$icon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/desktop/app-icon.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
function Dock({ entries, externals, openIds, onOpen, onHover }) {
    _s();
    const openFolders = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$dock$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["subscribeFolders"], __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$dock$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getFoldersSnapshot"], __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$dock$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getFoldersServerSnapshot"]);
    /** Bounces the icon, not the button — the button's box must not move or hover flickers. */ const bounce = (button)=>{
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const el = button.querySelector('.dock__icon') ?? button;
        el.animate([
            {
                transform: 'translateY(-10px) scale(1)'
            },
            {
                transform: 'translateY(-14px) scale(1.06)',
                offset: 0.35
            },
            {
                transform: 'translateY(-8px) scale(.98)',
                offset: 0.7
            },
            {
                transform: 'translateY(-10px) scale(1)'
            }
        ], {
            duration: 400,
            easing: 'cubic-bezier(.16,1,.3,1)'
        });
    };
    const appTile = (item, inFolder = false)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            className: inFolder ? 'dock__item dock__item--in' : 'dock__item',
            "aria-label": item.label,
            /* the closing card finds its dock icon by this, to shrink back into it */ "data-app-id": item.id,
            "data-open": openIds.has(item.id) || undefined,
            onMouseEnter: onHover,
            onClick: (e)=>{
                const el = e.currentTarget;
                bounce(el);
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["play"])('click');
                if (item.href) {
                    window.open(item.href, '_blank', 'noopener,noreferrer');
                    return;
                }
                onOpen(item.id, el.getBoundingClientRect());
            },
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "dock__icon",
                    style: {
                        ['--c']: item.colour
                    },
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$app$2d$icon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AppIcon"], {
                        name: item.icon,
                        size: inFolder ? 19 : 22
                    }, void 0, false, {
                        fileName: "[project]/components/desktop/dock.tsx",
                        lineNumber: 89,
                        columnNumber: 9
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/desktop/dock.tsx",
                    lineNumber: 88,
                    columnNumber: 7
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "dock__tip",
                    children: item.label
                }, void 0, false, {
                    fileName: "[project]/components/desktop/dock.tsx",
                    lineNumber: 91,
                    columnNumber: 7
                }, this)
            ]
        }, item.id, true, {
            fileName: "[project]/components/desktop/dock.tsx",
            lineNumber: 68,
            columnNumber: 5
        }, this);
    const folder = (entry)=>{
        const isOpen = openFolders.includes(entry.id);
        const anyOpen = entry.apps.some((a)=>openIds.has(a.id));
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "dock__folder",
            "data-open": isOpen || undefined,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    className: "dock__item dock__item--folder",
                    "aria-label": `${entry.label} — ${entry.apps.length} cards`,
                    "aria-expanded": isOpen,
                    "data-folder-id": entry.id,
                    /* lit when something inside is on the canvas, so the dot still means "this is out" */ "data-open": anyOpen || undefined,
                    onMouseEnter: onHover,
                    onClick: (e)=>{
                        bounce(e.currentTarget);
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["play"])('click');
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$dock$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toggleFolder"])(entry.id);
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "dock__icon",
                            style: {
                                ['--c']: entry.colour
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$app$2d$icon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AppIcon"], {
                                    name: entry.icon,
                                    size: 22
                                }, void 0, false, {
                                    fileName: "[project]/components/desktop/dock.tsx",
                                    lineNumber: 116,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "dock__caret",
                                    "aria-hidden": true,
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                        viewBox: "0 0 12 12",
                                        width: "9",
                                        height: "9",
                                        fill: "none",
                                        stroke: "currentColor",
                                        strokeWidth: "2.4",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                            d: "M4 2.5 8 6l-4 3.5"
                                        }, void 0, false, {
                                            fileName: "[project]/components/desktop/dock.tsx",
                                            lineNumber: 124,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/desktop/dock.tsx",
                                        lineNumber: 123,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/components/desktop/dock.tsx",
                                    lineNumber: 122,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/desktop/dock.tsx",
                            lineNumber: 115,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "dock__tip",
                            children: [
                                entry.label,
                                " · ",
                                entry.apps.length
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/desktop/dock.tsx",
                            lineNumber: 128,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/desktop/dock.tsx",
                    lineNumber: 100,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "dock__tray",
                    "aria-hidden": !isOpen,
                    /* every tile in here is a fixed size, so the open width is arithmetic, not a measurement */ style: {
                        ['--n']: entry.apps.length
                    },
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "dock__tray-inner",
                        children: entry.apps.map((a)=>appTile(a, true))
                    }, void 0, false, {
                        fileName: "[project]/components/desktop/dock.tsx",
                        lineNumber: 148,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/desktop/dock.tsx",
                    lineNumber: 142,
                    columnNumber: 9
                }, this)
            ]
        }, entry.id, true, {
            fileName: "[project]/components/desktop/dock.tsx",
            lineNumber: 99,
            columnNumber: 7
        }, this);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
        id: "dock",
        "aria-label": "Open a card",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "dock__scroll",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "dock__panel",
                children: [
                    entries.map((e)=>e.kind === 'app' ? appTile(e.app) : folder(e)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "dock__sep",
                        "aria-hidden": true
                    }, void 0, false, {
                        fileName: "[project]/components/desktop/dock.tsx",
                        lineNumber: 167,
                        columnNumber: 11
                    }, this),
                    externals.map((x)=>appTile(x))
                ]
            }, void 0, true, {
                fileName: "[project]/components/desktop/dock.tsx",
                lineNumber: 165,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/desktop/dock.tsx",
            lineNumber: 164,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/desktop/dock.tsx",
        lineNumber: 157,
        columnNumber: 5
    }, this);
}
_s(Dock, "6wv7u0Q7MhBjV8QpkWTxWVergM0=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"]
    ];
});
_c = Dock;
var _c;
__turbopack_context__.k.register(_c, "Dock");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/desktop/goto-menu.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GotoMenu",
    ()=>GotoMenu
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$app$2d$icon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/desktop/app-icon.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
function GotoMenu({ items, onPick }) {
    _s();
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const wrap = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const empty = items.length === 0;
    // close on outside click or Escape, so it never strands itself over the canvas
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GotoMenu.useEffect": ()=>{
            if (!open) return;
            const away = {
                "GotoMenu.useEffect.away": (e)=>{
                    if (!wrap.current?.contains(e.target)) setOpen(false);
                }
            }["GotoMenu.useEffect.away"];
            const key = {
                "GotoMenu.useEffect.key": (e)=>{
                    if (e.key === 'Escape') setOpen(false);
                }
            }["GotoMenu.useEffect.key"];
            window.addEventListener('pointerdown', away);
            window.addEventListener('keydown', key);
            return ({
                "GotoMenu.useEffect": ()=>{
                    window.removeEventListener('pointerdown', away);
                    window.removeEventListener('keydown', key);
                }
            })["GotoMenu.useEffect"];
        }
    }["GotoMenu.useEffect"], [
        open
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "arrange goto",
        ref: wrap,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                "aria-expanded": open,
                "aria-haspopup": "menu",
                className: open ? 'on' : undefined,
                onClick: ()=>setOpen((o)=>!o),
                children: [
                    "Go to ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        "aria-hidden": true,
                        children: "▾"
                    }, void 0, false, {
                        fileName: "[project]/components/desktop/goto-menu.tsx",
                        lineNumber: 64,
                        columnNumber: 15
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/desktop/goto-menu.tsx",
                lineNumber: 57,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "arrange__menu goto__menu",
                role: "menu",
                "data-open": open || undefined,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "goto__head",
                        role: "presentation",
                        children: "On the canvas"
                    }, void 0, false, {
                        fileName: "[project]/components/desktop/goto-menu.tsx",
                        lineNumber: 71,
                        columnNumber: 9
                    }, this),
                    empty ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "goto__none",
                        children: "Nothing open yet."
                    }, void 0, false, {
                        fileName: "[project]/components/desktop/goto-menu.tsx",
                        lineNumber: 74,
                        columnNumber: 18
                    }, this) : null,
                    items.map((i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            role: "menuitem",
                            onClick: ()=>{
                                setOpen(false);
                                onPick(i.id);
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "goto__ico",
                                    style: {
                                        ['--c']: i.colour
                                    },
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$app$2d$icon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AppIcon"], {
                                        name: i.icon,
                                        size: 13
                                    }, void 0, false, {
                                        fileName: "[project]/components/desktop/goto-menu.tsx",
                                        lineNumber: 87,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/components/desktop/goto-menu.tsx",
                                    lineNumber: 86,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "arrange__label",
                                    children: i.label
                                }, void 0, false, {
                                    fileName: "[project]/components/desktop/goto-menu.tsx",
                                    lineNumber: 89,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, i.id, true, {
                            fileName: "[project]/components/desktop/goto-menu.tsx",
                            lineNumber: 76,
                            columnNumber: 11
                        }, this))
                ]
            }, void 0, true, {
                fileName: "[project]/components/desktop/goto-menu.tsx",
                lineNumber: 66,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/desktop/goto-menu.tsx",
        lineNumber: 56,
        columnNumber: 5
    }, this);
}
_s(GotoMenu, "MSaZ7p3b/vgzzD1HUem9sU6gxkM=");
_c = GotoMenu;
var _c;
__turbopack_context__.k.register(_c, "GotoMenu");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/desktop/measure-rig.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MeasureRig",
    ()=>MeasureRig
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$app$2d$icon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/desktop/app-icon.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/desktop/card.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$measuring$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/desktop/measuring-context.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
function MeasureRig({ cards, onMeasured }) {
    _s();
    const root = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"])({
        "MeasureRig.useLayoutEffect": ()=>{
            const node = root.current;
            if (!node) return;
            const heights = new Map();
            node.querySelectorAll('[data-measure]').forEach({
                "MeasureRig.useLayoutEffect": (el)=>{
                    heights.set(el.dataset.measure, Math.min(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MAX_CARD_H"], el.offsetHeight));
                }
            }["MeasureRig.useLayoutEffect"]);
            onMeasured(heights);
        }
    }["MeasureRig.useLayoutEffect"], [
        onMeasured
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$measuring$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeasuringContext"].Provider, {
        value: true,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            ref: root,
            "aria-hidden": true,
            style: {
                position: 'absolute',
                left: -99999,
                top: 0,
                visibility: 'hidden',
                pointerEvents: 'none'
            },
            children: cards.map((c)=>// same structure and classes as a real card, but height:auto so it reports its content
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    "data-measure": c.id,
                    className: "card",
                    style: {
                        width: c.width,
                        ['--c']: c.colour,
                        ['--c-soft']: c.tint
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "card__head",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "card__ico",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$app$2d$icon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AppIcon"], {
                                        name: c.icon,
                                        size: 15
                                    }, void 0, false, {
                                        fileName: "[project]/components/desktop/measure-rig.tsx",
                                        lineNumber: 65,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/components/desktop/measure-rig.tsx",
                                    lineNumber: 64,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "card__name",
                                    children: c.label
                                }, void 0, false, {
                                    fileName: "[project]/components/desktop/measure-rig.tsx",
                                    lineNumber: 67,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "card__x"
                                }, void 0, false, {
                                    fileName: "[project]/components/desktop/measure-rig.tsx",
                                    lineNumber: 68,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/desktop/measure-rig.tsx",
                            lineNumber: 63,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "card__body",
                            children: c.body
                        }, void 0, false, {
                            fileName: "[project]/components/desktop/measure-rig.tsx",
                            lineNumber: 70,
                            columnNumber: 13
                        }, this)
                    ]
                }, c.id, true, {
                    fileName: "[project]/components/desktop/measure-rig.tsx",
                    lineNumber: 53,
                    columnNumber: 11
                }, this))
        }, void 0, false, {
            fileName: "[project]/components/desktop/measure-rig.tsx",
            lineNumber: 40,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/desktop/measure-rig.tsx",
        lineNumber: 39,
        columnNumber: 5
    }, this);
}
_s(MeasureRig, "YoCL37H/5OPo/CtGoUCx0iIgIUI=");
_c = MeasureRig;
var _c;
__turbopack_context__.k.register(_c, "MeasureRig");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/desktop/measuring-context.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MeasuringContext",
    ()=>MeasuringContext,
    "useMeasuring",
    ()=>useMeasuring
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
const MeasuringContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(false);
const useMeasuring = ()=>{
    _s();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(MeasuringContext);
};
_s(useMeasuring, "gDsCjeeItUuvgOWf1v4qoK9RF6k=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/desktop/open-context.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "OpenCardContext",
    ()=>OpenCardContext,
    "useOpenCard",
    ()=>useOpenCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
const OpenCardContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(_c = ()=>{});
_c1 = OpenCardContext;
const useOpenCard = ()=>{
    _s();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(OpenCardContext);
};
_s(useOpenCard, "gDsCjeeItUuvgOWf1v4qoK9RF6k=");
var _c, _c1;
__turbopack_context__.k.register(_c, "OpenCardContext$createContext");
__turbopack_context__.k.register(_c1, "OpenCardContext");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/desktop/sound-menu.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SoundMenu",
    ()=>SoundMenu
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ambience$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/ambience.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/audio.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
function SoundMenu() {
    _s();
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    /** Master is enough most of the time; the other two levels stay folded away. */ const [mixOpen, setMixOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const wrap = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const ui = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["subscribeSound"], __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getSoundSnapshot"], __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getSoundServerSnapshot"]);
    const amb = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ambience$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["subscribeAmbience"], __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ambience$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getAmbienceSnapshot"], __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ambience$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getAmbienceServerSnapshot"]);
    // levels ride the same store as the on/off flag, so moving a fader re-renders the menu
    const vol = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["subscribeSound"], __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getVolumes"], __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getVolumesServerSnapshot"]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SoundMenu.useEffect": ()=>{
            if (!open) return;
            const away = {
                "SoundMenu.useEffect.away": (e)=>{
                    if (!wrap.current?.contains(e.target)) setOpen(false);
                }
            }["SoundMenu.useEffect.away"];
            const key = {
                "SoundMenu.useEffect.key": (e)=>e.key === 'Escape' && setOpen(false)
            }["SoundMenu.useEffect.key"];
            window.addEventListener('pointerdown', away);
            window.addEventListener('keydown', key);
            return ({
                "SoundMenu.useEffect": ()=>{
                    window.removeEventListener('pointerdown', away);
                    window.removeEventListener('keydown', key);
                }
            })["SoundMenu.useEffect"];
        }
    }["SoundMenu.useEffect"], [
        open
    ]);
    // master lives in lib/audio but has to scale the ambience element too, which it doesn't own
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SoundMenu.useEffect": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["onMaster"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ambience$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setAmbienceMaster"])
    }["SoundMenu.useEffect"], []);
    const active = ui || amb.playing;
    const pick = (s)=>void (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ambience$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["playAmbience"])(s);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "arrange sound",
        ref: wrap,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                "aria-expanded": open,
                "aria-haspopup": "menu",
                className: active ? 'on' : undefined,
                onClick: ()=>setOpen((o)=>!o),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SpeakerIcon, {
                        on: active
                    }, void 0, false, {
                        fileName: "[project]/components/desktop/sound-menu.tsx",
                        lineNumber: 79,
                        columnNumber: 9
                    }, this),
                    "Sound ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        "aria-hidden": true,
                        children: "▾"
                    }, void 0, false, {
                        fileName: "[project]/components/desktop/sound-menu.tsx",
                        lineNumber: 80,
                        columnNumber: 15
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/desktop/sound-menu.tsx",
                lineNumber: 72,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "arrange__menu sound__menu",
                role: "menu",
                "data-open": open || undefined,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        role: "menuitemcheckbox",
                        "aria-checked": ui,
                        onClick: ()=>{
                            const next = !ui;
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setSoundOn"])(next);
                            if (next) (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["play"])('open');
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "sound__row",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "arrange__label",
                                        children: "Interface sounds"
                                    }, void 0, false, {
                                        fileName: "[project]/components/desktop/sound-menu.tsx",
                                        lineNumber: 95,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: ui ? 'sw sw--on' : 'sw',
                                        "aria-hidden": true
                                    }, void 0, false, {
                                        fileName: "[project]/components/desktop/sound-menu.tsx",
                                        lineNumber: 96,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/desktop/sound-menu.tsx",
                                lineNumber: 94,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "arrange__hint",
                                children: "soft lofi cues on click and hover"
                            }, void 0, false, {
                                fileName: "[project]/components/desktop/sound-menu.tsx",
                                lineNumber: 98,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/desktop/sound-menu.tsx",
                        lineNumber: 84,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        role: "menuitemcheckbox",
                        "aria-checked": amb.playing || amb.loading,
                        onClick: ()=>amb.playing || amb.loading ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ambience$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["stopAmbience"])() : void (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ambience$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["playAmbience"])(amb.station),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "sound__row",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "arrange__label",
                                        children: "Ambience"
                                    }, void 0, false, {
                                        fileName: "[project]/components/desktop/sound-menu.tsx",
                                        lineNumber: 108,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: amb.playing || amb.loading ? 'sw sw--on' : 'sw',
                                        "aria-hidden": true
                                    }, void 0, false, {
                                        fileName: "[project]/components/desktop/sound-menu.tsx",
                                        lineNumber: 109,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/desktop/sound-menu.tsx",
                                lineNumber: 107,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "arrange__hint",
                                children: amb.error ? amb.error : amb.loading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Spinner, {
                                            label: "Connecting",
                                            inline: true
                                        }, void 0, false, {
                                            fileName: "[project]/components/desktop/sound-menu.tsx",
                                            lineNumber: 116,
                                            columnNumber: 19
                                        }, this),
                                        " connecting"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/desktop/sound-menu.tsx",
                                    lineNumber: 115,
                                    columnNumber: 17
                                }, this) : amb.playing ? `playing · ${amb.station.label}` : 'chill beats in the background'
                            }, void 0, false, {
                                fileName: "[project]/components/desktop/sound-menu.tsx",
                                lineNumber: 111,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/desktop/sound-menu.tsx",
                        lineNumber: 101,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "sound__stations",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "sound__head",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Station"
                                    }, void 0, false, {
                                        fileName: "[project]/components/desktop/sound-menu.tsx",
                                        lineNumber: 128,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "sound__shuffle",
                                        onClick: ()=>pick((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ambience$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["shuffleStation"])()),
                                        children: "shuffle"
                                    }, void 0, false, {
                                        fileName: "[project]/components/desktop/sound-menu.tsx",
                                        lineNumber: 129,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/desktop/sound-menu.tsx",
                                lineNumber: 127,
                                columnNumber: 13
                            }, this),
                            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ambience$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STATIONS"].map((s)=>{
                                const selected = amb.station.id === s.id;
                                const live = selected && amb.playing;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    role: "menuitemradio",
                                    "aria-checked": selected,
                                    "aria-current": live ? 'true' : undefined,
                                    className: live ? 'is-active is-playing' : selected ? 'is-active' : undefined,
                                    onClick: ()=>pick(s),
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "sound__row",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "arrange__label",
                                                children: s.label
                                            }, void 0, false, {
                                                fileName: "[project]/components/desktop/sound-menu.tsx",
                                                lineNumber: 147,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "arrange__hint station__blurb",
                                                children: s.blurb
                                            }, void 0, false, {
                                                fileName: "[project]/components/desktop/sound-menu.tsx",
                                                lineNumber: 148,
                                                columnNumber: 21
                                            }, this),
                                            live ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "eq",
                                                "aria-label": "now playing",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                                                        fileName: "[project]/components/desktop/sound-menu.tsx",
                                                        lineNumber: 151,
                                                        columnNumber: 25
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                                                        fileName: "[project]/components/desktop/sound-menu.tsx",
                                                        lineNumber: 152,
                                                        columnNumber: 25
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                                                        fileName: "[project]/components/desktop/sound-menu.tsx",
                                                        lineNumber: 153,
                                                        columnNumber: 25
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/desktop/sound-menu.tsx",
                                                lineNumber: 150,
                                                columnNumber: 23
                                            }, this) : selected && amb.loading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Spinner, {
                                                label: "Connecting"
                                            }, void 0, false, {
                                                fileName: "[project]/components/desktop/sound-menu.tsx",
                                                lineNumber: 156,
                                                columnNumber: 23
                                            }, this) : null
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/desktop/sound-menu.tsx",
                                        lineNumber: 146,
                                        columnNumber: 19
                                    }, this)
                                }, s.id, false, {
                                    fileName: "[project]/components/desktop/sound-menu.tsx",
                                    lineNumber: 137,
                                    columnNumber: 17
                                }, this);
                            })
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/desktop/sound-menu.tsx",
                        lineNumber: 126,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mix",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mix__master",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Fader, {
                                        label: "Master",
                                        primary: true,
                                        value: vol.master,
                                        onChange: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setMasterVolume"]
                                    }, void 0, false, {
                                        fileName: "[project]/components/desktop/sound-menu.tsx",
                                        lineNumber: 170,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "mix__toggle",
                                        "aria-expanded": mixOpen,
                                        "aria-controls": "mix-detail",
                                        onClick: ()=>setMixOpen((o)=>!o),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                viewBox: "0 0 24 24",
                                                width: "13",
                                                height: "13",
                                                fill: "none",
                                                stroke: "currentColor",
                                                strokeWidth: 2.5,
                                                strokeLinecap: "round",
                                                strokeLinejoin: "round",
                                                "aria-hidden": true,
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                    d: "m6 9 6 6 6-6"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/desktop/sound-menu.tsx",
                                                    lineNumber: 190,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/components/desktop/sound-menu.tsx",
                                                lineNumber: 179,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "sr-only",
                                                children: mixOpen ? 'Hide music and interface levels' : 'Show music and interface levels'
                                            }, void 0, false, {
                                                fileName: "[project]/components/desktop/sound-menu.tsx",
                                                lineNumber: 192,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/desktop/sound-menu.tsx",
                                        lineNumber: 171,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/desktop/sound-menu.tsx",
                                lineNumber: 169,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mix__detail",
                                id: "mix-detail",
                                "data-open": mixOpen || undefined,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mix__detail-inner",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Fader, {
                                            label: "Music",
                                            value: amb.volume,
                                            onChange: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ambience$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setAmbienceVolume"]
                                        }, void 0, false, {
                                            fileName: "[project]/components/desktop/sound-menu.tsx",
                                            lineNumber: 204,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Fader, {
                                            label: "Interface",
                                            value: vol.ui,
                                            onChange: (v)=>{
                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setUiVolume"])(v);
                                                if (ui) (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["play"])('hover');
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/components/desktop/sound-menu.tsx",
                                            lineNumber: 205,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/desktop/sound-menu.tsx",
                                    lineNumber: 203,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/desktop/sound-menu.tsx",
                                lineNumber: 202,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/desktop/sound-menu.tsx",
                        lineNumber: 168,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "sound__credit",
                        children: "Canvas Loop plays locally · radio streams may vary"
                    }, void 0, false, {
                        fileName: "[project]/components/desktop/sound-menu.tsx",
                        lineNumber: 217,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/desktop/sound-menu.tsx",
                lineNumber: 83,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/desktop/sound-menu.tsx",
        lineNumber: 71,
        columnNumber: 5
    }, this);
}
_s(SoundMenu, "DaFPEpJxCuYZfO3vkTgA3h7B7Pk=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"]
    ];
});
_c = SoundMenu;
/**
 * Connection spinner. A ring with a gap, rotated — no text that has to be re-measured, and it
 * occupies the same slot the equaliser will, so the row doesn't jump when the stream starts.
 */ function Spinner({ label, inline }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: inline ? 'spinner spinner--inline' : 'spinner',
        role: "status",
        "aria-label": label
    }, void 0, false, {
        fileName: "[project]/components/desktop/sound-menu.tsx",
        lineNumber: 229,
        columnNumber: 5
    }, this);
}
_c1 = Spinner;
function Fader({ label, value, onChange, primary }) {
    const pct = Math.round(value * 100);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
        className: primary ? 'fader fader--primary' : 'fader',
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "fader__name",
                children: label
            }, void 0, false, {
                fileName: "[project]/components/desktop/sound-menu.tsx",
                lineNumber: 247,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                type: "range",
                min: 0,
                max: 100,
                value: pct,
                "aria-label": `${label} volume`,
                style: {
                    ['--fill']: `${pct}%`
                },
                onChange: (e)=>onChange(Number(e.target.value) / 100)
            }, void 0, false, {
                fileName: "[project]/components/desktop/sound-menu.tsx",
                lineNumber: 248,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "fader__pct",
                children: pct
            }, void 0, false, {
                fileName: "[project]/components/desktop/sound-menu.tsx",
                lineNumber: 257,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/desktop/sound-menu.tsx",
        lineNumber: 246,
        columnNumber: 5
    }, this);
}
_c2 = Fader;
function SpeakerIcon({ on }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        width: "15",
        height: "15",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 2,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": true,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M11 5 6.5 9H3v6h3.5L11 19V5Z"
            }, void 0, false, {
                fileName: "[project]/components/desktop/sound-menu.tsx",
                lineNumber: 275,
                columnNumber: 7
            }, this),
            on ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M15.5 9.5a3.5 3.5 0 0 1 0 5"
                    }, void 0, false, {
                        fileName: "[project]/components/desktop/sound-menu.tsx",
                        lineNumber: 278,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M18 7a7 7 0 0 1 0 10"
                    }, void 0, false, {
                        fileName: "[project]/components/desktop/sound-menu.tsx",
                        lineNumber: 279,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/desktop/sound-menu.tsx",
                lineNumber: 277,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "m16 10 4 4m0-4-4 4"
            }, void 0, false, {
                fileName: "[project]/components/desktop/sound-menu.tsx",
                lineNumber: 282,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/desktop/sound-menu.tsx",
        lineNumber: 264,
        columnNumber: 5
    }, this);
}
_c3 = SpeakerIcon;
var _c, _c1, _c2, _c3;
__turbopack_context__.k.register(_c, "SoundMenu");
__turbopack_context__.k.register(_c1, "Spinner");
__turbopack_context__.k.register(_c2, "Fader");
__turbopack_context__.k.register(_c3, "SpeakerIcon");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/desktop/theme-menu.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ThemeMenu",
    ()=>ThemeMenu
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$themes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/themes.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/audio.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/theme.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
/**
 * The Theme dropdown in the top pill.
 *
 * Light and dark are the two choices anyone actually wants from the chrome; the full palette is
 * a card, and the third row is how you get to it rather than something you have to already know
 * about. Reuses `.arrange`'s wrapper, menu and open/close animation, like Go to does — a third
 * subtly different dropdown in the same bar would read as an accident.
 *
 * Picking a side restores the last theme used on it, so someone who chose Gruvbox Dark, went
 * light, and came back gets Gruvbox Dark rather than a default they never picked. That memory is
 * per-tab: two more localStorage keys to remember a preference about a preference is more
 * machinery than this is worth.
 */ const LIGHT = __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$themes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["themes"].filter(_c = (t)=>!t.dark);
_c1 = LIGHT;
const DARK = __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$themes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["themes"].filter(_c2 = (t)=>t.dark);
_c3 = DARK;
/*
 * Named, not "the first of each in the list" — that silently meant Catppuccin Frappé for dark,
 * purely because of array order. Change these two lines to move where the switch lands.
 */ const DARK_DEFAULT = DARK.find((t)=>t.id === 'tokyo-night')?.id ?? DARK[0]?.id ?? __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$themes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEFAULT_THEME"];
const LIGHT_DEFAULT = LIGHT.find((t)=>t.id === __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$themes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEFAULT_THEME"])?.id ?? LIGHT[0]?.id ?? __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$themes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEFAULT_THEME"];
const nameOf = (id)=>__TURBOPACK__imported__module__$5b$project$5d2f$content$2f$themes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["themes"].find((t)=>t.id === id)?.label ?? id;
const isDark = (id)=>__TURBOPACK__imported__module__$5b$project$5d2f$content$2f$themes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["themes"].find((t)=>t.id === id)?.dark ?? false;
const icon = {
    width: 15,
    height: 15,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    'aria-hidden': true
};
const SUN = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
    ...icon,
    strokeLinecap: "round",
    children: [
        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
            cx: "12",
            cy: "12",
            r: "4"
        }, void 0, false, {
            fileName: "[project]/components/desktop/theme-menu.tsx",
            lineNumber: 45,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0)),
        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.2 5.2l1.4 1.4M17.4 17.4l1.4 1.4M18.8 5.2l-1.4 1.4M6.6 17.4l-1.4 1.4"
        }, void 0, false, {
            fileName: "[project]/components/desktop/theme-menu.tsx",
            lineNumber: 46,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0))
    ]
}, void 0, true, {
    fileName: "[project]/components/desktop/theme-menu.tsx",
    lineNumber: 44,
    columnNumber: 3
}, ("TURBOPACK compile-time value", void 0));
const MOON = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
    ...icon,
    strokeLinejoin: "round",
    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
        d: "M20 14.2A8.2 8.2 0 0 1 9.8 4a8.2 8.2 0 1 0 10.2 10.2Z"
    }, void 0, false, {
        fileName: "[project]/components/desktop/theme-menu.tsx",
        lineNumber: 51,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0))
}, void 0, false, {
    fileName: "[project]/components/desktop/theme-menu.tsx",
    lineNumber: 50,
    columnNumber: 3
}, ("TURBOPACK compile-time value", void 0));
const SWATCHES = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
    ...icon,
    strokeLinejoin: "round",
    children: [
        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
            cx: "9",
            cy: "9",
            r: "5"
        }, void 0, false, {
            fileName: "[project]/components/desktop/theme-menu.tsx",
            lineNumber: 56,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0)),
        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
            cx: "15.5",
            cy: "15",
            r: "5"
        }, void 0, false, {
            fileName: "[project]/components/desktop/theme-menu.tsx",
            lineNumber: 57,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0))
    ]
}, void 0, true, {
    fileName: "[project]/components/desktop/theme-menu.tsx",
    lineNumber: 55,
    columnNumber: 3
}, ("TURBOPACK compile-time value", void 0));
function ThemeMenu({ onOpenThemes }) {
    _s();
    const active = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["subscribeTheme"], __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getThemeSnapshot"], __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getThemeServerSnapshot"]);
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const wrap = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    /*
   * State, not refs: these two are rendered as the hint under each row, and a ref read during
   * render is a value React never re-renders for — the hint would keep naming the theme you
   * left three switches ago.
   */ const [lastLight, setLastLight] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [lastDark, setLastDark] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    // close on outside click or Escape, so it never strands itself over the canvas
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ThemeMenu.useEffect": ()=>{
            if (!open) return;
            const away = {
                "ThemeMenu.useEffect.away": (e)=>{
                    if (!wrap.current?.contains(e.target)) setOpen(false);
                }
            }["ThemeMenu.useEffect.away"];
            const key = {
                "ThemeMenu.useEffect.key": (e)=>{
                    if (e.key === 'Escape') setOpen(false);
                }
            }["ThemeMenu.useEffect.key"];
            window.addEventListener('pointerdown', away);
            window.addEventListener('keydown', key);
            return ({
                "ThemeMenu.useEffect": ()=>{
                    window.removeEventListener('pointerdown', away);
                    window.removeEventListener('keydown', key);
                }
            })["ThemeMenu.useEffect"];
        }
    }["ThemeMenu.useEffect"], [
        open
    ]);
    const dark = isDark(active);
    const pick = (wantDark)=>{
        // remember where we were, before leaving this side
        if (dark) setLastDark(active);
        else setLastLight(active);
        setOpen(false);
        const next = wantDark ? lastDark ?? DARK_DEFAULT : lastLight ?? LIGHT_DEFAULT;
        if (next === active) return;
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setTheme"])(next);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["play"])('theme');
    };
    const row = (glyph, label, hint)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "theme-menu__row",
                    children: [
                        glyph,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "arrange__label",
                            children: label
                        }, void 0, false, {
                            fileName: "[project]/components/desktop/theme-menu.tsx",
                            lineNumber: 108,
                            columnNumber: 9
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/desktop/theme-menu.tsx",
                    lineNumber: 106,
                    columnNumber: 7
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "arrange__hint",
                    children: hint
                }, void 0, false, {
                    fileName: "[project]/components/desktop/theme-menu.tsx",
                    lineNumber: 110,
                    columnNumber: 7
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/desktop/theme-menu.tsx",
            lineNumber: 105,
            columnNumber: 5
        }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "arrange theme-menu",
        ref: wrap,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                "aria-expanded": open,
                "aria-haspopup": "menu",
                className: open ? 'on' : undefined,
                onClick: ()=>setOpen((o)=>!o),
                children: [
                    dark ? MOON : SUN,
                    " Theme ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        "aria-hidden": true,
                        children: "▾"
                    }, void 0, false, {
                        fileName: "[project]/components/desktop/theme-menu.tsx",
                        lineNumber: 123,
                        columnNumber: 35
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/desktop/theme-menu.tsx",
                lineNumber: 116,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "arrange__menu theme-menu__menu",
                role: "menu",
                "data-open": open || undefined,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        role: "menuitemradio",
                        "aria-checked": !dark,
                        onClick: ()=>pick(false),
                        children: row(SUN, 'Light', nameOf(lastLight ?? LIGHT_DEFAULT))
                    }, void 0, false, {
                        fileName: "[project]/components/desktop/theme-menu.tsx",
                        lineNumber: 128,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        role: "menuitemradio",
                        "aria-checked": dark,
                        onClick: ()=>pick(true),
                        children: row(MOON, 'Dark', nameOf(lastDark ?? DARK_DEFAULT))
                    }, void 0, false, {
                        fileName: "[project]/components/desktop/theme-menu.tsx",
                        lineNumber: 131,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "arrange__reset",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            role: "menuitem",
                            onClick: ()=>{
                                setOpen(false);
                                onOpenThemes();
                            },
                            children: row(SWATCHES, 'All', `every theme in a card — ${__TURBOPACK__imported__module__$5b$project$5d2f$content$2f$themes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["themes"].length} of them`)
                        }, void 0, false, {
                            fileName: "[project]/components/desktop/theme-menu.tsx",
                            lineNumber: 136,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/desktop/theme-menu.tsx",
                        lineNumber: 135,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/desktop/theme-menu.tsx",
                lineNumber: 126,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/desktop/theme-menu.tsx",
        lineNumber: 115,
        columnNumber: 5
    }, this);
}
_s(ThemeMenu, "BpKNfxFROACRmwiBYHMg+8z3knU=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"]
    ];
});
_c4 = ThemeMenu;
var _c, _c1, _c2, _c3, _c4;
__turbopack_context__.k.register(_c, "LIGHT$themes.filter");
__turbopack_context__.k.register(_c1, "LIGHT");
__turbopack_context__.k.register(_c2, "DARK$themes.filter");
__turbopack_context__.k.register(_c3, "DARK");
__turbopack_context__.k.register(_c4, "ThemeMenu");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/desktop/visit-ping.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "VisitPing",
    ()=>VisitPing
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$admission$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/admission.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$opens$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/opens.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$visits$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/visits.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
/**
 * Records one visit, then renders nothing. Mounted on `/` and `/canvas`.
 *
 * This lives at page level rather than inside the Visitors card on purpose: a card only mounts
 * when someone opens it, so counting from there would count "people who found the Visitors
 * card", not people who came to the site.
 *
 * What counts as a visit has been tightened twice, each time against a fleet of scrapers that
 * arrive from github.com at a flat ~130 a day across a hundred countries. A user-agent filter on
 * the server caught the crawlers that say what they are. Waiting for the first physical input was
 * meant to catch the rest, and did not move the daily number at all: whatever drives those
 * browsers scrolls and clicks through the DevTools protocol, which arrives as trusted input
 * exactly like a hand would. So a visit is trusted input, from a browser that does not admit to
 * being automated, that is still here eight seconds after it loaded.
 *
 * That rule now lives in `lib/admission.ts`, the gate every counter shares, and this component
 * only reports its decision for this page load. A refused one (webdriver) is still reported, so
 * the server's `rej:webdriver` counter on /stats keeps counting; the server turns it away.
 *
 * The module-level flag, not a ref, is what makes it exactly once per page load: React's dev
 * StrictMode runs every effect twice, and a client navigation from `/` to `/canvas` mounts this
 * again in the same document.
 */ let armed = false;
function VisitPing() {
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "VisitPing.useEffect": ()=>{
            if (armed) return;
            armed = true;
            // the personal counter is local and costs nothing, so it still runs on load
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$visits$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["markVisit"])();
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$admission$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["onDecision"])({
                "VisitPing.useEffect": (d)=>{
                    const ping = {
                        via: d.via,
                        input: d.input,
                        webdriver: d.webdriver,
                        width: innerWidth,
                        focus: document.hasFocus()
                    };
                    if (d.admitted) (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$opens$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["noteReferrer"])();
                    // keepalive so the request survives someone bouncing straight back off the page
                    fetch('/api/visitors', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify(ping),
                        keepalive: true
                    }).catch({
                        "VisitPing.useEffect": ()=>{
                        /* counting is the least important thing on this page */ }
                    }["VisitPing.useEffect"]);
                }
            }["VisitPing.useEffect"]);
        }
    }["VisitPing.useEffect"], []);
    return null;
}
_s(VisitPing, "OD7bBpZva5O2jO+Puf00hKivP7c=");
_c = VisitPing;
var _c;
__turbopack_context__.k.register(_c, "VisitPing");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/content/apps.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "apps",
    ()=>apps,
    "detailPalette",
    ()=>detailPalette,
    "dockLayout",
    ()=>dockLayout,
    "externalApps",
    ()=>externalApps
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$profile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/profile.ts [app-client] (ecmascript)");
;
const apps = [
    {
        id: 'about',
        label: 'About',
        icon: 'about',
        colour: '#FACC00',
        tint: '#FEF3BF',
        width: 520,
        rotate: -1.0
    },
    {
        id: 'work',
        label: 'AI & Data Projects',
        icon: 'work',
        colour: '#A8E6A1',
        tint: '#E4F7E1',
        width: 600,
        rotate: 0.7
    },
    {
        id: 'experience',
        label: 'Experience',
        icon: 'experience',
        colour: '#FFB4A2',
        tint: '#FFE6DF',
        width: 560,
        rotate: -1.2
    },
    {
        id: 'stack',
        label: 'Stack',
        icon: 'stack',
        colour: '#A9D6FF',
        tint: '#E3F1FF',
        width: 650,
        rotate: 0.3
    },
    {
        id: 'resume',
        label: 'Résumé',
        icon: 'resume',
        colour: '#FFE0A3',
        tint: '#FFF3DC',
        width: 470,
        rotate: 0.9
    },
    {
        id: 'themes',
        label: 'Themes',
        icon: 'themes',
        colour: '#FFC2E2',
        tint: '#FFE7F3',
        width: 600,
        rotate: -0.4
    },
    {
        id: 'contact',
        label: 'Contact',
        icon: 'contact',
        colour: '#B8F2E6',
        tint: '#E6FBF7',
        width: 480,
        rotate: 0.6
    },
    {
        id: 'contributions',
        label: 'Contributions',
        icon: 'graph',
        colour: '#8FD694',
        tint: '#E4F4E5',
        width: 660,
        rotate: 0.5
    },
    {
        id: 'now',
        label: 'Now',
        icon: 'now',
        colour: '#C9E4C5',
        tint: '#E9F5E7',
        width: 520,
        rotate: -0.9
    },
    {
        id: 'tutorial',
        label: 'How it works',
        icon: 'tutorial',
        colour: '#F7D9B0',
        tint: '#FCEFDE',
        width: 540,
        rotate: 0.6
    },
    {
        id: 'visitors',
        label: 'Visitors',
        icon: 'visitors',
        colour: '#BCC7F5',
        tint: '#E7EBFC',
        width: 560,
        rotate: -0.5
    },
    {
        id: 'notes',
        label: 'Notes',
        icon: 'notes',
        colour: '#E6D3B3',
        tint: '#F5EBDB',
        width: 520,
        rotate: -0.6
    },
    {
        id: 'arcade',
        label: 'Arcade',
        icon: 'arcade',
        colour: '#DCE8A0',
        tint: '#F1F6DC',
        width: 460,
        rotate: 0.4
    }
];
const dockLayout = [
    {
        kind: 'app',
        id: 'about'
    },
    {
        kind: 'app',
        id: 'work'
    },
    {
        kind: 'app',
        id: 'experience'
    },
    {
        kind: 'app',
        id: 'stack'
    },
    {
        kind: 'app',
        id: 'contact'
    },
    /*
   * Each folder is one idea with one icon, not a leftovers drawer — a folder whose contents you
   * cannot guess from the tile is just a tile you have to open to understand. Colours echo the
   * dominant card inside, so the folder hints at its contents twice.
   */ {
        kind: 'app',
        id: 'resume'
    },
    {
        kind: 'folder',
        id: 'live',
        label: 'Live',
        icon: 'live',
        colour: '#BCC7F5',
        items: [
            'contributions',
            'visitors',
            'now',
            'notes'
        ]
    },
    /*
   * Arcade, Themes and How it works stay loose. There is no "Play" folder any more: with Notes
   * moved into Live, it would have held one card, and a folder of one is a click in the way of
   * the thing it contains.
   */ {
        kind: 'app',
        id: 'arcade'
    },
    {
        kind: 'app',
        id: 'themes'
    },
    {
        kind: 'app',
        id: 'tutorial'
    }
];
const externalApps = [
    {
        id: 'github',
        label: 'GitHub',
        icon: 'github',
        colour: '#E8E6DE',
        tint: '#F4F2EA',
        width: 0,
        rotate: 0,
        href: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$profile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profile"].links.find((link)=>link.label === 'GitHub')?.href
    },
    {
        id: 'linkedin',
        label: 'LinkedIn',
        icon: 'linkedin',
        colour: '#E8E6DE',
        tint: '#F4F2EA',
        width: 0,
        rotate: 0,
        href: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$profile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profile"].links.find((link)=>link.label === 'LinkedIn')?.href
    }
].filter((app)=>Boolean(app.href));
const detailPalette = {
    project: {
        colour: '#A8E6A1',
        tint: '#E4F7E1'
    },
    job: {
        colour: '#FFB4A2',
        tint: '#FFE6DF'
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/content/arcade.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * The arcade — four small things to do instead of reading a résumé.
 *
 * Copy and configuration only. See CLAUDE.md: nothing in `components/` should contain a
 * sentence. Board dimensions live here too, because they are the numbers that keep each card's
 * measured height honest and they should be visible in one place.
 */ __turbopack_context__.s([
    "arcade",
    ()=>arcade,
    "boards",
    ()=>boards,
    "g2048",
    ()=>g2048,
    "mines",
    ()=>mines,
    "scoreboard",
    ()=>scoreboard,
    "snake",
    ()=>snake,
    "typing",
    ()=>typing
]);
const arcade = {
    lede: 'Four small things to do instead of reading a résumé.',
    games: [
        {
            id: 'typing',
            label: 'Typing Test',
            sub: 'Words per minute, on a global board',
            tag: 'WPM'
        },
        {
            id: 'mines',
            label: 'Minesweeper',
            sub: '9×9, ten mines, right-click or hold to flag',
            tag: 'Best'
        },
        {
            id: 'snake',
            label: 'Snake',
            sub: 'Arrow keys, WASD or swipe',
            tag: 'Best'
        },
        {
            id: '2048',
            label: '2048',
            sub: 'Swipe or arrow keys. You will not get 2048.',
            tag: 'Best'
        }
    ],
    /** Shown in place of a best score before the game has ever been played. */ noScore: '—'
};
const boards = {
    typing: {
        lowerWins: false,
        max: 400,
        kind: 'points'
    },
    mines: {
        lowerWins: true,
        max: 3600,
        kind: 'time'
    },
    snake: {
        lowerWins: false,
        max: 700,
        kind: 'points'
    },
    '2048': {
        lowerWins: false,
        max: 4_000_000,
        kind: 'points'
    }
};
const scoreboard = {
    score: 'Score',
    run: 'This run',
    yours: 'Your best',
    world: 'World best',
    /** The badge on the world column when the record on it is the visitor's own. */ mine: 'yours',
    namePlaceholder: 'Name for the board',
    submit: 'Post score',
    posting: 'Posting…',
    posted: 'On the board',
    failed: 'Board unreachable',
    /** Appended to the end-of-run hint when the run beat the visitor's own stored best. */ newBest: 'new personal best'
};
const typing = {
    hint: 'Tap or click the text, then start typing',
    restart: 'Restart',
    done: 'Again',
    wpm: 'WPM',
    accuracy: 'Accuracy',
    elapsed: 'Elapsed',
    namePlaceholder: 'Name for the board',
    submit: 'Post score',
    posted: 'On the board',
    boardTitle: 'Fastest so far',
    boardEmpty: 'No scores yet.',
    /**
   * Deliberately lowercase and unpunctuated — a typing test that demands capitals and commas is
   * measuring your shift key, not your typing.
   */ quotes: [
        'the best interfaces feel like they were discovered rather than designed which is a very generous way of describing something that took eleven attempts',
        'a canvas is a promise that nothing is off screen forever which is why the fit button matters more than any of the pretty animations around it',
        'every hand picked height in the prototype turned out to be wrong so now the cards measure themselves and nobody argues about it anymore',
        'good retrieval is mostly knowing what to throw away and the rest is pretending you knew that from the beginning',
        'the sound is synthesised because shipping audio files for eight small clicks felt like a lot of bytes to ask a stranger to download'
    ]
};
const mines = {
    cols: 9,
    rows: 9,
    count: 10,
    hint: '10 mines · right-click or hold to flag · click a solved number to clear round it',
    reset: 'New',
    won: 'Cleared',
    lost: 'Boom',
    flagsLeft: 'Left'
};
const snake = {
    grid: 16,
    /** ms per step. Lower is faster; drops as the snake grows. */ startSpeed: 170,
    minSpeed: 80,
    /** A bonus apple every this many points, worth this much, alive for this many steps. */ bonusEvery: 5,
    bonusWorth: 5,
    bonusSteps: 34,
    hint: 'Arrow keys, WASD or swipe · edges wrap · space to pause',
    reset: 'New',
    over: 'Ate itself',
    paused: 'Paused'
};
const g2048 = {
    size: 4,
    hint: 'Swipe, arrow keys or WASD',
    reset: 'New',
    over: 'No moves left',
    won: '2048!'
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/content/archive.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ARCHIVE_KINDS",
    ()=>ARCHIVE_KINDS,
    "archive",
    ()=>archive
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$data$2f$archive$2e$json$2e5b$json$5d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/data/archive.json.[json].mjs [app-client] (ecmascript)");
;
const ARCHIVE_KINDS = {
    built: {
        label: 'Built',
        colour: '#A8E6A1'
    },
    watching: {
        label: 'Watching',
        colour: '#FFB4A2'
    },
    reading: {
        label: 'Reading',
        colour: '#A9D6FF'
    },
    listening: {
        label: 'Listening',
        colour: '#D9C2FF'
    },
    tinkering: {
        label: 'tinkering',
        colour: '#FFE0A3'
    },
    found: {
        label: 'Found',
        colour: '#FFC2E2'
    },
    random: {
        label: 'Random',
        colour: '#A9D6FF'
    },
    note: {
        label: 'Note',
        colour: '#E8E6DE'
    }
};
const archive = __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$data$2f$archive$2e$json$2e5b$json$5d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/content/data/archive.json.[json].mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
"use turbopack: no side effects";
const __TURBOPACK__default__export__ = [];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/content/data/experience.json.[json].mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
"use turbopack: no side effects";
const __TURBOPACK__default__export__ = {
    "jobs": [
        {
            "slug": "senior-project-lead",
            "role": "Senior Project Lead",
            "lede": "Led delivery across multiple AI data projects and helped grow the workforce to approximately 3,000 people.",
            "highlights": [
                "Worked directly with 100+ team leads and established reporting and accountability across teams.",
                "Coordinated operational and technical teams around client requirements, quality and delivery expectations.",
                "Improved workflows for attendance, leave, payouts and performance tracking."
            ],
            "stack": [
                "Project Management",
                "Process Management",
                "Performance Tracking"
            ]
        },
        {
            "slug": "project-lead",
            "role": "Project Lead",
            "lede": "Coordinated daily project deployments and delivery across technical evaluations and AI data work.",
            "highlights": [
                "Translated changing requirements into priorities and aligned training, quality and delivery teams.",
                "Monitored performance, quality and productivity while managing multiple projects."
            ],
            "stack": [
                "Project Management",
                "Team Coordination",
                "Performance Tracking"
            ],
            "company": "Ethara AI"
        },
        {
            "slug": "team-lead",
            "role": "Team Lead",
            "lede": "Built teams from the ground up and set up the training and reporting they needed to deliver.",
            "highlights": [
                "Onboarded and trained team members and leads.",
                "Created routines for performance feedback, accountability and day-to-day operations."
            ],
            "stack": [
                "Team Coordination",
                "Process Management"
            ]
        },
        {
            "slug": "software-engineer",
            "role": "Software Engineer",
            "lede": "Started in software development and frontend design before moving into technical project delivery.",
            "highlights": [
                "Worked on software and frontend development and built the technical foundation for later evaluation work."
            ],
            "stack": [
                "React",
                "JavaScript"
            ]
        }
    ],
    "education": [
        {
            "institution": "Medi-Caps University",
            "degree": "B.Tech in Computer Science Engineering",
            "detail": "2020–2024 · CGPA 9.36"
        },
        {
            "institution": "Kendriya Vidyalaya, Panna",
            "detail": "Class XII: 93% · Class X: 86%"
        }
    ],
    "awards": [
        {
            "title": "First place overall",
            "event": "Hackathon / design-a-thon"
        }
    ]
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/content/data/profile.json.[json].mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
"use turbopack: no side effects";
const __TURBOPACK__default__export__ = {
    "profile": {
        "name": "Vanshika Juneja",
        "initials": "VJ",
        "resumePdf": "/vanshika-juneja-resume.pdf",
        "role": {
            "prefix": "Technology,",
            "emphasis": "AI & Operations Leader"
        },
        "location": "Gurugram, Haryana, India",
        "availability": "",
        "email": "vanshikaaaa1010@gmail.com",
        "intro": "My journey has been shaped by learning, taking ownership and figuring things out along the way.",
        "notes": [
            "I started with a background in software development and frontend design, but over time, my work expanded into team leadership, project delivery and AI-related initiatives.",
            "My early AI work included prompt engineering on Dolphin, Flamingo and Bulba. I wrote and refined prompts to guide generative AI systems toward the desired outputs.",
            "I've had the opportunity to build and lead teams from the ground up, establish processes for training, performance, accountability and day-to-day operations, and help teams grow. Much of this involved starting with limited structure, understanding what was missing and finding practical ways to make things work better.",
            "Alongside leadership, I've worked across a wide range of technology and AI projects, including RLHF, multimodal data, rubric-based evaluations, red teaming, code generation, code understanding and AI-assisted frontend development.",
            "These experiences have given me exposure to different technologies, tools and ways of working, often requiring me to learn new concepts quickly and help teams deliver within tight timelines.",
            "I enjoy working with people, building teams, setting up processes, coordinating technical projects and exploring new technologies. I like being involved in turning an idea into something real.",
            "I'm continuously learning and exploring the space between technology, AI, product and leadership. I want to keep growing, take on meaningful challenges and contribute to work that makes a difference.",
            "At university, I was Operations Head for MU-GDSC in 2022, Management Executive for MU-ACM, and Dance Executive for the Cultural Club. I took part in college cultural festivals and helped manage technical events.",
            "Outside technology, I’m a professional Kathak dancer. I graduated from Prayag Sangeet Samiti in 2019 and taught dance for one year. I also enjoy technical and creative writing, public speaking, volunteering and event management."
        ],
        "deskWelcome": "Welcome to my canvas. Open Experience or AI & Data Projects to explore my work.",
        "links": [
            {
                "label": "LinkedIn",
                "href": "https://in.linkedin.com/in/vanshika-juneja-11a194212"
            }
        ],
        "portrait": "/pfp/vanshika-juneja.jpeg"
    },
    "headlineStats": []
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/content/data/projects.json.[json].mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
"use turbopack: no side effects";
const __TURBOPACK__default__export__ = [
    {
        "slug": "technical-evaluations",
        "name": "Technical Evaluations & Google Tool Use",
        "tagline": "Evaluating interactions with Maps, Calendar and related integrations.",
        "kind": "Research",
        "tag": "Tool use",
        "lede": "My early technical evaluation work covered projects involving Google tools and APIs.",
        "highlights": [
            "**Objective.** Assess whether tool use and the resulting responses matched the task requirements.",
            "**My role.** Coordinated operations and project delivery in a technical evaluation environment.",
            "**What the team worked on.** Reviewed evaluation tasks involving Google Maps, Google Calendar and other Google integrations.",
            "**Challenges.** Keeping evaluation criteria consistent across integrations with different behavior.",
            "**Outcome or impact.** The work connected technical tool-use checks with day-to-day review and delivery."
        ],
        "stack": [
            "Team Coordination",
            "Project Management"
        ]
    },
    {
        "slug": "rlhf-and-rubrics",
        "name": "RLHF & Rubric-Based Evaluations",
        "tagline": "Reviewing model responses and preparing evaluation and SFT data.",
        "kind": "Research",
        "tag": "Evaluation",
        "lede": "I led delivery on projects involving human feedback, rubric-based review and supervised fine-tuning data tasks.",
        "highlights": [
            "**Objective.** Apply consistent quality criteria to model responses and reference answers.",
            "**My role.** Led delivery and contributed operational context to evaluation design.",
            "**What the team worked on.** Evaluated model responses against rubrics, worked with golden answers and supported supervised fine-tuning (SFT) data tasks.",
            "**Challenges.** Turning subjective judgments into criteria that reviewers could apply consistently.",
            "**Outcome or impact.** My contribution helped connect evaluation requirements to the review and delivery workflow."
        ],
        "stack": [
            "Process Management",
            "Performance Tracking"
        ]
    },
    {
        "slug": "red-teaming",
        "name": "Red-Teaming Projects",
        "tagline": "Coordinating teams on model safety evaluations.",
        "kind": "Research",
        "tag": "Model safety",
        "lede": "I led project delivery for red-teaming work focused on assessing model behavior.",
        "highlights": [
            "**Objective.** Coordinate safety evaluation work against the agreed scope and requirements.",
            "**My role.** Led teams, clarified requirements and coordinated delivery.",
            "**What the team worked on.** Reviewed model behavior in challenging scenarios and documented observations for evaluation.",
            "**Challenges.** Keeping review and reporting consistent as requirements changed.",
            "**Outcome or impact.** The teams organized safety evaluation findings for delivery against project requirements."
        ],
        "stack": [
            "Team Coordination",
            "Project Management"
        ]
    },
    {
        "slug": "code-evaluation",
        "name": "Code-Related AI Projects",
        "tagline": "Coordinating code generation, understanding and refactoring evaluations.",
        "kind": "Research",
        "tag": "Code evaluation",
        "lede": "I led delivery on technical evaluation projects involving code and containerized workflows.",
        "highlights": [
            "**Objective.** Evaluate code-related outputs against technical and task requirements.",
            "**My role.** Led projects, coordinated technical work and helped teams understand the evaluation tasks.",
            "**What the team worked on.** Worked on code generation, understanding, refactoring and evaluation, with Docker-related tasks and exposure to Python, Go, Rust, C++, Java and C.",
            "**Challenges.** Aligning review approaches across languages and varied execution environments.",
            "**Outcome or impact.** Teams delivered technical reviews across a range of code tasks and environments."
        ],
        "stack": [
            "Docker",
            "Python"
        ]
    },
    {
        "slug": "ai-assisted-frontend",
        "name": "Frontend & AI-Assisted Development",
        "tagline": "Building and assessing functional interfaces with prompt-driven workflows.",
        "kind": "Research",
        "tag": "Frontend",
        "lede": "This work combined frontend development and AI-assisted website generation.",
        "highlights": [
            "**Objective.** Turn prompts into functional websites that meet the brief.",
            "**My role.** Contributed frontend context and helped coordinate technical delivery.",
            "**What the team worked on.** Used Cursor, prompt-based website generation and different frontend technologies to build and check functional interfaces.",
            "**Challenges.** Checking behavior alongside appearance as generated interfaces were revised.",
            "**Outcome or impact.** The work brought prompt-based generation and functional frontend review into the same delivery workflow."
        ],
        "stack": [
            "Cursor",
            "React",
            "JavaScript"
        ]
    },
    {
        "slug": "multimodal-ai",
        "name": "Multimodal AI Projects",
        "tagline": "Evaluating generated and transformed image, video and audio outputs.",
        "kind": "Research",
        "tag": "Multimodal",
        "lede": "I worked across AI projects involving multiple media formats and generation workflows.",
        "highlights": [
            "**Objective.** Assess generated media against prompts and modality-specific requirements.",
            "**My role.** Helped coordinate evaluation and delivery across teams.",
            "**What the team worked on.** Evaluated images, video and audio across text-to-image, text-to-video, text-to-audio, image-to-video and video-to-audio tasks.",
            "**Challenges.** Applying consistent quality expectations across outputs that require different kinds of review.",
            "**Outcome or impact.** Teams applied prompt and quality checks across multiple generation and transformation workflows."
        ],
        "stack": [
            "Team Coordination",
            "Process Management"
        ]
    },
    {
        "slug": "video-and-audio-data",
        "name": "Video & Audio Data Projects",
        "tagline": "Coordinating sourcing, generation and quality review under tight timelines.",
        "kind": "Research",
        "tag": "Media operations",
        "lede": "I coordinated large teams on video and audio data deliveries with demanding timelines and quality requirements.",
        "highlights": [
            "**Objective.** Prepare source material and evaluate generated outputs for clarity and instruction adherence.",
            "**My role.** Coordinated sourcing, processing, review and delivery across teams.",
            "**What the team worked on.** Compared model outputs, sourced suitable non-copyrighted material, cropped and upscaled clips, and checked prompt adherence and visual clarity.",
            "**Challenges.** Balancing sourcing constraints and detailed quality checks with large-scale coordination and tight delivery windows.",
            "**Outcome or impact.** The workflow brought sourcing, media preparation, output comparison and quality review together for delivery."
        ],
        "stack": [
            "Team Coordination",
            "Process Management",
            "Performance Tracking"
        ]
    },
    {
        "slug": "earlier-frontend-projects",
        "name": "Earlier Frontend Projects",
        "tagline": "Six projects from my early frontend work.",
        "kind": "Product",
        "category": "frontend",
        "tag": "Earlier work",
        "lede": "A look back at the websites and interfaces I worked on before moving into technical project delivery and AI operations.",
        "highlights": [
            "**AlgoAlchemy.** Frontend development with Next.js, React, Styled Components and TypeScript, using Vercel.",
            "**Diagnostics Hub.** Built static and dynamic pages in React.",
            "**InstaLearn.** Contributed to the frontend and landing page of an AI-integrated learning platform.",
            "**VogueEco.** Contributed to UI development, content curation and presentations. The frontend used React, Tailwind CSS and JavaScript.",
            "**Book Store.** Built a bookstore website with HTML, CSS and JavaScript.",
            "**Company Brand Website.** Developed the frontend with React, Styled Components and TypeScript."
        ],
        "stack": []
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/content/data/site.json.[json].mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
"use turbopack: no side effects";
const __TURBOPACK__default__export__ = {
    "openTo": "",
    "headline": {
        "lead": "Technology,",
        "emphasis": "AI & Operations Leader",
        "tail": ""
    },
    "seeWork": "See the work",
    "toDesk": "Explore the canvas",
    "toDeskBadge": "Desktop",
    "nav": {
        "about": "About",
        "skills": "Skills",
        "experience": "Experience",
        "work": "Work",
        "contact": "Contact",
        "desk": "The desk",
        "sectionsLabel": "Sections",
        "topLabel": "Top of page",
        "openMenu": "Open menu",
        "closeMenu": "Close menu",
        "backToTop": "Back to top"
    },
    "resume": {
        "short": "Résumé",
        "long": " PDF ↓"
    },
    "theme": {
        "toDark": "Switch to dark",
        "toLight": "Switch to light"
    },
    "about": {
        "eyebrow": "About",
        "title": "Hi there!",
        "portraitPending": "Portrait goes here",
        "portraitAlt": "Vanshika Juneja"
    },
    "portraitEgg": {
        "taps": 10,
        "question": "What's 2 + 2?",
        "inputLabel": "Your answer",
        "submit": "Answer",
        "wrong": "Nope. Try again.",
        "dismiss": "Never mind",
        "answers": [
            "aloo",
            "aalu"
        ],
        "caption": "sher bacha",
        "hiddenAlt": "Vanshika Juneja, off duty",
        "flipBack": "Flip back"
    },
    "skills": {
        "eyebrow": "Toolbox",
        "title": "What I work with"
    },
    "experience": {
        "eyebrow": "Experience",
        "title": "Career progression",
        "indexLabel": "Roles",
        "expand": "Show details",
        "collapse": "Hide details"
    },
    "work": {
        "eyebrow": "Selected work",
        "title": "AI & Data Projects",
        "lede": "Case studies in AI evaluation, data operations and technical delivery.",
        "readMore": "Read the case study",
        "shotPending": "No screenshot yet",
        "frontendTitle": "Earlier work"
    },
    "credentials": {
        "eyebrow": "Background",
        "title": "Education and achievements",
        "education": "Education",
        "awards": "Awards",
        "writing": "Writing",
        "writingEmpty": "No articles published yet.",
        "archiveEmpty": "No archive entries yet."
    },
    "closer": {
        "eyebrow": "Contact",
        "title": "Let’s get\nin touch.",
        "body": "For conversations about AI operations, project delivery or working together, reach me by email or LinkedIn.",
        "plainVersion": "Plain text version"
    },
    "door": {
        "title": "Explore the interactive portfolio",
        "body": "Open the canvas to browse my work in movable windows.",
        "scores": "Play a few games or leave a note.",
        "hidden": "Pan around to see what else you can find.",
        "action": "Open the canvas",
        "note": "Only Desktops supported. This place has a lot going on."
    },
    "footer": {
        "note": "Thanks for scrolling all the way down :)",
        "inspiredLead": "Inspired by",
        "inspiredShell": "yevtam.com",
        "inspiredShellUrl": "https://yevtam.com",
        "inspiredShellFor": "(dock, cursor)",
        "inspiredJoin": "and",
        "inspiredSurface": "vanshika-juneja.xyz",
        "inspiredSurfaceUrl": "https://www.vanshika-juneja.xyz/",
        "inspiredSurfaceFor": "(type, borders, shadows)",
        "inspiredRest": "Original portfolio and canvas by",
        "originalCreator": "Vanshika Juneja",
        "originalCreatorUrl": ""
    },
    "desk": {
        "exit": "The site",
        "tabSuffix": "the canvas"
    },
    "workPage": {
        "allWork": "All work",
        "home": "Home",
        "indexTitle": "Selected Work",
        "indexLede": "AI and data case studies alongside earlier frontend projects.",
        "overview": "Project overview",
        "frontendDetails": "Project details",
        "whatItDoes": "How the work was delivered",
        "builtWith": "Tools and skills",
        "shots": "Screenshots",
        "backToWork": "Back to all work"
    },
    "heroSupport": "Building teams, leading technology initiatives, and bringing ideas to life through people, processes and technology."
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/content/data/stack.json.[json].mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
"use turbopack: no side effects";
const __TURBOPACK__default__export__ = [
    {
        "label": "Languages",
        "tools": [
            {
                "name": "Python",
                "logo": "/logos/python-original.svg"
            },
            {
                "name": "TypeScript",
                "logo": "/logos/Typescript.svg"
            },
            {
                "name": "JavaScript",
                "logo": "/logos/javascript-original.svg"
            },
            {
                "name": "Java (Basic)",
                "logo": "/logos/java-original.svg"
            }
        ]
    },
    {
        "label": "Frameworks & Runtimes",
        "tools": [
            {
                "name": "React",
                "logo": "/logos/react-original.svg"
            },
            {
                "name": "Next.js",
                "logo": "/logos/nextjs-original.svg"
            },
            {
                "name": "Node.js",
                "logo": "/logos/nodejs-original.svg"
            }
        ]
    },
    {
        "label": "Databases",
        "tools": [
            {
                "name": "MySQL",
                "logo": "/logos/mysql-original.svg"
            }
        ]
    },
    {
        "label": "Cloud & DevOps",
        "tools": [
            {
                "name": "Docker",
                "logo": "/logos/docker-original.svg"
            },
            {
                "name": "Git",
                "logo": "/logos/git-original.svg"
            },
            {
                "name": "AWS",
                "logo": "/logos/amazonwebservices-original-wordmark.svg"
            },
            {
                "name": "GitHub Actions",
                "logo": "/logos/github-original.svg"
            }
        ]
    },
    {
        "label": "AI Tools & Models",
        "tools": [
            {
                "name": "ChatGPT"
            },
            {
                "name": "Claude"
            },
            {
                "name": "Gemini"
            },
            {
                "name": "Cursor"
            },
            {
                "name": "Nano Banana"
            },
            {
                "name": "Seedance"
            }
        ]
    },
    {
        "label": "Tools & Management",
        "tools": [
            {
                "name": "Google Workspace"
            },
            {
                "name": "Google Sheets"
            },
            {
                "name": "Google Docs"
            },
            {
                "name": "Google Slides"
            },
            {
                "name": "Google Drive"
            },
            {
                "name": "Microsoft Teams"
            },
            {
                "name": "Workflow Automation"
            },
            {
                "name": "Process Management"
            },
            {
                "name": "Team Coordination"
            },
            {
                "name": "Performance Tracking"
            },
            {
                "name": "Project Management"
            }
        ]
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/content/data/writing.json.[json].mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
"use turbopack: no side effects";
const __TURBOPACK__default__export__ = [];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/content/eggs.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Easter eggs — the terminal and the card in deep space.
 *
 * Copy only. See CLAUDE.md: nothing in `components/` should contain a sentence.
 */ __turbopack_context__.s([
    "deepSpace",
    ()=>deepSpace,
    "terminal",
    ()=>terminal
]);
const deepSpace = {
    lede: 'You went looking!',
    body: 'Most people never pan this far out. There\'s nothing useful here, thats the point :)',
    claim: 'I found it',
    /** `{n}` is the number of OTHER people, so these read naturally at 0, 1 and many. */ claimedFirst: "You're the first",
    claimedOne: 'You and one other',
    claimedMany: 'You and {n} others',
    soFar: '{n} so far',
    /** World coordinates. Far enough out that you only arrive here on purpose. */ at: {
        x: 3800,
        y: -2400
    }
};
const terminal = {
    boot: 'canvas 1.0 — type `help` for commands',
    prompt: '$',
    unknown: (cmd)=>`${cmd}: command not found`,
    help: [
        'help              this',
        'whoami            who built this',
        'ls                every card on the canvas',
        'open <card>       open one of them',
        'theme <name>      set the theme, or `theme list`',
        'eggs              what you have found',
        'sudo              no',
        'clear             wipe the scrollback'
    ],
    whoami: 'Vanshika Juneja',
    sudo: 'nice try',
    cleared: '',
    themeUsage: 'usage: theme <name> · try `theme list`',
    themeSet: (id)=>`theme set to ${id}`,
    themeUnknown: (id)=>`no theme called ${id}`,
    openUsage: 'usage: open <card> · try `ls`',
    openUnknown: (id)=>`no card called ${id}`,
    opened: (id)=>`opening ${id}`,
    eggsNone: 'nothing found yet. keep poking.',
    /*
   * The magic word from Colossal Cave, 1977, which teleported you between two points and is the
   * oldest easter egg in software. It does nothing here either — that is the joke, and the
   * response is the same one the original gives when you say it in the wrong place.
   */ xyzzy: 'nothing happens.'
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/content/experience.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "awards",
    ()=>awards,
    "education",
    ()=>education,
    "jobs",
    ()=>jobs
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$data$2f$experience$2e$json$2e5b$json$5d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/data/experience.json.[json].mjs [app-client] (ecmascript)");
;
/*
 * The data lives in `content/data/experience.json` — edit it at /edit, or by hand. Field help is in
 * `content/schema/index.ts`. This file only gives it a type.
 *
 * The cast goes through `unknown` on purpose: the type is declared here, never inferred from
 * the JSON's current contents — or a valid edit (emptying a list) would change the type and fail
 * the build. `validateSet` checks the data against the schema at build time instead.
 */ const data = __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$data$2f$experience$2e$json$2e5b$json$5d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"];
const jobs = data.jobs;
const education = data.education;
const awards = data.awards;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/content/index.ts [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
/**
 * Single import point for all site content.
 *
 *   import { profile, projects } from '@/content'
 *
 * Nothing in `components/` should hardcode copy — if you find yourself typing a sentence
 * into a component, it belongs in one of these files instead.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/types.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$profile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/profile.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$projects$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/projects.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$experience$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/experience.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$writing$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/writing.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$archive$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/archive.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$stack$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/stack.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$apps$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/apps.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$mobile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/mobile.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$site$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/site.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$tutorial$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/tutorial.ts [app-client] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/content/mobile.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Copy for `/canvas` on a phone.
 *
 * The desk is not usable on a touch screen, and the two previous attempts at working around that
 * are both gone: the résumé-first landing (the scrolling site at `/` is that now) and the
 * cut-down touch shell (it was never finished, and a half-canvas is worse than an honest no).
 *
 * So a phone gets one screen that says so, and points at the switch every mobile browser already
 * has. No browser is named: the wording differs — Chrome says "Desktop site", Safari "Request
 * Desktop Website" — and guessing wrong is worse than describing the shape of it.
 */ __turbopack_context__.s([
    "mobile",
    ()=>mobile
]);
const mobile = {
    /** Under the hero on the front page, and on the canvas notice. */ heroNote: 'Best viewed on desktop',
    /** The `/canvas` notice, on a phone. */ onlyDesktopTitle: 'This part is desktop only',
    onlyDesktopBody: 'The desk is an infinite canvas — windows you drag around, pan and zoom. It needs a pointer and room to move, and a phone has neither.',
    onlyDesktopTry: 'Want to try it anyway? Turn on desktop site in your browser’s menu and reload this page.',
    onlyDesktopBack: 'Back to the site'
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/content/notes.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * The notes wall — a public guestbook.
 *
 * Copy only. See CLAUDE.md: nothing in `components/` should contain a sentence.
 */ __turbopack_context__.s([
    "NAME_MAX",
    ()=>NAME_MAX,
    "NOTE_MAX",
    ()=>NOTE_MAX,
    "notesCopy",
    ()=>notesCopy
]);
const notesCopy = {
    lede: 'Leave something behind.',
    placeholder: 'Say something…',
    namePlaceholder: 'Name (optional)',
    submit: 'Pin it',
    submitting: 'Pinning…',
    empty: 'Nothing here yet',
    emptyHint: 'Be the first to pin a note.',
    loading: 'Reading the wall…',
    error: "That didn't post. Try again in a moment.",
    rateLimited: 'Easy — give it a minute before the next one.',
    anon: 'anon'
};
const NOTE_MAX = 180;
const NAME_MAX = 24;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/content/profile.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "headlineStats",
    ()=>headlineStats,
    "profile",
    ()=>profile
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$data$2f$profile$2e$json$2e5b$json$5d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/data/profile.json.[json].mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$experience$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/experience.ts [app-client] (ecmascript)");
;
;
const data = __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$data$2f$profile$2e$json$2e5b$json$5d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"];
const profile = data.profile;
/**
 * Numbers computed from the content rather than typed, so they cannot fall out of step with it.
 * A stat in the JSON with `"derived": "wins"` becomes the number of awards.
 */ const DERIVED = {
    wins: ()=>String(__TURBOPACK__imported__module__$5b$project$5d2f$content$2f$experience$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["awards"].length)
};
const headlineStats = data.headlineStats.map((s)=>({
        value: s.derived ? DERIVED[s.derived]?.() ?? '' : s.value ?? '',
        label: s.label
    }));
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/content/projects.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "aiProjects",
    ()=>aiProjects,
    "frontendProjects",
    ()=>frontendProjects,
    "projects",
    ()=>projects
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$data$2f$projects$2e$json$2e5b$json$5d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/data/projects.json.[json].mjs [app-client] (ecmascript)");
;
const projects = __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$data$2f$projects$2e$json$2e5b$json$5d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"];
const ordered = [
    ...projects
].sort((a, b)=>(b.year ?? 0) - (a.year ?? 0));
const aiProjects = ordered.filter((project)=>project.category !== 'frontend');
const frontendProjects = ordered.filter((project)=>project.category === 'frontend');
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/content/props.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Notes left on the desk.
 *
 * Not cards and not easter eggs — paper, parked at fixed world coordinates, that you only meet by
 * panning somewhere you had no particular reason to go. The canvas is a desk, and a desk with
 * nothing on it but neatly stacked windows is a rendering of a desk rather than one that has
 * been used.
 *
 * Only notes. There were coffee rings and a biro scribble here, then a drawer's worth of objects
 * — a pencil, a paperclip, an eraser, a resistor. All of it was texture: you pan a long way, you
 * find a AA battery, and it has nothing to say to you. A note is the only thing on a desk that
 * answers back, which is the only reason any of this is worth walking to.
 *
 * They are scenery: `pointer-events: none`, absent from `takenRects`, so they never block a drag,
 * never shift a card's placement, and never drag the framing out when you fit everything. A card
 * may well land on top of one. That is what happens to a note.
 *
 * Scattered in different directions on purpose, so they are found one at a time rather than as a
 * pile, and far enough out that finding one is an accident worth having. They sat at about half
 * this distance first and turned up too readily — a note you meet on your way somewhere is just
 * furniture. These are all roughly 3.5k from the origin, against the deep-space card's 4.5k, so
 * the card is still the thing at the end of the longest walk.
 */ /** Pad colours. A pad does not restyle itself to match the desk, so these hold on every theme. */ __turbopack_context__.s([
    "props",
    ()=>props
]);
const props = [
    // south-west
    {
        id: 'note-ship',
        tint: 'yellow',
        x: -2700,
        y: 2150,
        rotate: -3,
        lines: [
            'note to self',
            'pls stop adding random stuff that no one will ever see'
        ]
    },
    /*
   * The reply, stuck ON the note it answers rather than beside it.
   *
   * Beside it, it read as a second unrelated note. Overlapping the corner — smaller, tilted the
   * other way, and painted after so it lands on top — is what makes it obviously an answer:
   * somebody physically slapped this onto that.
   */ {
        id: 'note-shush',
        tint: 'pink',
        x: -2592,
        y: 2238,
        rotate: 9,
        glyph: '🤫'
    },
    // north-west
    {
        id: 'note-tests',
        tint: 'pink',
        x: -3700,
        y: -2050,
        rotate: 2,
        lines: [
            'quick question (tough)',
            "what's 2 + 2?"
        ]
    },
    // due north, the one that acknowledges you got here
    {
        id: 'note-hello',
        tint: 'green',
        x: 280,
        y: -3400,
        rotate: 3,
        lines: [
            'are you bored?',
            'do you like mindlessly panning around, or is this your idea of fun?'
        ]
    },
    // north-east, on the road out to the deep-space card
    {
        id: 'note-further',
        tint: 'yellow',
        x: 3050,
        y: -1900,
        rotate: -2,
        lines: [
            'did you drink water today?',
            'go drink some'
        ]
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/content/site.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "site",
    ()=>site
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$data$2f$site$2e$json$2e5b$json$5d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/data/site.json.[json].mjs [app-client] (ecmascript)");
;
const site = __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$data$2f$site$2e$json$2e5b$json$5d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/content/stack.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "toolGroups",
    ()=>toolGroups,
    "toolsByName",
    ()=>toolsByName
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$data$2f$stack$2e$json$2e5b$json$5d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/data/stack.json.[json].mjs [app-client] (ecmascript)");
;
const toolGroups = __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$data$2f$stack$2e$json$2e5b$json$5d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"];
const toolsByName = new Map(toolGroups.flatMap((g)=>g.tools.map((t)=>[
            t.name,
            t
        ])));
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/content/tutorial.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * The tutorial card.
 *
 * Copy only. The canvas has a lot of interaction that is invisible until someone tells you —
 * the corner hint carries three of them and then dismisses itself forever, which is right for a
 * nudge and useless as a reference. This is the reference.
 *
 * Modifier keys are written out as `⌘/Ctrl` rather than detected. Sniffing the platform to pick
 * one would either run on the client — a hydration mismatch, which is exactly how the previous
 * build produced React #418 — or force this card to become a client component for the sake of
 * one glyph. The corner hint already spells both out, so this matches it.
 */ __turbopack_context__.s([
    "tutorial",
    ()=>tutorial
]);
const tutorial = {
    lede: 'It behaves like a desk. Nothing here is a page.',
    /**
   * The first-run tour, above the dock.
   *
   * Four steps, in the order someone actually needs them: how to move, how to see everything,
   * where cards come from, and the shortcut that replaces all of it once you know your way
   * around. Anything past four is a manual, and the manual is this card.
   */ coach: {
        stepOf: (n, total)=>`${n} of ${total}`,
        next: 'Next',
        done: 'Got it',
        skip: 'Skip',
        steps: [
            {
                title: 'This is a desk, not a page',
                body: 'Drag the background to move around. Nothing scrolls here — everything is just somewhere.'
            },
            {
                title: 'Zoom out to see the lot',
                body: '⌘/Ctrl + scroll zooms, and F fits everything on screen at once when you lose your bearings.'
            },
            {
                title: 'The dock opens cards',
                body: 'Every icon down here is a card. Click to open it, click again to put it away. Drag a card by its title bar.',
                tail: true
            },
            {
                title: 'Or just ask for it',
                body: '⌘/Ctrl + K lists every card and action by name, which is faster than hunting once you know what you want.'
            }
        ]
    },
    /**
   * Shown once the desk is genuinely crowded, and not before.
   *
   * Arrange is useless advice on the three cards you open with — there is nothing to tidy — and
   * a tip that arrives before the problem does is one more thing to dismiss. It retires itself
   * the moment any arrangement is run.
   */ arrangeTip: {
        badge: 'Tip',
        title: 'Getting crowded',
        body: 'Try Arrange in the top bar — five ways to tidy the desk, or deal it again.',
        dismiss: 'Dismiss'
    },
    groups: [
        {
            label: 'Moving around',
            moves: [
                {
                    keys: 'drag',
                    what: 'the background pans the whole canvas'
                },
                {
                    keys: 'middle-drag',
                    what: 'pans from anywhere, including straight over a card'
                },
                {
                    keys: '⌘/Ctrl + scroll',
                    what: 'zoom in and out — or pinch, on a trackpad'
                },
                {
                    keys: 'scroll',
                    what: 'pan up, down and sideways'
                },
                {
                    keys: 'double-click',
                    what: 'on the top bar of a card, flies you into it; again flies you back'
                }
            ]
        },
        {
            label: 'Cards',
            moves: [
                {
                    keys: 'drag',
                    what: 'pick a card up and put it anywhere'
                },
                {
                    keys: 'click',
                    what: 'a dock icon opens it, or closes it if it is out'
                },
                {
                    keys: 'Go to',
                    what: 'the top bar lists what is open and takes you to it'
                },
                {
                    keys: 'Arrange',
                    what: 'five ways to tidy the desk, or deal it again'
                }
            ]
        },
        {
            label: 'Shortcuts',
            moves: [
                {
                    keys: '⌘/Ctrl + K',
                    what: 'every card and action, by name'
                },
                {
                    keys: 'Esc',
                    what: 'closes the card on top of the pile'
                },
                {
                    keys: '0  or  F',
                    what: 'fit everything on screen'
                },
                {
                    keys: '+  /  −',
                    what: 'zoom, without reaching for a modifier'
                }
            ]
        }
    ],
    /** Shown last. There are eggs, and saying so is more fun than leaving them undiscovered. */ footLabel: 'Also',
    foot: 'There are nine things hidden on the page, try the Konami Code (¬‿¬)'
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/content/types.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Content shapes.
 *
 * Everything on the site is generated from the files in this folder. No copy lives in a
 * component. To change what the site says, edit content — never `components/`.
 *
 * Each file uses `satisfies`, so TypeScript checks the shape without widening the types:
 * a typo in a field name is a red squiggle, and `npm run check` additionally verifies the
 * things types can't (missing images, duplicate slugs, unknown tool names).
 */ /** A stable url-safe id. Used for image paths and card ids, so changing one is a rename. */ __turbopack_context__.s([]);
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/content/visitors.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * The visitors card.
 *
 * Copy and configuration only — the numbers are counted in `lib/store.ts` and served by
 * `app/api/visitors/route.ts`. See CLAUDE.md: nothing in `components/` should contain a sentence.
 */ __turbopack_context__.s([
    "visitors",
    ()=>visitors
]);
const visitors = {
    /**
   * `{n}` is replaced with the all-time unique count; the other two avoid "1 people".
   *
   * All three must fit ONE line beside the live pill. The card's height is measured from the
   * skeleton, which is one line — a lede that wraps makes the real card taller than the box
   * every placement calculation was given.
   */ lede: '{n} people have opened this canvas.',
    ledeOne: 'One other person has been here.',
    ledeNone: 'You are the first one here.',
    /** `{n}` is how many people loaded a page in the last five minutes, you included. */ online: '{n} here now',
    onlineOne: 'just you',
    /** `{n}` is the length of the chart window. */ chartStart: '{n} days ago',
    chartEnd: 'today',
    /** `{n}` is how many countries are not shown as their own chip. */ moreCountries: '+{n} more',
    stats: {
        today: 'today',
        views: 'views',
        perVisitor: 'views each',
        countries: 'countries'
    },
    /**
   * Your own history. Counted in your browser's localStorage and never sent anywhere — the
   * server has no idea which of its visitors you are, and that is the point of saying so.
   */ youFirst: 'Your first time here. This line is counted in your browser, not on the server.',
    /** `{nth}` becomes 2nd / 3rd / 11th, `{ago}` becomes one of the spans below. */ you: 'Your {nth} visit — the first was {ago}.',
    ago: {
        today: 'earlier today',
        yesterday: 'yesterday',
        /** `{n}` days, then weeks, then months. */ days: '{n} days ago',
        weeks: '{n} weeks ago',
        months: '{n} months ago'
    },
    /**
   * English ordinal suffixes, keyed by `Intl.PluralRules(type: 'ordinal')`. A table rather than a
   * hardcoded 'th' because "your 3th visit" is exactly the kind of thing nobody proofreads.
   */ ordinals: {
        one: 'st',
        two: 'nd',
        few: 'rd',
        other: 'th'
    },
    /** Shown while the first fetch is in flight. Same shape as the real thing, so nothing jumps. */ loading: 'Counting…',
    /** Shown when no shared store is configured, matching the contributions card's empty state. */ empty: 'Counting is off right now',
    emptyHint: 'This card needs the shared store. Everything else on the canvas works without it.'
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/content/writing.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "posts",
    ()=>posts
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$data$2f$writing$2e$json$2e5b$json$5d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/data/writing.json.[json].mjs [app-client] (ecmascript)");
;
const posts = __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$data$2f$writing$2e$json$2e5b$json$5d2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/admission.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DWELL_MS",
    ()=>DWELL_MS,
    "SESSION_KEY",
    ()=>SESSION_KEY,
    "browserGate",
    ()=>browserGate,
    "createGate",
    ()=>createGate,
    "isAdmitted",
    ()=>isAdmitted,
    "onDecision",
    ()=>onDecision,
    "whenAdmitted",
    ()=>whenAdmitted
]);
/**
 * The site's one admission gate. Every counter waits on it: the visit ping, card opens and
 * analytics events. Nothing is sent to any of them until a browser has been admitted.
 *
 * A page load is admitted when all three hold:
 *
 *   1. a **trusted** physical input arrives (`pointerdown`, `keydown`, `wheel` or `touchstart`
 *      with `isTrusted`), so `dispatchEvent` from a script can never unlock it;
 *   2. the browser does not admit to automation (`navigator.webdriver` is not true);
 *   3. the page is still open `DWELL_MS` after the gate armed. A script grabs a page and leaves in
 *      a second or two; a person who leaves inside eight seconds was not reading either.
 *
 * This is the rule `<VisitPing/>` has used since 28e257f. What changed is that it is now shared:
 * `/api/opens` used to count from the first card open with no gate at all, so the scraper fleet
 * the visit gate was built against still filled the opens table and the referrers. One gate for
 * every counter is the fix.
 *
 * **One admission per tab session.** Once a tab is admitted, a flag in `sessionStorage` says so,
 * and a later full page load in the same tab is admitted at once (unless it says it is automated),
 * so events from a reload or a hard navigation are not held back for another eight seconds. The
 * flag is a boolean, never sent anywhere, and dies with the tab: it identifies nobody.
 *
 * Each page load still makes its own **decision** from its own input and dwell. That is what the
 * visit ping reports, so "views" keeps meaning what it always has: page loads that passed the
 * gate. Queues ask `whenAdmitted`, which is the session-wide answer.
 *
 * `scroll` is deliberately not an input: `window.scrollTo` for lazy content fires it, and a wheel
 * never does. The listeners are on `window`, capture phase, so nothing that stops propagation (the
 * smooth scroller takes wheel events) can starve them.
 *
 * Pure apart from `browserGate()`, which binds it to the real window; `createGate` takes its
 * environment so `lib/admission.test.ts` can drive it with a fake clock and fake events.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ping$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/ping.ts [app-client] (ecmascript)");
;
const DWELL_MS = 8000;
const SESSION_KEY = 'canvas.admitted';
function createGate(env) {
    let armed = false;
    let t0 = 0;
    let admitted = false;
    let decision = null;
    const decided = [];
    const waiting = [];
    const admit = ()=>{
        if (admitted) return;
        admitted = true;
        for (const cb of waiting.splice(0))cb();
    };
    const fire = (e)=>{
        if (!e.isTrusted) return;
        for (const type of __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ping$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INPUT_TYPES"])env.unlisten(type, fire);
        const input = Math.max(0, Math.round(env.now() - t0));
        const via = e.type;
        const decide = ()=>{
            const webdriver = env.webdriver();
            decision = {
                admitted: !webdriver,
                via,
                input,
                webdriver
            };
            if (decision.admitted) {
                try {
                    env.sessionSet();
                } catch  {
                /* storage disabled: admitted for this page load only */ }
                admit();
            }
            for (const cb of decided.splice(0))cb(decision);
        };
        const left = DWELL_MS - (env.now() - t0);
        if (left <= 0) decide();
        else env.later(decide, left);
    };
    const arm = ()=>{
        if (armed) return;
        armed = true;
        t0 = env.now();
        let before = false;
        try {
            before = env.sessionGet();
        } catch  {
        /* private mode, or storage disabled outright */ }
        // a forged flag still cannot admit a browser that says it is automated
        if (before && !env.webdriver()) admitted = true;
        for (const type of __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ping$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INPUT_TYPES"])env.listen(type, fire);
    };
    return {
        onDecision (cb) {
            arm();
            if (decision) cb(decision);
            else decided.push(cb);
        },
        whenAdmitted (cb) {
            arm();
            if (admitted) cb();
            else waiting.push(cb);
        },
        isAdmitted () {
            arm();
            return admitted;
        }
    };
}
let gate = null;
function browserGate() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    if (gate) return gate;
    const opts = {
        capture: true,
        passive: true
    };
    gate = createGate({
        now: ()=>performance.now(),
        listen: (type, fn)=>addEventListener(type, fn, opts),
        unlisten: (type, fn)=>removeEventListener(type, fn, opts),
        later: (fn, ms)=>void setTimeout(fn, ms),
        webdriver: ()=>navigator.webdriver === true,
        sessionGet: ()=>sessionStorage.getItem(SESSION_KEY) === '1',
        sessionSet: ()=>sessionStorage.setItem(SESSION_KEY, '1')
    });
    return gate;
}
function onDecision(cb) {
    browserGate()?.onDecision(cb);
}
function whenAdmitted(cb) {
    browserGate()?.whenAdmitted(cb);
}
function isAdmitted() {
    return browserGate()?.isAdmitted() ?? false;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/ambience.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "STATIONS",
    ()=>STATIONS,
    "getAmbienceServerSnapshot",
    ()=>getAmbienceServerSnapshot,
    "getAmbienceSnapshot",
    ()=>getAmbienceSnapshot,
    "playAmbience",
    ()=>playAmbience,
    "resumeAmbienceOnFirstGesture",
    ()=>resumeAmbienceOnFirstGesture,
    "setAmbienceMaster",
    ()=>setAmbienceMaster,
    "setAmbienceVolume",
    ()=>setAmbienceVolume,
    "shuffleStation",
    ()=>shuffleStation,
    "stopAmbience",
    ()=>stopAmbience,
    "subscribeAmbience",
    ()=>subscribeAmbience
]);
'use client';
const LOCAL_STATION = {
    id: 'canvas-loop',
    label: 'Canvas Loop',
    blurb: 'soft keys, built in',
    url: '/audio/canvas-ambience.mp3',
    loop: true
};
const STATIONS = [
    LOCAL_STATION,
    {
        id: 'chillhop',
        label: 'Chillhop',
        blurb: 'jazzy hip-hop instrumentals',
        url: 'https://ilm.stream35.radiohost.de/ilm_ilovechillhop_mp3-192'
    },
    {
        id: 'reyfm',
        label: 'REYFM Lofi',
        blurb: 'mellow, beat-driven',
        url: 'https://listen.reyfm.de/lofi_128kbps.mp3'
    },
    {
        id: 'plaza',
        label: 'Nightwave Plaza',
        blurb: 'vaporwave, late-night mall',
        url: 'https://radio.plaza.one/mp3'
    },
    {
        id: 'isekoi',
        label: 'Chill Zone',
        blurb: 'anime-adjacent chill',
        url: 'https://public.isekoi-radio.com/listen/chill/radio.mp3'
    }
];
const KEY_ON = 'canvas.ambience';
const KEY_STATION = 'canvas.station';
const KEY_VOL = 'canvas.ambienceVolume';
let el = null;
let playbackRequest = 0;
let state = {
    playing: false,
    loading: false,
    station: STATIONS[0],
    volume: 0.5,
    error: null
};
let loaded = false;
const listeners = new Set();
const emit = ()=>{
    for (const l of listeners)l();
};
const set = (patch)=>{
    state = {
        ...state,
        ...patch
    };
    emit();
};
function element() {
    if (el) return el;
    el = new Audio();
    el.preload = 'none';
    /*
   * Kept in the document rather than floating as a detached object. A detached element plays
   * fine, but nothing — devtools, the browser's media controls, or a test — can observe it,
   * which is how a master-volume bug went unnoticed. `hidden` keeps it out of layout and off
   * the accessibility tree.
   */ el.hidden = true;
    el.setAttribute('aria-hidden', 'true');
    document.body.appendChild(el);
    el.volume = state.volume * master;
    const audio = el;
    audio.addEventListener('playing', ()=>{
        if (!audio.paused && (state.playing || state.loading)) set({
            playing: true,
            loading: false,
            error: null
        });
    });
    audio.addEventListener('waiting', ()=>{
        if (state.playing) set({
            loading: true
        });
    });
    audio.addEventListener('error', ()=>{
        if (!state.playing) return;
        if (state.station === LOCAL_STATION) {
            set({
                playing: false,
                loading: false,
                error: 'Station unavailable'
            });
        } else {
            void playAmbience(LOCAL_STATION);
        }
    });
    return el;
}
function subscribeAmbience(l) {
    listeners.add(l);
    return ()=>listeners.delete(l);
}
function getAmbienceSnapshot() {
    if (!loaded) {
        loaded = true;
        try {
            const id = localStorage.getItem(KEY_STATION);
            const savedVolume = localStorage.getItem(KEY_VOL);
            const vol = savedVolume === null ? 0.5 : Number(savedVolume);
            state = {
                ...state,
                station: STATIONS.find((s)=>s.id === id) ?? STATIONS[0],
                volume: Number.isFinite(vol) ? Math.min(1, Math.max(0, vol)) : 0.5
            };
        } catch  {
        /* private mode */ }
    }
    return state;
}
const SERVER = {
    playing: false,
    loading: false,
    station: STATIONS[0],
    volume: 0.5,
    error: null
};
const getAmbienceServerSnapshot = ()=>SERVER;
function stopAmbience() {
    ++playbackRequest;
    set({
        playing: false,
        loading: false,
        error: null
    });
    if (el) {
        el.pause();
        el.removeAttribute('src');
        el.load();
    }
    try {
        localStorage.setItem(KEY_ON, 'off');
    } catch  {}
}
async function playAmbience(station = state.station) {
    const a = element();
    const request = ++playbackRequest;
    try {
        localStorage.setItem(KEY_STATION, station.id);
        localStorage.setItem(KEY_ON, 'on');
    } catch  {}
    const sources = station === LOCAL_STATION ? [
        station
    ] : [
        station,
        LOCAL_STATION
    ];
    for (const source of sources){
        set({
            station: source,
            playing: false,
            loading: true,
            error: null
        });
        a.loop = Boolean(source.loop);
        a.src = source.url;
        a.volume = state.volume * master;
        let timer;
        try {
            await Promise.race([
                a.play(),
                new Promise((_, reject)=>{
                    timer = setTimeout(()=>reject(new Error('Station timed out')), 6000);
                })
            ]);
            return;
        } catch (error) {
            if (request !== playbackRequest) return;
            if (error instanceof Error && error.name === 'NotAllowedError') {
                set({
                    playing: false,
                    loading: false,
                    error: 'Select Ambience to start playback'
                });
                return;
            }
        } finally{
            clearTimeout(timer);
        }
    }
    a.pause();
    set({
        playing: false,
        loading: false,
        error: 'Could not start playback'
    });
}
function resumeAmbienceOnFirstGesture() {
    let wanted = false;
    try {
        wanted = localStorage.getItem(KEY_ON) === 'on';
    } catch  {
        return ()=>{};
    }
    if (!wanted) return ()=>{};
    const request = playbackRequest;
    const go = ()=>{
        off();
        if (request === playbackRequest) void playAmbience(getAmbienceSnapshot().station);
    };
    const off = ()=>{
        window.removeEventListener('click', go);
        window.removeEventListener('keydown', go);
    };
    window.addEventListener('click', go, {
        once: true
    });
    window.addEventListener('keydown', go, {
        once: true
    });
    return off;
}
function shuffleStation() {
    const others = STATIONS.filter((s)=>s.id !== state.station.id);
    return others[Math.floor(Math.random() * others.length)] ?? STATIONS[0];
}
/** Master multiplier, owned by lib/audio so one control can scale both buses. */ let master = 1;
function setAmbienceMaster(m) {
    master = Math.min(1, Math.max(0, m));
    if (el) el.volume = state.volume * master;
    emit();
}
function setAmbienceVolume(v) {
    const volume = Math.min(1, Math.max(0, v));
    if (el) el.volume = volume * master;
    set({
        volume
    });
    try {
        localStorage.setItem(KEY_VOL, String(volume));
    } catch  {}
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/audio.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getSoundServerSnapshot",
    ()=>getSoundServerSnapshot,
    "getSoundSnapshot",
    ()=>getSoundSnapshot,
    "getVolumes",
    ()=>getVolumes,
    "getVolumesServerSnapshot",
    ()=>getVolumesServerSnapshot,
    "isSoundOn",
    ()=>isSoundOn,
    "onMaster",
    ()=>onMaster,
    "play",
    ()=>play,
    "setMasterVolume",
    ()=>setMasterVolume,
    "setSoundOn",
    ()=>setSoundOn,
    "setUiVolume",
    ()=>setUiVolume,
    "subscribeSound",
    ()=>subscribeSound
]);
'use client';
const KEY = 'canvas.sound';
const KEY_UI_VOL = 'canvas.uiVolume';
const KEY_MASTER = 'canvas.masterVolume';
let enabled = false;
let loaded = false;
const listeners = new Set();
let ctx = null;
let bus = null;
let uiVolume = 0.7;
let masterVolume = 0.8;
/**
 * Make-up gain for the interface bus, because the two halves of the mixer were never level
 * matched against each other.
 *
 * The music is an `<audio>` element playing a mastered track at `0.5 * master`, so around 0.4 of
 * full scale, continuous and full band. A cue is a synthesised transient peaking near 0.08,
 * rolled off at 1.8kHz, lasting a tenth of a second. Set the two sliders to the same place and
 * the numbers say they match while your ears put roughly 25dB between them — so the interface
 * was inaudible under its own soundtrack at every setting anyone would actually choose.
 *
 * This closes about 8dB of that. Not all of it: a click is meant to sit under the music, just
 * not beneath the floor. Tune here rather than in the cue table — the per-cue gains encode the
 * balance BETWEEN cues, which is already right and should not be disturbed to fix the mix.
 */ const UI_MAKEUP = 2.5;
let volLoaded = false;
/* Cached object so useSyncExternalStore sees a stable reference until a level actually moves. */ let volumes = {
    ui: uiVolume,
    master: masterVolume
};
/** Shared LFO output, patched into every oscillator's detune for tape warble. */ let wobble = null;
/** Build the shared chain once. */ function audio() {
    if (ctx && bus) return {
        ctx,
        bus
    };
    ctx = new AudioContext();
    const master = ctx.createGain();
    master.gain.value = uiVolume * masterVolume * UI_MAKEUP;
    /*
   * Lofi is mostly subtraction. Rolling the top off at ~1.8kHz is what turns a clean synth
   * beep into something that sounds like it came off tape — the brightness is the tell.
   */ const tone = ctx.createBiquadFilter();
    tone.type = 'lowpass';
    tone.frequency.value = 1850;
    tone.Q.value = 0.6;
    // gentle saturation: rounds transients instead of letting them click
    const warm = ctx.createWaveShaper();
    const curve = new Float32Array(1024);
    for(let i = 0; i < 1024; i++){
        const x = i / 1023 * 2 - 1;
        curve[i] = Math.tanh(x * 1.6);
    }
    warm.curve = curve;
    warm.oversample = '2x';
    // a longer, dubbier delay than a UI normally wants — the space is half the character
    const delay = ctx.createDelay(1);
    delay.delayTime.value = 0.19;
    const feedback = ctx.createGain();
    feedback.gain.value = 0.3;
    const damp = ctx.createBiquadFilter();
    damp.type = 'lowpass';
    damp.frequency.value = 1100; // each repeat is duller than the last, like a tape echo
    const wet = ctx.createGain();
    wet.gain.value = 0.22;
    master.connect(tone).connect(warm).connect(ctx.destination);
    master.connect(delay);
    delay.connect(damp).connect(feedback).connect(delay);
    delay.connect(wet).connect(tone);
    /*
   * Tape wobble. A slow LFO on every voice's detune, a few cents wide — pitch that is very
   * slightly unstable is the single most recognisable lofi cue.
   */ const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.55;
    const depth = ctx.createGain();
    depth.gain.value = 7;
    lfo.connect(depth);
    lfo.start();
    wobble = depth;
    bus = master;
    return {
        ctx,
        bus
    };
}
function voice(v) {
    const { ctx: c, bus: out } = audio();
    const t = c.currentTime + (v.at ?? 0);
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = v.type ?? 'sine';
    osc.detune.value = v.detune ?? 0;
    osc.frequency.setValueAtTime(v.f, t);
    if (v.to && v.to !== v.f) osc.frequency.exponentialRampToValueAtTime(v.to, t + v.dur);
    // slow, soft attack and a long tail — nothing in lofi has a hard edge
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(v.gain, t + 0.035);
    g.gain.exponentialRampToValueAtTime(0.0001, t + v.dur);
    if (wobble) wobble.connect(osc.detune);
    osc.connect(g).connect(out);
    osc.start(t);
    osc.stop(t + v.dur + 0.03);
}
/** Filtered noise burst — gives ticks and swooshes a texture oscillators can't. */ function noise(dur, gain, from, to, at = 0) {
    const { ctx: c, bus: out } = audio();
    const t = c.currentTime + at;
    const frames = Math.ceil(c.sampleRate * dur);
    const buf = c.createBuffer(1, frames, c.sampleRate);
    const data = buf.getChannelData(0);
    for(let i = 0; i < frames; i++)data[i] = Math.random() * 2 - 1;
    const src = c.createBufferSource();
    src.buffer = buf;
    const bp = c.createBiquadFilter();
    bp.type = 'bandpass';
    bp.Q.value = 1.1;
    bp.frequency.setValueAtTime(from, t);
    bp.frequency.exponentialRampToValueAtTime(to, t + dur);
    const g = c.createGain();
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(bp).connect(g).connect(out);
    src.start(t);
    src.stop(t + dur);
}
/** ±cents of wobble, so repeated hovers never sound mechanically identical. */ const vary = (hz, cents = 22)=>hz * Math.pow(2, (Math.random() * 2 - 1) * cents / 1200);
/*
 * A C-major pentatonic scale. No semitones means no combination of these can clash, so cues
 * that overlap — a hover during an open, say — still sound intentional.
 */ const P = {
    c3: 130.8,
    g3: 196.0,
    a3: 220.0,
    c4: 261.6,
    d4: 293.7,
    e4: 329.6,
    g4: 392.0,
    a4: 440.0,
    c5: 523.3
};
const CUES = {
    // a soft two-note rise, low and rounded
    open: ()=>{
        voice({
            f: vary(P.c4),
            dur: 0.5,
            gain: 0.05,
            type: 'triangle'
        });
        voice({
            f: vary(P.g4),
            dur: 0.55,
            gain: 0.03,
            type: 'sine',
            at: 0.07
        });
        noise(0.05, 0.008, 1200, 500);
    },
    close: ()=>{
        voice({
            f: vary(P.g4),
            dur: 0.4,
            gain: 0.04,
            type: 'triangle'
        });
        voice({
            f: vary(P.c4),
            dur: 0.5,
            gain: 0.028,
            type: 'sine',
            at: 0.06
        });
    },
    // fires on every dock pass, so it stays under the conversation: one dull tap
    hover: ()=>voice({
            f: vary(P.a4, 55),
            dur: 0.09,
            gain: 0.012,
            type: 'sine'
        }),
    // a felt mallet — soft transient, quick decay
    click: ()=>{
        voice({
            f: vary(P.e4),
            dur: 0.3,
            gain: 0.045,
            type: 'triangle'
        });
        voice({
            f: vary(P.e4 * 2),
            dur: 0.12,
            gain: 0.012,
            type: 'sine'
        });
        noise(0.04, 0.014, 900, 380);
    },
    // everything settling back down
    minimise: ()=>{
        voice({
            f: P.a4,
            to: P.c3,
            dur: 0.55,
            gain: 0.04,
            type: 'sine'
        });
        noise(0.3, 0.012, 1400, 320);
    },
    // a brushed sweep with a pentatonic run over it
    arrange: ()=>{
        noise(0.4, 0.016, 500, 1600);
        [
            P.c4,
            P.e4,
            P.g4,
            P.c5
        ].forEach((f, i)=>voice({
                f,
                dur: 0.45,
                gain: 0.024,
                type: 'sine',
                at: 0.06 + i * 0.07
            }));
    },
    // an add9 chord, arpeggiated slowly — the one cue allowed to linger
    theme: ()=>{
        ;
        [
            P.c4,
            P.e4,
            P.g4,
            P.d4 * 2,
            P.a4
        ].forEach((f, i)=>voice({
                f,
                dur: 1.1,
                gain: 0.022,
                type: 'sine',
                at: i * 0.08,
                detune: i * 4
            }));
    },
    /*
   * Game cues. These fire far more often than the window ones — a `tick` can land every few
   * hundred milliseconds while Snake is running — so they are quieter and shorter than
   * everything above, and still drawn from the same pentatonic table so they can never clash
   * with a card opening underneath them.
   */ // eating, merging, revealing: a small bright blip
    tick: ()=>voice({
            f: vary(P.g4, 40),
            dur: 0.07,
            gain: 0.014,
            type: 'triangle'
        }),
    // a run up the scale — scoring, clearing a board
    score: ()=>{
        ;
        [
            P.e4,
            P.g4,
            P.c5
        ].forEach((f, i)=>voice({
                f,
                dur: 0.32,
                gain: 0.026,
                type: 'triangle',
                at: i * 0.055
            }));
    },
    // a short fall. Deliberately not harsh: losing at minesweeper is not an error state
    fail: ()=>{
        voice({
            f: P.e4,
            to: P.g3,
            dur: 0.34,
            gain: 0.03,
            type: 'sine'
        });
        noise(0.12, 0.01, 800, 260);
    },
    // something hidden just gave way
    unlock: ()=>{
        noise(0.5, 0.012, 400, 2200);
        [
            P.c4,
            P.g4,
            P.c5,
            P.e4 * 2
        ].forEach((f, i)=>voice({
                f,
                dur: 0.9,
                gain: 0.026,
                type: 'sine',
                at: i * 0.09,
                detune: i * 3
            }));
    }
};
/** Interface-cue level, 0–1. Multiplied by master before it reaches the bus. */ function loadVolumes() {
    if (volLoaded) return;
    volLoaded = true;
    try {
        /*
     * Read the raw string first. `Number(null)` is 0, so parsing an ABSENT key and then checking
     * `>= 0` accepts it — which silently set every first-time visitor's volume to zero: sound
     * switched on, nothing audible.
     */ const rawU = localStorage.getItem(KEY_UI_VOL);
        const rawM = localStorage.getItem(KEY_MASTER);
        if (rawU !== null && Number.isFinite(Number(rawU))) uiVolume = clamp01(Number(rawU));
        if (rawM !== null && Number.isFinite(Number(rawM))) masterVolume = clamp01(Number(rawM));
    } catch  {
    /* private mode */ }
    volumes = {
        ui: uiVolume,
        master: masterVolume
    };
}
const clamp01 = (v)=>Math.min(1, Math.max(0, v));
function getVolumes() {
    loadVolumes();
    return volumes;
}
const SERVER_VOLUMES = {
    ui: 0.7,
    master: 0.8
};
const getVolumesServerSnapshot = ()=>SERVER_VOLUMES;
function applyGain() {
    if (bus) bus.gain.value = uiVolume * masterVolume * UI_MAKEUP;
}
function setUiVolume(v) {
    uiVolume = clamp01(v);
    volLoaded = true;
    volumes = {
        ui: uiVolume,
        master: masterVolume
    };
    applyGain();
    try {
        localStorage.setItem(KEY_UI_VOL, String(uiVolume));
    } catch  {}
    for (const l of listeners)l();
}
/** Master scales BOTH buses — interface cues here, and the ambience element via a callback. */ let onMasterChange = null;
function onMaster(fn) {
    onMasterChange = fn;
    /*
   * Apply immediately on registration. The two buses have different defaults (audio 0.8,
   * ambience 1) and were only ever reconciled when setMasterVolume fired — so on a fresh visit
   * the Master fader read 80% while the music actually played at 100%, and dragging it looked
   * like the first thing that made it work.
   */ loadVolumes();
    fn(masterVolume);
}
function setMasterVolume(v) {
    masterVolume = clamp01(v);
    volLoaded = true;
    volumes = {
        ui: uiVolume,
        master: masterVolume
    };
    applyGain();
    onMasterChange?.(masterVolume);
    try {
        localStorage.setItem(KEY_MASTER, String(masterVolume));
    } catch  {}
    for (const l of listeners)l();
}
function play(cue) {
    if (!enabled) return;
    loadVolumes();
    const { ctx: c } = audio();
    if (c.state === 'suspended') void c.resume();
    CUES[cue]();
}
function isSoundOn() {
    return enabled;
}
function subscribeSound(listener) {
    listeners.add(listener);
    return ()=>listeners.delete(listener);
}
function getSoundSnapshot() {
    if (!loaded) {
        loaded = true;
        try {
            enabled = localStorage.getItem(KEY) === 'on';
        } catch  {
            enabled = false;
        }
    }
    return enabled;
}
function getSoundServerSnapshot() {
    return false;
}
function setSoundOn(on) {
    enabled = on;
    loaded = true;
    try {
        localStorage.setItem(KEY, on ? 'on' : 'off');
    } catch  {
    /* private mode — the preference just won't persist */ }
    for (const l of listeners)l();
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/best.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getBest",
    ()=>getBest,
    "getBestServerSnapshot",
    ()=>getBestServerSnapshot,
    "getBestSnapshot",
    ()=>getBestSnapshot,
    "recordBest",
    ()=>recordBest,
    "subscribeBest",
    ()=>subscribeBest
]);
'use client';
/**
 * Personal bests, per game, in localStorage.
 *
 * An external store rather than `useState` + an effect, for the reason set out in lib/theme.ts:
 * reading localStorage during render is a hydration mismatch, and setting state in an effect
 * causes a cascading render on every mount. `useSyncExternalStore` reads the real value on the
 * client and a stable empty one on the server, so the first paint matches.
 *
 * The snapshot must be referentially stable between writes or useSyncExternalStore loops
 * forever, so the parsed object is cached and only replaced when something actually changes.
 */ const KEY = 'canvas.best';
/** Module constant, so the server snapshot is the same object every time it is asked for. */ const EMPTY = Object.freeze({});
let cache = null;
const listeners = new Set();
function read() {
    if (cache) return cache;
    if (typeof localStorage === 'undefined') return cache = EMPTY;
    try {
        const raw = localStorage.getItem(KEY);
        const parsed = raw ? JSON.parse(raw) : null;
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
            const out = {};
            for (const [k, v] of Object.entries(parsed)){
                if (typeof v === 'number' && Number.isFinite(v)) out[k] = v;
            }
            cache = Object.freeze(out);
        } else {
            cache = EMPTY;
        }
    } catch  {
        cache = EMPTY;
    }
    return cache;
}
const subscribeBest = (fn)=>{
    listeners.add(fn);
    return ()=>listeners.delete(fn);
};
const getBestSnapshot = ()=>read();
const getBestServerSnapshot = ()=>EMPTY;
function getBest(game) {
    return read()[game] ?? 0;
}
function recordBest(game, value, lowerIsBetter = false) {
    const current = read();
    const existing = current[game];
    const better = !existing ? true : lowerIsBetter ? value < existing : value > existing;
    if (!better) return false;
    cache = Object.freeze({
        ...current,
        [game]: value
    });
    try {
        localStorage.setItem(KEY, JSON.stringify(cache));
    } catch  {
    // private mode or a full quota — the in-memory best still works for this session
    }
    for (const fn of listeners)fn();
    return true;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/canvas/arrange.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "arrangements",
    ()=>arrangements
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$canvas$2f$geometry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/canvas/geometry.ts [app-client] (ecmascript)");
;
const GAP = 40;
/** Centre a finished layout on the origin, so "fit" always frames it symmetrically. */ function centre(layout, items) {
    const boxes = items.map((i)=>({
            ...layout[i.id],
            w: i.w,
            h: i.h
        })).filter(Boolean);
    if (!boxes.length) return layout;
    const minX = Math.min(...boxes.map((b)=>b.x));
    const maxX = Math.max(...boxes.map((b)=>b.x + b.w));
    const minY = Math.min(...boxes.map((b)=>b.y));
    const maxY = Math.max(...boxes.map((b)=>b.y + b.h));
    const dx = -(minX + maxX) / 2;
    const dy = -(minY + maxY) / 2;
    const out = {};
    for (const id of Object.keys(layout))out[id] = {
        ...layout[id],
        x: layout[id].x + dx,
        y: layout[id].y + dy
    };
    return out;
}
/**
 * Shelf-pack into rows of roughly equal width. Cards are different widths and heights, so a
 * strict grid leaves ragged holes; packing by row and centring each row reads as deliberate.
 *
 * Order is NOT sorted here — the caller passes items in reading order (hero, then About, Work,
 * Experience… as a résumé runs), and tidy preserves it. That predictability is the whole point:
 * tidy should produce the same, legible hierarchy every time.
 */ function tidy(items, aspect = 1.7) {
    const [head, ...rest] = items;
    /*
   * Pick the row length whose FINISHED block best matches the shape of the screen.
   *
   * The previous version derived a target width from `round(sqrt(n))` cards, which aims at a
   * roughly SQUARE block. Viewports are wide letterboxes, so past about eight cards the block
   * ran far taller than the usable band, "fit" had to zoom out past the readable floor, and the
   * clamp there left cards hanging off screen.
   *
   * Estimating a target width from total area doesn't work either: shelf packing sets each row's
   * height to its TALLEST card, so a row of mixed heights wastes vertical space the area sum
   * knows nothing about — it under-shot by about a third in practice. So rather than estimate,
   * measure: there are only ever a handful of candidate row lengths, so try them all and keep
   * whichever lands closest to the target aspect. Comparing in log space treats "twice too wide"
   * and "twice too tall" as equally wrong.
   */ const rowsOf = (perRow)=>{
        const out = [];
        for(let i = 0; i < rest.length; i += perRow)out.push(rest.slice(i, i + perRow));
        return out;
    };
    const blockOf = (rows)=>({
            w: Math.max(...rows.map((r)=>r.reduce((a, i)=>a + i.w, 0) + GAP * (r.length - 1))),
            h: rows.reduce((a, r)=>a + Math.max(...r.map((i)=>i.h)), 0) + GAP * (rows.length - 1)
        });
    let packed = rest.length ? [
        rest
    ] : [];
    let bestErr = Infinity;
    for(let perRow = 1; perRow <= rest.length; perRow++){
        const candidate = rowsOf(perRow);
        const { w, h } = blockOf(candidate);
        // the hero occupies its own row above, so it counts toward the block being framed
        const totalW = Math.max(w, head?.w ?? 0);
        const totalH = h + (head ? head.h + GAP : 0);
        const err = Math.abs(Math.log(totalW / totalH) - Math.log(Math.max(0.2, aspect)));
        if (err < bestErr) {
            bestErr = err;
            packed = candidate;
        }
    }
    // the hero gets a row of its own — it is the heading, not a peer of the cards
    const rows = head ? [
        [
            head
        ],
        ...packed
    ] : packed;
    const layout = {};
    let y = 0;
    for (const r of rows){
        const rowW = r.reduce((a, i)=>a + i.w, 0) + GAP * (r.length - 1);
        let x = -rowW / 2;
        const rowH = Math.max(...r.map((i)=>i.h));
        for (const item of r){
            // vertically centred within the row, and perfectly upright — that's the point of tidy
            layout[item.id] = {
                x,
                y: y + (rowH - item.h) / 2,
                rot: 0
            };
            x += item.w + GAP;
        }
        y += rowH + GAP;
    }
    return centre(layout, items);
}
/**
 * Random, but collision-free and gently tilted.
 *
 * The first version of this was not actually random: it sorted by area and spiralled out from a
 * fixed origin, so both the order and the search were deterministic and every "scatter" produced
 * the same picture. Randomness now enters in two places that matter — the order cards are
 * placed, and each card's preferred point — while `findFreeSpot` still guarantees no overlaps.
 */ function scatter(items, rand) {
    const layout = {};
    const taken = [];
    const spread = Math.sqrt(items.reduce((a, i)=>a + i.w * i.h, 0)) * 0.7;
    const shuffled = [
        ...items
    ];
    for(let i = shuffled.length - 1; i > 0; i--){
        const j = Math.floor(rand() * (i + 1));
        [shuffled[i], shuffled[j]] = [
            shuffled[j],
            shuffled[i]
        ];
    }
    for (const item of shuffled){
        const prefer = {
            x: (rand() - 0.5) * spread * 2.2,
            y: (rand() - 0.5) * spread * 1.3
        };
        const spot = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$canvas$2f$geometry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findFreeSpot"])(item.w, item.h, prefer, taken);
        taken.push({
            ...spot,
            w: item.w,
            h: item.h
        });
        layout[item.id] = {
            ...spot,
            rot: (rand() - 0.5) * 3.4
        };
    }
    return centre(layout, items);
}
/** Deliberately messy: overlaps allowed, hard tilts, everything thrown at the wall. */ function chaos(items, rand) {
    const area = items.reduce((a, i)=>a + i.w * i.h, 0);
    const span = Math.sqrt(area) * 1.9;
    const layout = {};
    for (const item of items){
        layout[item.id] = {
            x: (rand() - 0.5) * span * 1.5 - item.w / 2,
            y: (rand() - 0.5) * span - item.h / 2,
            rot: (rand() - 0.5) * 26
        };
    }
    return centre(layout, items);
}
/** A single overlapping pile, like a deck fanned across a desk. */ function cascade(items, rand) {
    const layout = {};
    items.forEach((item, i)=>{
        layout[item.id] = {
            x: i * 52 - item.w / 2,
            y: i * 46 - item.h / 2,
            rot: (rand() - 0.5) * 5
        };
    });
    return centre(layout, items);
}
/**
 * Ring around whatever is first in the list — the hero, in practice.
 *
 * Radius comes from circumference, not from a guess. Each satellite is given an arc
 * proportional to its own width, and the ring is sized so those arcs sum to a full turn:
 * `r = Σ(width + gap) / 2π`. Because a chord is always shorter than its arc, that guarantees
 * neighbours clear each other without a fudge factor.
 *
 * A closed-form radius is not enough on its own, because the ellipse squash pulls neighbours
 * together and card heights vary — two formula-based attempts both left cards overlapping. So
 * the arc estimate sets the starting radius, and then each card is nudged straight outwards
 * until it clears everything already placed. That is guaranteed correct rather than
 * approximately correct, and it only pushes out where the ring is actually crowded.
 */ function ring(items, rand) {
    const [centreItem, ...rest] = items;
    const layout = {};
    if (!centreItem) return layout;
    layout[centreItem.id] = {
        x: -centreItem.w / 2,
        y: -centreItem.h / 2,
        rot: 0
    };
    const n = rest.length;
    if (!n) return centre(layout, items);
    const widths = rest.map((i)=>i.w + GAP);
    const total = widths.reduce((a, w)=>a + w, 0);
    // the ring must also clear the hero itself, on each axis
    const tallest = Math.max(...rest.map((i)=>i.h));
    const rx = Math.max(total / (2 * Math.PI), centreItem.w / 2 + Math.max(...rest.map((i)=>i.w)) / 2 + GAP);
    const ry = Math.max(rx * 0.78, centreItem.h / 2 + tallest / 2 + GAP);
    const placed = [
        {
            x: -centreItem.w / 2,
            y: -centreItem.h / 2,
            w: centreItem.w,
            h: centreItem.h
        }
    ];
    const hits = (box)=>placed.some((b)=>{
            const g = GAP * 0.5;
            return box.x < b.x + b.w + g && box.x + box.w + g > b.x && box.y < b.y + b.h + g && box.y + box.h + g > b.y;
        });
    let acc = 0;
    rest.forEach((item, i)=>{
        // sit each card at the MIDDLE of its own arc, so wide cards get wide berths
        const share = widths[i] / total * Math.PI * 2;
        const a = acc + share / 2 - Math.PI / 2;
        acc += share;
        let box = {
            x: 0,
            y: 0,
            w: item.w,
            h: item.h
        };
        for(let k = 1; k <= 2.6; k += 0.05){
            box = {
                x: Math.cos(a) * rx * k - item.w / 2,
                y: Math.sin(a) * ry * k - item.h / 2,
                w: item.w,
                h: item.h
            };
            if (!hits(box)) break;
        }
        placed.push(box);
        layout[item.id] = {
            x: box.x,
            y: box.y,
            rot: (rand() - 0.5) * 4
        };
    });
    return centre(layout, items);
}
const arrangements = [
    {
        id: 'tidy',
        label: 'Tidy',
        hint: 'aligned rows, nothing tilted',
        run: (i, _r, aspect)=>tidy(i, aspect)
    },
    {
        id: 'scatter',
        label: 'Scatter',
        hint: 'random, never overlapping',
        run: scatter
    },
    {
        id: 'ring',
        label: 'Ring',
        hint: 'orbiting the hero',
        run: ring
    },
    {
        id: 'cascade',
        label: 'Cascade',
        hint: 'one fanned pile',
        run: cascade
    },
    {
        id: 'chaos',
        label: 'Chaos',
        hint: 'no rules at all',
        run: chaos
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/canvas/geometry.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Canvas maths. Deliberately pure — no React, no DOM — so it can be reasoned about and tested
 * on its own. The React layer only decides *when* to call these.
 */ __turbopack_context__.s([
    "FIT_MIN_SCALE",
    ()=>FIT_MIN_SCALE,
    "GUTTER",
    ()=>GUTTER,
    "MAX_SCALE",
    ()=>MAX_SCALE,
    "MIN_SCALE",
    ()=>MIN_SCALE,
    "READABLE_SCALE",
    ()=>READABLE_SCALE,
    "centreCamera",
    ()=>centreCamera,
    "clampScale",
    ()=>clampScale,
    "findFreeSpot",
    ()=>findFreeSpot,
    "findFreeSpotInRect",
    ()=>findFreeSpotInRect,
    "fitCamera",
    ()=>fitCamera,
    "focusCamera",
    ()=>focusCamera,
    "makeRandom",
    ()=>makeRandom,
    "revealCamera",
    ()=>revealCamera,
    "screenToWorld",
    ()=>screenToWorld,
    "wheelToScale",
    ()=>wheelToScale,
    "zoomAt",
    ()=>zoomAt,
    "zoomFloor",
    ()=>zoomFloor
]);
const MIN_SCALE = 0.35;
const MAX_SCALE = 2.0;
const FIT_MIN_SCALE = 0.06;
const GUTTER = 30;
const READABLE_SCALE = 0.9;
const clampScale = (s, floor = MIN_SCALE)=>Math.min(MAX_SCALE, Math.max(floor, s));
const zoomFloor = (current)=>Math.min(MIN_SCALE, current);
const screenToWorld = (cam, px, py)=>({
        x: (px - cam.x) / cam.s,
        y: (py - cam.y) / cam.s
    });
function zoomAt(cam, px, py, nextScale, floor = MIN_SCALE) {
    const s = clampScale(nextScale, floor);
    if (s === cam.s) return cam;
    const wx = (px - cam.x) / cam.s;
    const wy = (py - cam.y) / cam.s;
    return {
        s,
        x: px - wx * s,
        y: py - wy * s
    };
}
const wheelToScale = (scale, deltaY)=>scale * Math.exp(-Math.max(-50, Math.min(50, deltaY)) * 0.0035);
const overlaps = (a, b)=>a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
const inflate = (r, by)=>({
        x: r.x - by,
        y: r.y - by,
        w: r.w + by * 2,
        h: r.h + by * 2
    });
function findFreeSpot(w, h, prefer, taken, gutter = GUTTER) {
    const boxes = taken.map((t)=>inflate(t, gutter));
    const free = (x, y)=>!boxes.some((b)=>overlaps({
                x,
                y,
                w,
                h
            }, b));
    let x = prefer.x - w / 2;
    let y = prefer.y - h / 2;
    if (free(x, y)) return {
        x,
        y
    };
    const STEP = 70;
    for(let ring = 1; ring <= 40; ring++){
        const samples = 10 + ring * 4;
        for(let i = 0; i < samples; i++){
            const a = i / samples * Math.PI * 2 + ring * 0.7;
            x = prefer.x + Math.cos(a) * ring * STEP * 1.6 - w / 2;
            y = prefer.y + Math.sin(a) * ring * STEP - h / 2;
            if (free(x, y)) return {
                x,
                y
            };
        }
    }
    return {
        x,
        y
    };
}
function findFreeSpotInRect(w, h, rect, taken, rand, tries = 600, gutter = GUTTER) {
    const boxes = taken.map((t)=>inflate(t, gutter));
    const free = (x, y)=>!boxes.some((b)=>overlaps({
                x,
                y,
                w,
                h
            }, b));
    const spanX = rect.w - w;
    const spanY = rect.h - h;
    if (spanX < 0 || spanY < 0) return null;
    for(let i = 0; i < tries; i++){
        const x = rect.x + rand() * spanX;
        const y = rect.y + rand() * spanY;
        if (free(x, y)) return {
            x,
            y
        };
    }
    return null;
}
/**
 * Camera that brings `target` fully on screen and readable.
 *
 * Pans if that's enough, zooms OUT if the card is too big for the viewport, and zooms IN if you
 * were far enough out that the card would arrive unreadable. That last case was the original
 * behaviour's blind spot: it only ever zoomed out, on the theory that arriving closer than you
 * were is disorienting — true in general, useless when the thing you just asked for lands as
 * illegible 40%-scale text.
 *
 * It stops at READABLE rather than going to 1:1, so it's a nudge toward the card rather than a
 * jump, and it never zooms in past the point where the card still fits.
 */ function arrivalScale(cam, target, vp, pad) {
    const availW = vp.width - pad * 2;
    const availH = vp.height - vp.top - vp.bottom - pad * 2;
    // the largest scale at which the whole card still fits the usable band
    const fits = Math.min(availW / target.w, availH / target.h);
    // where we'd like to end up: readable, but never larger than the card can fit
    const wanted = clampScale(Math.min(fits, READABLE_SCALE));
    if (fits < cam.s) return clampScale(fits);
    if (cam.s < wanted) return wanted;
    return cam.s;
}
function revealCamera(cam, target, vp, pad = 44) {
    const s = arrivalScale(cam, target, vp, pad);
    let { x, y } = cam;
    if (s !== cam.s) {
        // rescale about the viewport centre first; the pan below then frames the card
        const wx = (vp.width / 2 - cam.x) / cam.s;
        const wy = (vp.height / 2 - cam.y) / cam.s;
        x = vp.width / 2 - wx * s;
        y = vp.height / 2 - wy * s;
    }
    const L = target.x * s + x;
    const T = target.y * s + y;
    const R = L + target.w * s;
    const B = T + target.h * s;
    let dx = 0;
    let dy = 0;
    if (L < pad) dx = pad - L;
    else if (R > vp.width - pad) dx = vp.width - pad - R;
    if (T < vp.top + pad) dy = vp.top + pad - T;
    else if (B > vp.height - vp.bottom - pad) dy = vp.height - vp.bottom - pad - B;
    return {
        x: x + dx,
        y: y + dy,
        s
    };
}
function centreCamera(cam, target, vp, pad = 44) {
    const s = arrivalScale(cam, target, vp, pad);
    const bandH = vp.height - vp.top - vp.bottom;
    return {
        s,
        x: vp.width / 2 - (target.x + target.w / 2) * s,
        y: vp.top + bandH / 2 - (target.y + target.h / 2) * s
    };
}
function focusCamera(target, vp, pad = 64) {
    const bandH = vp.height - vp.top - vp.bottom;
    const s = clampScale(Math.min(1.5, (vp.width - pad * 2) / target.w, (bandH - pad * 2) / target.h));
    return {
        s,
        x: vp.width / 2 - (target.x + target.w / 2) * s,
        y: vp.top + bandH / 2 - (target.y + target.h / 2) * s
    };
}
function fitCamera(rects, vp, pad = 56) {
    if (!rects.length) return null;
    const minX = Math.min(...rects.map((r)=>r.x));
    const minY = Math.min(...rects.map((r)=>r.y));
    const maxX = Math.max(...rects.map((r)=>r.x + r.w));
    const maxY = Math.max(...rects.map((r)=>r.y + r.h));
    const bandH = vp.height - vp.top - vp.bottom;
    const s = Math.min(1, Math.max(FIT_MIN_SCALE, Math.min((vp.width - pad * 2) / Math.max(1, maxX - minX), (bandH - pad * 2) / Math.max(1, maxY - minY))));
    return {
        s,
        x: vp.width / 2 - (minX + maxX) / 2 * s,
        /*
     * Centre in the USABLE band, not the raw viewport. The scale above already excludes the
     * fixed top pill and dock, so centring on `vp.height / 2` pushed the layout down by half
     * the difference between the two bands and tucked the bottom row under the dock.
     */ y: vp.top + bandH / 2 - (minY + maxY) / 2 * s
    };
}
function makeRandom(seed) {
    let a = seed >>> 0;
    return ()=>{
        a = a + 0x6d2b79f5 >>> 0;
        let t = Math.imul(a ^ a >>> 15, 1 | a);
        t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
        return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/canvas/session.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "clearSession",
    ()=>clearSession,
    "loadSession",
    ()=>loadSession,
    "saveSession",
    ()=>saveSession
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$canvas$2f$geometry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/canvas/geometry.ts [app-client] (ecmascript)");
'use client';
;
/**
 * Remembers how you left the desktop.
 *
 * Open cards, where you dragged them, their stacking order and tilt, the hero's position, and
 * the camera. Restored on the next visit so the canvas is *your* canvas rather than a fresh
 * random deal every time.
 *
 * The stored shape is versioned. Card ids encode content (`project:konta`, `shot:edutube`), so
 * a session saved before a project was renamed would restore ghosts — bumping VERSION discards
 * old data instead of half-restoring it. Unknown ids are dropped on load regardless, which
 * covers content edits that don't warrant a version bump.
 */ const KEY = 'canvas.session';
const VERSION = 1;
const finite = (n)=>typeof n === 'number' && Number.isFinite(n);
function saveSession(s) {
    try {
        localStorage.setItem(KEY, JSON.stringify({
            v: VERSION,
            ...s
        }));
    } catch  {
    /* private mode or quota — the layout just won't persist */ }
}
function loadSession(known) {
    let raw = null;
    try {
        raw = localStorage.getItem(KEY);
    } catch  {
        return null;
    }
    if (!raw) return null;
    try {
        const parsed = JSON.parse(raw);
        if (typeof parsed !== 'object' || parsed === null) return null;
        const s = parsed;
        if (s.v !== VERSION) return null;
        if (!Array.isArray(s.cards) || !s.hero || !s.cam) return null;
        if (!finite(s.hero.x) || !finite(s.hero.y)) return null;
        if (!finite(s.cam.x) || !finite(s.cam.y) || !finite(s.cam.s)) return null;
        const cards = s.cards.filter((c)=>!!c && typeof c.id === 'string' && known.has(c.id) && finite(c.x) && finite(c.y) && finite(c.z));
        return {
            v: VERSION,
            cards,
            hero: {
                x: s.hero.x,
                y: s.hero.y
            },
            // a corrupt or out-of-range scale would strand the camera somewhere unusable
            cam: {
                x: s.cam.x,
                y: s.cam.y,
                s: Math.min(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$canvas$2f$geometry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MAX_SCALE"], Math.max(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$canvas$2f$geometry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MIN_SCALE"], s.cam.s))
            }
        };
    } catch  {
        return null;
    }
}
function clearSession() {
    try {
        localStorage.removeItem(KEY);
    } catch  {}
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/canvas/use-canvas.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useCanvas",
    ()=>useCanvas
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$canvas$2f$geometry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/canvas/geometry.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
;
/**
 * How far the grid overhangs the viewport on every side.
 *
 * It has to exceed the largest cell the grid is ever drawn at — 48 world px at MAX_SCALE 2 is
 * 96 — because the grid is scrolled by wrapping it within one cell, and anything less would
 * swing a bare edge into view at the wrap.
 */ const GRID_BLEED = 100;
/** Always-positive modulo. `%` keeps the sign of the dividend, which would jump the wrap. */ const mod = (v, m)=>(v % m + m) % m;
/**
 * Is anything between `target` and `card` actually able to consume a vertical scroll?
 *
 * Overflowing is not enough — `.card` itself clips with `overflow: hidden`, and so do several
 * app internals — and declaring a scrolling overflow is not enough either, since a container
 * whose content fits has nothing to give. Both have to hold, so the computed style is only read
 * for the handful of elements that overflow, and only while the pointer is over the one focused
 * card. Everywhere else this costs a `closest()` and nothing more.
 */ const scrollerIn = (target, card)=>{
    for(let el = target; el; el = el.parentElement){
        if (el.scrollHeight > el.clientHeight + 1) {
            const overflow = getComputedStyle(el).overflowY;
            if (overflow === 'auto' || overflow === 'scroll') return true;
        }
        if (el === card) break;
    }
    return false;
};
function useCanvas({ viewportRef, worldRef, gridRef, onScale }) {
    _s();
    const cam = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])({
        x: 0,
        y: 0,
        s: 1
    });
    const dirty = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(true);
    const anim = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const vel = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])({
        x: 0,
        y: 0
    });
    /*
   * Zoom is EASED, panning is not.
   *
   * A mouse notch or a +/- press is one big discrete jump; applying it directly makes zoom feel
   * stepped and cheap. So zoom writes a target scale plus the screen point to keep anchored, and
   * the rAF loop converges on it. Panning stays 1:1 — any easing there would make dragging feel
   * like the canvas is lagging behind your hand.
   */ const zoomTo = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    /** Bumped whenever the user moves the camera by hand, cancelling a pending "fly back". */ const interrupted = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const viewport = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useCanvas.useCallback[viewport]": ()=>({
                width: window.innerWidth,
                height: window.innerHeight,
                top: 78,
                bottom: 108
            })
    }["useCanvas.useCallback[viewport]"], []);
    const get = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useCanvas.useCallback[get]": ()=>({
                ...cam.current
            })
    }["useCanvas.useCallback[get]"], []);
    const set = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useCanvas.useCallback[set]": (next)=>{
            cam.current = next;
            dirty.current = true;
        }
    }["useCanvas.useCallback[set]"], []);
    const screenToWorld = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useCanvas.useCallback[screenToWorld]": (px, py)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$canvas$2f$geometry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["screenToWorld"])(cam.current, px, py)
    }["useCanvas.useCallback[screenToWorld]"], []);
    const stopAnim = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useCanvas.useCallback[stopAnim]": ()=>{
            if (anim.current !== null) cancelAnimationFrame(anim.current);
            anim.current = null;
        }
    }["useCanvas.useCallback[stopAnim]"], []);
    const flyTo = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useCanvas.useCallback[flyTo]": (to, ms = 560)=>{
            stopAnim();
            zoomTo.current = null;
            if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
                set(to);
                return;
            }
            const from = {
                ...cam.current
            };
            const t0 = performance.now();
            const step = {
                "useCanvas.useCallback[flyTo].step": (now)=>{
                    const p = Math.min(1, (now - t0) / ms);
                    const k = 1 - Math.pow(1 - p, 3);
                    set({
                        x: from.x + (to.x - from.x) * k,
                        y: from.y + (to.y - from.y) * k,
                        s: from.s + (to.s - from.s) * k
                    });
                    if (p < 1) anim.current = requestAnimationFrame(step);
                }
            }["useCanvas.useCallback[flyTo].step"];
            anim.current = requestAnimationFrame(step);
        }
    }["useCanvas.useCallback[flyTo]"], [
        set,
        stopAnim
    ]);
    /** Step the zoom about the middle of the visible band — used by the +/- controls and keys. */ const zoomBy = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useCanvas.useCallback[zoomBy]": (factor)=>{
            const vp = viewport();
            stopAnim();
            const base = zoomTo.current?.s ?? cam.current.s;
            zoomTo.current = {
                s: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$canvas$2f$geometry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clampScale"])(base * factor, (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$canvas$2f$geometry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["zoomFloor"])(cam.current.s)),
                px: vp.width / 2,
                py: vp.top + (vp.height - vp.top - vp.bottom) / 2
            };
            dirty.current = true;
        }
    }["useCanvas.useCallback[zoomBy]"], [
        stopAnim,
        viewport
    ]);
    const reveal = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useCanvas.useCallback[reveal]": (target)=>flyTo((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$canvas$2f$geometry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["revealCamera"])(cam.current, target, viewport()), 520)
    }["useCanvas.useCallback[reveal]"], [
        flyTo,
        viewport
    ]);
    const centre = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useCanvas.useCallback[centre]": (target)=>flyTo((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$canvas$2f$geometry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["centreCamera"])(cam.current, target, viewport()), 520)
    }["useCanvas.useCallback[centre]"], [
        flyTo,
        viewport
    ]);
    const focus = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useCanvas.useCallback[focus]": (target)=>flyTo((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$canvas$2f$geometry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["focusCamera"])(target, viewport()))
    }["useCanvas.useCallback[focus]"], [
        flyTo,
        viewport
    ]);
    const fit = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useCanvas.useCallback[fit]": (rects)=>{
            const next = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$canvas$2f$geometry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fitCamera"])(rects, viewport());
            if (next) flyTo(next);
        }
    }["useCanvas.useCallback[fit]"], [
        flyTo,
        viewport
    ]);
    /* --- the single rAF that writes the transform --- */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useCanvas.useEffect": ()=>{
            let raf = 0;
            let lastScale = -1;
            const world = worldRef.current;
            const grid = gridRef?.current;
            const frame = {
                "useCanvas.useEffect.frame": ()=>{
                    const target = zoomTo.current;
                    if (target) {
                        /*
         * The floor is taken from the target, not from the live scale.
         *
         * Taken from the live scale it moves as the easing runs, so a step that should have been
         * allowed gets clamped away mid-converge and `zoomAt` returns the camera untouched —
         * the loop then re-runs the same frame forever, holding `dirty` high and starving
         * everything else that wants to paint.
         */ const floor = Math.min((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$canvas$2f$geometry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["zoomFloor"])(cam.current.s), target.s);
                        const next = cam.current.s + (target.s - cam.current.s) * 0.2;
                        if (Math.abs(target.s - next) < 0.002) {
                            cam.current = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$canvas$2f$geometry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["zoomAt"])(cam.current, target.px, target.py, target.s, floor);
                            zoomTo.current = null;
                        } else {
                            cam.current = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$canvas$2f$geometry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["zoomAt"])(cam.current, target.px, target.py, next, floor);
                        }
                        dirty.current = true;
                    }
                    if (dirty.current && world) {
                        const { x, y, s } = cam.current;
                        world.style.transform = `translate3d(${x}px,${y}px,0) scale(${s})`;
                        /*
         * The grid moves by transform, and only by a fraction of one cell.
         *
         * Panning it with `background-position` was correct and slow: changing that property
         * repaints the whole element, so every pan frame repainted a full-screen layer. A
         * transform is handled by the compositor and repaints nothing. The pattern repeats every
         * `cell`, so translating by the offset modulo the cell is indistinguishable from
         * translating by the whole thing — the element overhangs the viewport by GRID_BLEED on
         * each side, which is more than the largest cell, so the wrap never exposes an edge.
         *
         * The `+ GRID_BLEED` cancels that overhang, which is what keeps the lines landing on the
         * exact same pixels as `background-position: x y` did.
         *
         * `background-size` is written only when the zoom actually changed. It is the one part
         * that does repaint, and panning must not pay for it.
         */ if (grid) {
                            const cell = 48 * s;
                            // under a few pixels a 1px line every `cell` is a flat wash, and an expensive one
                            if (cell >= 6) {
                                if (s !== lastScale) {
                                    grid.style.backgroundSize = `${cell}px ${cell}px`;
                                    grid.style.opacity = '1';
                                }
                                const gx = mod(x + GRID_BLEED, cell);
                                const gy = mod(y + GRID_BLEED, cell);
                                grid.style.transform = `translate3d(${gx}px,${gy}px,0)`;
                            } else if (s !== lastScale) {
                                grid.style.opacity = '0';
                            }
                        }
                        if (s !== lastScale) {
                            lastScale = s;
                            onScale?.(s);
                        }
                        dirty.current = false;
                    }
                    raf = requestAnimationFrame(frame);
                }
            }["useCanvas.useEffect.frame"];
            raf = requestAnimationFrame(frame);
            return ({
                "useCanvas.useEffect": ()=>cancelAnimationFrame(raf)
            })["useCanvas.useEffect"];
        }
    }["useCanvas.useEffect"], [
        worldRef,
        gridRef,
        onScale
    ]);
    /* --- pan, momentum, zoom --- */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useCanvas.useEffect": ()=>{
            const vp = viewportRef.current;
            if (!vp) return;
            let panning = false;
            let panId = null;
            let last = {
                x: 0,
                y: 0,
                t: 0
            };
            /** Whether the pan in progress is a middle-drag, and whether it has actually moved. */ let middle = false;
            let middleMoved = false;
            const glide = {
                "useCanvas.useEffect.glide": (vx, vy)=>{
                    stopAnim();
                    const step = {
                        "useCanvas.useEffect.glide.step": ()=>{
                            vx *= 0.94;
                            vy *= 0.94;
                            set({
                                ...cam.current,
                                x: cam.current.x + vx,
                                y: cam.current.y + vy
                            });
                            if (Math.hypot(vx, vy) > 0.12) anim.current = requestAnimationFrame(step);
                        }
                    }["useCanvas.useEffect.glide.step"];
                    anim.current = requestAnimationFrame(step);
                }
            }["useCanvas.useEffect.glide"];
            const onDown = {
                "useCanvas.useEffect.onDown": (e)=>{
                    /*
       * Left button pans the empty canvas; the middle button pans from anywhere.
       *
       * Left has to yield to anything carrying `data-obj`, because on a desk a press on a card
       * is a press on that card. Middle has no such job — nothing else wants it — so it can pan
       * straight over a card without first hunting for a gap between them, which is what makes
       * it worth having on a canvas this crowded. Same reason every design tool binds it.
       */ middle = e.button === 1;
                    if (!middle && (e.button !== 0 || e.target.closest('[data-obj]'))) return;
                    if (middle) {
                        middleMoved = false;
                        e.preventDefault();
                    }
                    panning = true;
                    panId = e.pointerId;
                    vp.setPointerCapture(panId);
                    document.body.style.cursor = 'grabbing';
                    last = {
                        x: e.clientX,
                        y: e.clientY,
                        t: performance.now()
                    };
                    vel.current = {
                        x: 0,
                        y: 0
                    };
                    interrupted.current++;
                    zoomTo.current = null;
                    stopAnim();
                }
            }["useCanvas.useEffect.onDown"];
            const onMove = {
                "useCanvas.useEffect.onMove": (e)=>{
                    if (!panning || e.pointerId !== panId) return;
                    const now = performance.now();
                    const dx = e.clientX - last.x;
                    const dy = e.clientY - last.y;
                    const dt = Math.max(1, now - last.t);
                    if (middle && (Math.abs(dx) > 0 || Math.abs(dy) > 0)) middleMoved = true;
                    set({
                        ...cam.current,
                        x: cam.current.x + dx,
                        y: cam.current.y + dy
                    });
                    // exponential smoothing, so one noisy frame can't dominate a flick
                    vel.current = {
                        x: vel.current.x * 0.7 + dx / dt * 0.3,
                        y: vel.current.y * 0.7 + dy / dt * 0.3
                    };
                    last = {
                        x: e.clientX,
                        y: e.clientY,
                        t: now
                    };
                }
            }["useCanvas.useEffect.onMove"];
            const onUp = {
                "useCanvas.useEffect.onUp": (e)=>{
                    if (!panning || e.pointerId !== panId) return;
                    panning = false;
                    document.body.style.cursor = '';
                    const { x, y } = vel.current;
                    if (Math.hypot(x, y) > 0.12 && !matchMedia('(prefers-reduced-motion: reduce)').matches) glide(x * 16, y * 16);
                }
            }["useCanvas.useEffect.onUp"];
            const onWheel = {
                "useCanvas.useEffect.onWheel": (e)=>{
                    /*
       * The wheel belongs to the canvas unless a card has been clicked into.
       *
       * It used to belong to whatever the pointer happened to be over, which meant crossing a
       * card mid-scroll silently handed the wheel to it and the pan died under the cursor.
       * Cards are scattered across the world, so on any real journey that is most of the way —
       * navigation was unusable. Now hovering a card is not a claim on anything: you have to
       * click a card to focus it, and only the focused card takes the wheel.
       *
       * Even then it only takes it if there is genuinely something to scroll, so a focused card
       * whose content fits doesn't become a dead patch of screen. When it does scroll, it is
       * still deliberately NOT chained to the canvas at the edge — reaching the bottom of a card
       * and having the whole world lurch is disorienting.
       *
       * Zoom is unaffected either way: ctrl/⌘ + wheel is a gesture rather than a scroll.
       */ const zooming = e.ctrlKey || e.metaKey;
                    if (!zooming) {
                        const card = e.target.closest('[data-card][data-focused]');
                        if (card && scrollerIn(e.target, card)) return;
                    }
                    e.preventDefault();
                    stopAnim();
                    interrupted.current++;
                    if (zooming) {
                        const base = zoomTo.current?.s ?? cam.current.s;
                        zoomTo.current = {
                            s: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$canvas$2f$geometry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clampScale"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$canvas$2f$geometry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["wheelToScale"])(base, e.deltaY), (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$canvas$2f$geometry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["zoomFloor"])(cam.current.s)),
                            px: e.clientX,
                            py: e.clientY
                        };
                        dirty.current = true;
                    } else {
                        zoomTo.current = null;
                        set({
                            ...cam.current,
                            x: cam.current.x - e.deltaX,
                            y: cam.current.y - e.deltaY
                        });
                    }
                }
            }["useCanvas.useEffect.onWheel"];
            /* --- two-finger pinch --- */ const touches = new Map();
            let pinch = 0;
            const dist = {
                "useCanvas.useEffect.dist": ()=>{
                    const [a, b] = [
                        ...touches.values()
                    ];
                    return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
                }
            }["useCanvas.useEffect.dist"];
            const touchDown = {
                "useCanvas.useEffect.touchDown": (e)=>{
                    if (e.pointerType !== 'touch') return;
                    touches.set(e.pointerId, e);
                    if (touches.size === 2) pinch = dist();
                }
            }["useCanvas.useEffect.touchDown"];
            const touchMove = {
                "useCanvas.useEffect.touchMove": (e)=>{
                    if (e.pointerType !== 'touch' || !touches.has(e.pointerId)) return;
                    touches.set(e.pointerId, e);
                    if (touches.size === 2) {
                        const d = dist();
                        if (pinch > 0) {
                            const [a, b] = [
                                ...touches.values()
                            ];
                            set((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$canvas$2f$geometry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["zoomAt"])(cam.current, (a.clientX + b.clientX) / 2, (a.clientY + b.clientY) / 2, cam.current.s * (d / pinch), (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$canvas$2f$geometry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["zoomFloor"])(cam.current.s)));
                        }
                        pinch = d;
                    }
                }
            }["useCanvas.useEffect.touchMove"];
            const touchUp = {
                "useCanvas.useEffect.touchUp": (e)=>{
                    touches.delete(e.pointerId);
                    if (touches.size < 2) pinch = 0;
                }
            }["useCanvas.useEffect.touchUp"];
            /*
     * Windows pops an autoscroll widget on a middle press and X11 pastes the primary selection;
     * both are default actions of `mousedown`, which `preventDefault` on `pointerdown` does not
     * suppress. This is a separate listener because it is a separate event.
     */ const swallowMiddleDown = {
                "useCanvas.useEffect.swallowMiddleDown": (e)=>{
                    if (e.button === 1) e.preventDefault();
                }
            }["useCanvas.useEffect.swallowMiddleDown"];
            /*
     * A middle click that never moved is still a middle click — on a link inside a card that
     * means "open in a new tab", and taking that away to buy a pan gesture would be a poor
     * trade. Only a middle drag that actually went somewhere swallows its click.
     */ const swallowMiddleClick = {
                "useCanvas.useEffect.swallowMiddleClick": (e)=>{
                    if (e.button === 1 && middleMoved) e.preventDefault();
                }
            }["useCanvas.useEffect.swallowMiddleClick"];
            vp.addEventListener('mousedown', swallowMiddleDown);
            vp.addEventListener('auxclick', swallowMiddleClick);
            vp.addEventListener('pointerdown', onDown);
            vp.addEventListener('pointermove', onMove);
            vp.addEventListener('pointerup', onUp);
            vp.addEventListener('pointercancel', onUp);
            vp.addEventListener('pointerdown', touchDown);
            vp.addEventListener('pointermove', touchMove);
            vp.addEventListener('pointerup', touchUp);
            vp.addEventListener('pointercancel', touchUp);
            // passive:false because the canvas must be able to preventDefault the page zoom
            vp.addEventListener('wheel', onWheel, {
                passive: false
            });
            return ({
                "useCanvas.useEffect": ()=>{
                    vp.removeEventListener('mousedown', swallowMiddleDown);
                    vp.removeEventListener('auxclick', swallowMiddleClick);
                    vp.removeEventListener('pointerdown', onDown);
                    vp.removeEventListener('pointermove', onMove);
                    vp.removeEventListener('pointerup', onUp);
                    vp.removeEventListener('pointercancel', onUp);
                    vp.removeEventListener('pointerdown', touchDown);
                    vp.removeEventListener('pointermove', touchMove);
                    vp.removeEventListener('pointerup', touchUp);
                    vp.removeEventListener('pointercancel', touchUp);
                    vp.removeEventListener('wheel', onWheel);
                }
            })["useCanvas.useEffect"];
        }
    }["useCanvas.useEffect"], [
        viewportRef,
        set,
        stopAnim
    ]);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useCanvas.useMemo": ()=>({
                get,
                set,
                screenToWorld,
                flyTo,
                reveal,
                centre,
                focus,
                fit,
                zoomBy,
                viewport,
                interrupted
            })
    }["useCanvas.useMemo"], [
        get,
        set,
        screenToWorld,
        flyTo,
        reveal,
        centre,
        focus,
        fit,
        zoomBy,
        viewport
    ]);
}
_s(useCanvas, "zScuPZ5x7XoANzBaz7JlcbI4wms=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/canvas/use-drag-object.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useDragObject",
    ()=>useDragObject
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
function useDragObject({ nodeRef, handleRef, x, y, toWorld, onMove, onRaise, onDoubleTap, disabled }) {
    _s();
    /*
   * Tap state lives in a ref, NOT in the effect closure.
   *
   * The first click raises the card, which changes state upstream, which recreates the
   * `onDoubleTap` callback, which re-runs this effect — resetting a closure-local timestamp to
   * 0 and making the second click look like a first one. Double-click silently never fired.
   * A ref survives re-registration, so the gesture no longer depends on render churn.
   */ const tap = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])({
        t: 0,
        x: 0,
        y: 0
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useDragObject.useEffect": ()=>{
            const handle = handleRef.current;
            const node = nodeRef.current;
            if (!handle || !node || disabled) return;
            const onDown = {
                "useDragObject.useEffect.onDown": (e)=>{
                    if (e.button !== 0 || e.target.closest('button,a')) return;
                    e.stopPropagation();
                    const now = performance.now();
                    const second = now - tap.current.t < 320 && Math.hypot(e.clientX - tap.current.x, e.clientY - tap.current.y) < 6;
                    tap.current = {
                        t: now,
                        x: e.clientX,
                        y: e.clientY
                    };
                    let moved = false;
                    handle.setPointerCapture(e.pointerId);
                    handle.dataset.dragging = 'true';
                    onRaise();
                    const start = toWorld(e.clientX, e.clientY);
                    let nx = x;
                    let ny = y;
                    let raf = null;
                    const move = {
                        "useDragObject.useEffect.onDown.move": (ev)=>{
                            const p = toWorld(ev.clientX, ev.clientY);
                            nx = x + (p.x - start.x);
                            ny = y + (p.y - start.y);
                            if (Math.hypot(nx - x, ny - y) > 3) moved = true;
                            if (raf === null) raf = requestAnimationFrame({
                                "useDragObject.useEffect.onDown.move": ()=>{
                                    node.style.left = `${nx}px`;
                                    node.style.top = `${ny}px`;
                                    raf = null;
                                }
                            }["useDragObject.useEffect.onDown.move"]);
                        }
                    }["useDragObject.useEffect.onDown.move"];
                    const up = {
                        "useDragObject.useEffect.onDown.up": ()=>{
                            handle.removeEventListener('pointermove', move);
                            handle.removeEventListener('pointerup', up);
                            handle.removeEventListener('pointercancel', up);
                            delete handle.dataset.dragging;
                            if (raf !== null) cancelAnimationFrame(raf);
                            if (moved) onMove(nx, ny);
                            else if (second && onDoubleTap) onDoubleTap();
                        }
                    }["useDragObject.useEffect.onDown.up"];
                    handle.addEventListener('pointermove', move);
                    handle.addEventListener('pointerup', up);
                    handle.addEventListener('pointercancel', up);
                }
            }["useDragObject.useEffect.onDown"];
            handle.addEventListener('pointerdown', onDown);
            return ({
                "useDragObject.useEffect": ()=>handle.removeEventListener('pointerdown', onDown)
            })["useDragObject.useEffect"];
        }
    }["useDragObject.useEffect"], [
        handleRef,
        nodeRef,
        x,
        y,
        toWorld,
        onMove,
        onRaise,
        onDoubleTap,
        disabled
    ]);
}
_s(useDragObject, "Z9Sw8F/7/Od4jD+D1h7cpk11rL8=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/deep-link.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cardUrl",
    ()=>cardUrl,
    "clearCardParam",
    ()=>clearCardParam,
    "readCardParam",
    ()=>readCardParam,
    "writeCardParam",
    ()=>writeCardParam
]);
/**
 * `?card=` — the canvas's one piece of addressable state.
 *
 * The canvas is a single URL, which meant nothing inside it could be linked to: a project only
 * existed as a card you had to be told to pan to. This puts whichever card you deliberately
 * opened into the address bar, and opens it again when someone follows that address.
 *
 * Written with `history.replaceState`, NOT `next/navigation`'s router:
 *
 *   - `router.replace` re-renders the tree and round-trips to the server for the RSC payload.
 *     The camera transform lives in a ref that is written straight to `world.style.transform`
 *     in a rAF loop, so a remount would drop the viewer wherever the fresh render decided —
 *     and the whole point of CLAUDE.md's first rule is that this never goes through React.
 *   - `replaceState` over `pushState` because opening a card is not browsing. Every open would
 *     otherwise add a back-button step that undoes nothing visible, and twenty cards in you
 *     could not get back to the page you arrived from.
 */ const PARAM = 'card';
function readCardParam() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    try {
        const raw = new URLSearchParams(window.location.search).get(PARAM);
        return raw?.trim() || null;
    } catch  {
        return null;
    }
}
function writeCardParam(id) {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    try {
        const url = new URL(window.location.href);
        if (url.searchParams.get(PARAM) === id) return;
        if (id) url.searchParams.set(PARAM, id);
        else url.searchParams.delete(PARAM);
        window.history.replaceState(null, '', url.toString());
    } catch  {
    /* sandboxed iframe, or an opaque origin — the canvas works fine without an address */ }
}
function clearCardParam(id) {
    if (readCardParam() === id) writeCardParam(null);
}
function cardUrl(id) {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    const url = new URL(window.location.href);
    url.search = '';
    url.hash = '';
    url.searchParams.set(PARAM, id);
    return url.toString();
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/dock.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getFoldersServerSnapshot",
    ()=>getFoldersServerSnapshot,
    "getFoldersSnapshot",
    ()=>getFoldersSnapshot,
    "subscribeFolders",
    ()=>subscribeFolders,
    "toggleFolder",
    ()=>toggleFolder
]);
'use client';
/**
 * Which dock folders are expanded.
 *
 * Kept in localStorage because an expanded folder is a preference, not a transient popover —
 * someone who lives in the arcade should find it open tomorrow. Same external-store shape as
 * lib/theme.ts and lib/eggs.ts, and for the same reason: reading localStorage during render is
 * a hydration mismatch, and copying it into state in an effect cascades a render on mount.
 *
 * The snapshot is a cached frozen array, so `useSyncExternalStore` sees a stable reference and
 * does not loop.
 */ const KEY = 'canvas.folders';
const EMPTY = Object.freeze([]);
let cache = null;
const listeners = new Set();
function read() {
    if (cache) return cache;
    if (typeof localStorage === 'undefined') return cache = EMPTY;
    try {
        const raw = localStorage.getItem(KEY);
        const parsed = raw ? JSON.parse(raw) : null;
        cache = Array.isArray(parsed) ? Object.freeze(parsed.filter((x)=>typeof x === 'string')) : EMPTY;
    } catch  {
        cache = EMPTY;
    }
    return cache;
}
const subscribeFolders = (fn)=>{
    listeners.add(fn);
    return ()=>listeners.delete(fn);
};
const getFoldersSnapshot = ()=>read();
const getFoldersServerSnapshot = ()=>EMPTY;
function toggleFolder(id) {
    const open = read();
    const next = open.includes(id) ? open.filter((x)=>x !== id) : [
        ...open,
        id
    ];
    cache = Object.freeze(next);
    try {
        localStorage.setItem(KEY, JSON.stringify(next));
    } catch  {
    /* private mode — it just won't survive the tab */ }
    for (const l of listeners)l();
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/eggs.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "EGGS",
    ()=>EGGS,
    "findEgg",
    ()=>findEgg,
    "getEggsServerSnapshot",
    ()=>getEggsServerSnapshot,
    "getEggsSnapshot",
    ()=>getEggsSnapshot,
    "hasEgg",
    ()=>hasEgg,
    "subscribeEggs",
    ()=>subscribeEggs
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/audio.ts [app-client] (ecmascript)");
'use client';
;
/**
 * Which easter eggs this visitor has found.
 *
 * Same external-store shape as lib/theme.ts and lib/best.ts, and for the same reason: reading
 * localStorage during render is a hydration mismatch, and copying it into state in an effect
 * cascades a render on every mount.
 */ const KEY = 'canvas.eggs';
const EGGS = [
    {
        id: 'konami',
        label: 'Up up down down…',
        hint: 'Enter the code'
    },
    {
        id: 'terminal',
        label: 'Found the terminal',
        hint: 'It has to be unlocked first'
    },
    {
        id: 'deepspace',
        label: 'Went looking',
        hint: 'Pan much further than anyone should'
    },
    {
        id: 'completionist',
        label: 'Opened everything',
        hint: 'Every card in the dock, at once'
    },
    {
        id: 'tidy-freak',
        label: 'Tried every arrangement',
        hint: 'All five of them'
    },
    {
        id: 'nose-to-glass',
        label: 'Nose against the glass',
        hint: 'Zoom all the way in'
    },
    {
        id: 'chameleon',
        label: 'Wore every theme',
        hint: 'All eighteen of them'
    },
    {
        id: 'still-here',
        label: 'Still here?',
        hint: 'Stop touching it for a while'
    },
    {
        id: 'xyzzy',
        label: 'xyzzy',
        hint: 'A magic word, somewhere you can type'
    }
];
/** Module constant, so the server snapshot is the same object every time. */ const EMPTY = Object.freeze([]);
let cache = null;
const listeners = new Set();
function read() {
    if (cache) return cache;
    if (typeof localStorage === 'undefined') return cache = EMPTY;
    try {
        const raw = localStorage.getItem(KEY);
        const parsed = raw ? JSON.parse(raw) : null;
        cache = Array.isArray(parsed) ? Object.freeze(parsed.filter((x)=>typeof x === 'string')) : EMPTY;
    } catch  {
        cache = EMPTY;
    }
    return cache;
}
const subscribeEggs = (fn)=>{
    listeners.add(fn);
    return ()=>listeners.delete(fn);
};
const getEggsSnapshot = ()=>read();
const getEggsServerSnapshot = ()=>EMPTY;
const hasEgg = (id)=>read().includes(id);
function findEgg(id) {
    const current = read();
    if (current.includes(id)) return false;
    cache = Object.freeze([
        ...current,
        id
    ]);
    try {
        localStorage.setItem(KEY, JSON.stringify(cache));
    } catch  {
    // private mode: the unlock still holds for this session
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["play"])('unlock');
    for (const fn of listeners)fn();
    return true;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/opens.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "noteOpen",
    ()=>noteOpen,
    "noteReferrer",
    ()=>noteReferrer
]);
/**
 * Queues "this card was opened" and flushes it in batches, once the tab is admitted.
 *
 * One request per card open would be a request every time someone clicks the dock, on a canvas
 * whose whole point is that clicking things is cheap. So opens accumulate in a Set and go out
 * together — on a short debounce, and again with `sendBeacon` when the page is being hidden,
 * which is the only send that survives a tab close.
 *
 * Nothing goes out before the site's admission gate (`lib/admission.ts`) has let the tab in:
 * trusted input, no webdriver, eight seconds of dwell. Before that gate, this posted on the first
 * card open, so the scraper fleet the visit gate was built against filled this table too. Opens
 * queued before admission go out in one batch the moment it arrives; a tab that is never
 * admitted sends none.
 *
 * A Set, not an array: opening the same card six times in one visit says the same thing as
 * opening it once, and counting the fidget would make the numbers useless.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$admission$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/admission.ts [app-client] (ecmascript)");
'use client';
;
const queue = new Set();
let timer = null;
let listening = false;
let waiting = false;
function post(body, useBeacon) {
    try {
        // sendBeacon is the only thing guaranteed to go out once the page is being torn down
        if (useBeacon && navigator.sendBeacon?.('/api/opens', new Blob([
            body
        ], {
            type: 'application/json'
        }))) return;
        void fetch('/api/opens', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body,
            keepalive: true
        }).catch(()=>{});
    } catch  {
    /* counting is the least important thing on this page */ }
}
function send(useBeacon) {
    if (timer) {
        clearTimeout(timer);
        timer = null;
    }
    if (!queue.size) return;
    const body = JSON.stringify({
        opens: [
            ...queue
        ]
    });
    queue.clear();
    post(body, useBeacon);
}
function noteOpen(id) {
    if (("TURBOPACK compile-time value", "object") === 'undefined' || !id) return;
    queue.add(id);
    if (!listening) {
        listening = true;
        /*
     * `pagehide`, not `beforeunload`: beforeunload is ignored on mobile Safari and disables the
     * back-forward cache everywhere. `visibilitychange` covers tab switches, where a phone may
     * never fire pagehide at all. Only an admitted tab sends on the way out.
     */ const hide = ()=>{
            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$admission$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isAdmitted"])()) send(true);
        };
        addEventListener('pagehide', hide);
        addEventListener('visibilitychange', ()=>{
            if (document.visibilityState === 'hidden') hide();
        });
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$admission$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isAdmitted"])()) {
        if (timer) clearTimeout(timer);
        timer = setTimeout(()=>send(false), 4000);
    } else if (!waiting) {
        waiting = true;
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$admission$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["whenAdmitted"])(()=>{
            waiting = false;
            send(false);
        });
    }
}
function noteReferrer() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    try {
        if (!document.referrer) return;
        const host = new URL(document.referrer).hostname;
        if (!host || host === location.hostname) return;
        post(JSON.stringify({
            ref: host
        }), false);
    } catch  {
    /* a malformed referrer is not worth an exception */ }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/ping.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * The visit ping: what the browser sends once a visit is worth counting, and the aggregate
 * buckets the server turns it into.
 *
 * Pure and dependency-free so it can be shared by the client that builds the body, the route
 * that reads it, and a test. Nothing here identifies anyone: every field is a coarse fact about
 * the session (which kind of input, roughly how soon, roughly how wide), and the server only
 * ever stores how many pings fell in each bucket. That is what makes the stats page able to say
 * "most of the traffic arrives on a 800px viewport with focus and touches nothing for a second"
 * without there being a row anywhere that describes one person.
 */ __turbopack_context__.s([
    "BOT",
    ()=>BOT,
    "INPUT_TYPES",
    ()=>INPUT_TYPES,
    "inputBand",
    ()=>inputBand,
    "isBotUA",
    ()=>isBotUA,
    "parsePing",
    ()=>parsePing,
    "pingBuckets",
    ()=>pingBuckets
]);
const INPUT_TYPES = [
    'pointerdown',
    'keydown',
    'wheel',
    'touchstart'
];
const isInput = (x)=>INPUT_TYPES.includes(x);
/** A finite, non-negative number no larger than `max`; anything else is not worth storing. */ const isCount = (x, max)=>typeof x === 'number' && Number.isFinite(x) && x >= 0 && x <= max;
function parsePing(body) {
    if (!body || typeof body !== 'object') return null;
    const { via, input, webdriver, width, focus } = body;
    if (!isInput(via)) return null;
    // an hour is already absurd for time-to-first-input; past that it is a clock, not a person
    if (!isCount(input, 3_600_000)) return null;
    if (typeof webdriver !== 'boolean') return null;
    // 16k is wider than any display; it only exists to keep a nonsense number out of the hash
    if (!isCount(width, 16_000)) return null;
    if (typeof focus !== 'boolean') return null;
    return {
        via,
        input: Math.round(input),
        webdriver,
        width: Math.round(width),
        focus
    };
}
function inputBand(ms) {
    if (ms < 1000) return '<1s';
    if (ms < 3000) return '1-3s';
    if (ms < 10_000) return '3-10s';
    return '10s+';
}
function pingBuckets(p) {
    return [
        `via:${p.via}`,
        `input:${inputBand(p.input)}`,
        `width:${Math.round(p.width / 100) * 100}`,
        `focus:${p.focus ? 'yes' : 'no'}`
    ];
}
const BOT = /bot|crawl|spider|slurp|headless|lighthouse|preview|monitor|probe|scan|fetch|curl|wget|python-requests|node-fetch|axios|facebookexternalhit|embedly|quora link preview|whatsapp|telegram|discord|slack/i;
const isBotUA = (ua)=>!ua || BOT.test(ua);
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/scores.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "beats",
    ()=>beats,
    "fetchBoard",
    ()=>fetchBoard,
    "formatScore",
    ()=>formatScore,
    "getPlayerServerSnapshot",
    ()=>getPlayerServerSnapshot,
    "getPlayerSnapshot",
    ()=>getPlayerSnapshot,
    "lowerWins",
    ()=>lowerWins,
    "postScore",
    ()=>postScore,
    "setPlayerName",
    ()=>setPlayerName,
    "subscribePlayer",
    ()=>subscribePlayer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/arcade.ts [app-client] (ecmascript)");
'use client';
;
function formatScore(game, value) {
    if (!value) return __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["arcade"].noScore;
    const kind = Object.hasOwn(__TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["boards"], game) ? __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["boards"][game].kind : 'points';
    if (kind !== 'time') return value.toLocaleString();
    return `${Math.floor(value / 60)}:${String(Math.round(value) % 60).padStart(2, '0')}`;
}
function beats(game, next, prev) {
    if (next <= 0) return false;
    if (!prev) return true;
    return Object.hasOwn(__TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["boards"], game) && __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["boards"][game].lowerWins ? next < prev : next > prev;
}
const lowerWins = (game)=>Object.hasOwn(__TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["boards"], game) ? __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["boards"][game].lowerWins : false;
/* ------------------------------------------------------------------ player */ const NAME_KEY = 'canvas.player';
/**
 * The name this visitor last posted under.
 *
 * It is what lets the world column say "yours" when the record on it is theirs. That is a claim
 * this browser makes about itself and nothing checks it — someone who types a stranger's name
 * gets a badge they didn't earn. On a board whose scores are self-reported anyway, a server-side
 * identity would be a lock on a door with no walls.
 *
 * An external store rather than `useState` + an effect, for the same reason as `lib/best.ts`:
 * reading localStorage during render is a hydration mismatch, and seeding it from an effect
 * cascades a second render on every mount. The snapshot has to stay referentially stable between
 * writes or `useSyncExternalStore` spins, which for a string means caching the read.
 */ let nameCache = null;
const nameListeners = new Set();
const subscribePlayer = (fn)=>{
    nameListeners.add(fn);
    return ()=>nameListeners.delete(fn);
};
function getPlayerSnapshot() {
    if (nameCache !== null) return nameCache;
    if (typeof localStorage === 'undefined') return nameCache = '';
    try {
        nameCache = localStorage.getItem(NAME_KEY) ?? '';
    } catch  {
        nameCache = '';
    }
    return nameCache;
}
const getPlayerServerSnapshot = ()=>'';
function setPlayerName(name) {
    if (nameCache === name) return;
    nameCache = name;
    try {
        localStorage.setItem(NAME_KEY, name);
    } catch  {
    // private mode or a full quota; the board still takes the score, it just won't say "yours"
    }
    for (const fn of nameListeners)fn();
}
async function fetchBoard(game) {
    const res = await fetch(`/api/scores?game=${encodeURIComponent(game)}`);
    const data = await res.json();
    return data.scores ?? [];
}
async function postScore(game, name, value) {
    const res = await fetch('/api/scores', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            game,
            name,
            value
        })
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data.scores ?? [];
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/themes-seen.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "seeTheme",
    ()=>seeTheme
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$themes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/themes.ts [app-client] (ecmascript)");
'use client';
;
/**
 * Which themes this visitor has actually applied.
 *
 * Kept apart from `lib/eggs.ts` because it is a tally rather than a trophy: eighteen themes is
 * more than anyone flips through in one sitting, so the count has to survive reloads for the egg
 * at the end of it to be reachable at all. Same external-store reasoning as everywhere else —
 * localStorage read lazily and cached, never during render.
 */ const KEY = 'canvas.themes-seen';
let cache = null;
function read() {
    if (cache) return cache;
    cache = new Set();
    if (typeof localStorage === 'undefined') return cache;
    try {
        const raw = localStorage.getItem(KEY);
        const parsed = raw ? JSON.parse(raw) : null;
        if (Array.isArray(parsed)) {
            for (const v of parsed)if (typeof v === 'string') cache.add(v);
        }
    } catch  {
    /* private mode: this session's tally still counts, it just won't outlive the tab */ }
    return cache;
}
function seeTheme(id) {
    const seen = read();
    if (!seen.has(id)) {
        seen.add(id);
        try {
            localStorage.setItem(KEY, JSON.stringify([
                ...seen
            ]));
        } catch  {
        /* as above */ }
    }
    return __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$themes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["themes"].every((t)=>seen.has(t.id));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/use-swipe.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useSwipe",
    ()=>useSwipe
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
function useSwipe(ref, onSwipe, threshold = 24) {
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useSwipe.useEffect": ()=>{
            const el = ref.current;
            if (!el) return;
            let x0 = 0;
            let y0 = 0;
            let active = false;
            const down = {
                "useSwipe.useEffect.down": (e)=>{
                    if (e.pointerType === 'mouse') return;
                    x0 = e.clientX;
                    y0 = e.clientY;
                    active = true;
                }
            }["useSwipe.useEffect.down"];
            const up = {
                "useSwipe.useEffect.up": (e)=>{
                    if (!active) return;
                    active = false;
                    const dx = e.clientX - x0;
                    const dy = e.clientY - y0;
                    if (Math.hypot(dx, dy) < threshold) return;
                    onSwipe(Math.abs(dx) > Math.abs(dy) ? dx > 0 ? 'right' : 'left' : dy > 0 ? 'down' : 'up');
                }
            }["useSwipe.useEffect.up"];
            const cancel = {
                "useSwipe.useEffect.cancel": ()=>{
                    active = false;
                }
            }["useSwipe.useEffect.cancel"];
            const move = {
                "useSwipe.useEffect.move": (e)=>{
                    if (active) e.preventDefault();
                }
            }["useSwipe.useEffect.move"];
            el.addEventListener('pointerdown', down);
            el.addEventListener('pointerup', up);
            el.addEventListener('pointercancel', cancel);
            el.addEventListener('touchmove', move, {
                passive: false
            });
            return ({
                "useSwipe.useEffect": ()=>{
                    el.removeEventListener('pointerdown', down);
                    el.removeEventListener('pointerup', up);
                    el.removeEventListener('pointercancel', cancel);
                    el.removeEventListener('touchmove', move);
                }
            })["useSwipe.useEffect"];
        }
    }["useSwipe.useEffect"], [
        ref,
        onSwipe,
        threshold
    ]);
}
_s(useSwipe, "OD7bBpZva5O2jO+Puf00hKivP7c=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/visits.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "markVisit",
    ()=>markVisit,
    "parseVisits",
    ()=>parseVisits,
    "readVisits",
    ()=>readVisits,
    "visitsSnapshot",
    ()=>visitsSnapshot
]);
/**
 * The visitor's own history, kept only in their browser.
 *
 * The server counts distinct people and nothing else — it cannot tell you which of them you are,
 * so "your 4th visit" has to be counted here. Nothing in this file is ever sent anywhere, which
 * is what lets the card say something personal without the backend knowing anything personal.
 *
 * A visit is a browser session, not a page load: reloading twice is one visit, coming back
 * tomorrow is two. Everything is wrapped because Safari's private mode throws on `localStorage`
 * rather than returning null, and a card is not worth an unhandled rejection.
 */ const KEY = 'canvas.visits';
/** Marks the current tab session, so a reload doesn't count as coming back. */ const SESSION = 'canvas.visits.seen';
function visitsSnapshot() {
    try {
        return localStorage.getItem(KEY);
    } catch  {
        // private mode, or storage disabled outright
        return null;
    }
}
function parseVisits(raw) {
    if (!raw) return null;
    try {
        const v = JSON.parse(raw);
        if (typeof v?.n !== 'number' || typeof v?.first !== 'number') return null;
        if (!Number.isFinite(v.n) || !Number.isFinite(v.first)) return null;
        return {
            n: v.n,
            first: v.first
        };
    } catch  {
        // someone hand-edited the value, which is their right
        return null;
    }
}
function readVisits() {
    return parseVisits(visitsSnapshot());
}
function markVisit() {
    try {
        if (sessionStorage.getItem(SESSION)) return;
        sessionStorage.setItem(SESSION, '1');
        const prev = readVisits();
        const next = prev ? {
            n: prev.n + 1,
            first: prev.first
        } : {
            n: 1,
            first: Date.now()
        };
        localStorage.setItem(KEY, JSON.stringify(next));
    } catch  {
    /* private mode — the card falls back to its first-visit line */ }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_0ig092mp33ppf._.js.map