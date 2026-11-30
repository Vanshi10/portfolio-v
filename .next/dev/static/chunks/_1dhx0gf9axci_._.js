(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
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
"[project]/components/site/contrib-hover.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ContribHover",
    ()=>ContribHover
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$contrib$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/contrib-grid.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
/*
 * The calendar's hover, as GitHub's: a dark tooltip above the square, and a ring on it.
 *
 * An enhancement over a calendar that is already complete: with JavaScript off each square's
 * `<title>` is the native tooltip, and this renders exactly the same markup until it mounts.
 * Mounted, it sets `data-hover`, which turns the squares' own pointer events off (site.css) so the
 * native tooltip no longer doubles the styled one, and listens on the SVG alone, finding the
 * square under the pointer by arithmetic (`cellAt`) rather than with a listener per square. The
 * sentence it shows is read from that square's `<title>`, so the two can never disagree.
 *
 * Positions are written to the DOM directly: React renders once on mount, not per square.
 */ /** The gap between the square's top and the tooltip's caret. */ const LIFT = 8;
function ContribHover({ weeks, children }) {
    _s();
    const body = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const tip = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const ring = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [on, setOn] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ContribHover.useEffect": ()=>{
            const root = body.current;
            const svg = root?.querySelector('svg');
            const scroll = root?.querySelector('.contrib__scroll');
            const t = tip.current;
            const r = ring.current;
            if (!root || !svg || !scroll || !t || !r) return;
            // week,day → the square's sentence; padding slots have no square, so no entry
            const said = new Map();
            for (const rect of svg.querySelectorAll('rect')){
                const week = Math.floor(Number(rect.getAttribute('x')) / __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$contrib$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STEP"]);
                const day = Math.floor(Number(rect.getAttribute('y')) / __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$contrib$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STEP"]);
                said.set(`${week},${day}`, rect.querySelector('title')?.textContent ?? '');
            }
            let shown = null;
            const hide = {
                "ContribHover.useEffect.hide": ()=>{
                    shown = null;
                    t.hidden = true;
                    r.hidden = true;
                }
            }["ContribHover.useEffect.hide"];
            const show = {
                "ContribHover.useEffect.show": (e)=>{
                    const s = svg.getBoundingClientRect();
                    // CSS scales the SVG to fill the block: rendered px per SVG unit
                    const k = s.width / svg.viewBox.baseVal.width;
                    const at = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$contrib$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cellAt"])((e.clientX - s.left) / k, (e.clientY - s.top) / k, weeks);
                    // in a gap, keep the last square: moving between neighbours should not flicker
                    if (!at) return;
                    const key = `${at.week},${at.day}`;
                    const text = said.get(key);
                    if (text === undefined) return hide();
                    if (key === shown) return;
                    shown = key;
                    const b = root.getBoundingClientRect();
                    const x = s.left - b.left + at.week * __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$contrib$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STEP"] * k;
                    const y = s.top - b.top + at.day * __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$contrib$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STEP"] * k;
                    r.style.width = r.style.height = `${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$contrib$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CELL"] * k}px`;
                    r.style.transform = `translate(${x}px, ${y}px)`;
                    r.hidden = false;
                    t.textContent = text;
                    t.hidden = false;
                    // centred on the square, then held inside the block so it never clips at either end
                    const w = t.offsetWidth;
                    const mid = x + __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$contrib$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CELL"] * k / 2;
                    const left = Math.min(Math.max(0, mid - w / 2), Math.max(0, b.width - w));
                    t.style.transform = `translate(${left}px, ${y - t.offsetHeight - LIFT}px)`;
                    t.style.setProperty('--caret', `${mid - left}px`);
                }
            }["ContribHover.useEffect.show"];
            const onDown = {
                "ContribHover.useEffect.onDown": (e)=>{
                    // a tap shows the day and leaves it up until the next tap or a scroll
                    if (e.pointerType !== 'mouse') show(e);
                }
            }["ContribHover.useEffect.onDown"];
            const onLeave = {
                "ContribHover.useEffect.onLeave": (e)=>{
                    if (e.pointerType === 'mouse') hide();
                }
            }["ContribHover.useEffect.onLeave"];
            const onOutside = {
                "ContribHover.useEffect.onOutside": (e)=>{
                    if (shown && !svg.contains(e.target)) hide();
                }
            }["ContribHover.useEffect.onOutside"];
            svg.addEventListener('pointermove', show);
            svg.addEventListener('pointerdown', onDown);
            svg.addEventListener('pointerleave', onLeave);
            scroll.addEventListener('scroll', hide, {
                passive: true
            });
            document.addEventListener('pointerdown', onOutside);
            setOn(true);
            return ({
                "ContribHover.useEffect": ()=>{
                    svg.removeEventListener('pointermove', show);
                    svg.removeEventListener('pointerdown', onDown);
                    svg.removeEventListener('pointerleave', onLeave);
                    scroll.removeEventListener('scroll', hide);
                    document.removeEventListener('pointerdown', onOutside);
                }
            })["ContribHover.useEffect"];
        }
    }["ContribHover.useEffect"], [
        weeks
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "contrib__body",
        ref: body,
        "data-hover": on ? '' : undefined,
        children: [
            children,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "contrib__ring",
                ref: ring,
                "aria-hidden": true,
                hidden: true
            }, void 0, false, {
                fileName: "[project]/components/site/contrib-hover.tsx",
                lineNumber: 112,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "contrib__tip",
                ref: tip,
                "aria-hidden": true,
                hidden: true
            }, void 0, false, {
                fileName: "[project]/components/site/contrib-hover.tsx",
                lineNumber: 113,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/site/contrib-hover.tsx",
        lineNumber: 109,
        columnNumber: 5
    }, this);
}
_s(ContribHover, "UzIdCUmlowiJexILFPmAFuGillQ=");
_c = ContribHover;
var _c;
__turbopack_context__.k.register(_c, "ContribHover");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/site/job-card.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "JobCard",
    ()=>JobCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/content/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$site$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/site.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$rich$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/rich.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
function JobCard({ slug, period, place, role, company, lede, highlights, stack }) {
    _s();
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const bodyId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
        className: "job reveal",
        id: `job-${slug}`,
        "data-job": true,
        "data-open": open ? '1' : '0',
        children: [
            period || place ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "job__when",
                children: [
                    period ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        children: period
                    }, void 0, false, {
                        fileName: "[project]/components/site/job-card.tsx",
                        lineNumber: 51,
                        columnNumber: 21
                    }, this) : null,
                    place
                ]
            }, void 0, true, {
                fileName: "[project]/components/site/job-card.tsx",
                lineNumber: 50,
                columnNumber: 9
            }, this) : null,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    className: "job__toggle",
                    "aria-expanded": open,
                    "aria-controls": bodyId,
                    onClick: ()=>setOpen((o)=>!o),
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: [
                                role,
                                company ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "job__at",
                                    children: [
                                        " — ",
                                        company
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/site/job-card.tsx",
                                    lineNumber: 65,
                                    columnNumber: 30
                                }, this) : null
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/site/job-card.tsx",
                            lineNumber: 64,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "job__chev",
                            "aria-hidden": true
                        }, void 0, false, {
                            fileName: "[project]/components/site/job-card.tsx",
                            lineNumber: 67,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "job__sr",
                            children: open ? __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$site$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["site"].experience.collapse : __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$site$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["site"].experience.expand
                        }, void 0, false, {
                            fileName: "[project]/components/site/job-card.tsx",
                            lineNumber: 68,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/site/job-card.tsx",
                    lineNumber: 57,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/site/job-card.tsx",
                lineNumber: 56,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "job__body",
                id: bodyId,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "job__lede",
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$rich$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rich"])(lede)
                    }, void 0, false, {
                        fileName: "[project]/components/site/job-card.tsx",
                        lineNumber: 73,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        className: "job__points",
                        children: highlights.map((h, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$rich$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rich"])(h)
                            }, i, false, {
                                fileName: "[project]/components/site/job-card.tsx",
                                lineNumber: 76,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/components/site/job-card.tsx",
                        lineNumber: 74,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "s-chips",
                        children: stack.map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "s-chip",
                                children: t
                            }, t, false, {
                                fileName: "[project]/components/site/job-card.tsx",
                                lineNumber: 81,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/components/site/job-card.tsx",
                        lineNumber: 79,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/site/job-card.tsx",
                lineNumber: 72,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/site/job-card.tsx",
        lineNumber: 48,
        columnNumber: 5
    }, this);
}
_s(JobCard, "SFPDVChFasxYOgs+SxEkm8HLuYI=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"]
    ];
});
_c = JobCard;
var _c;
__turbopack_context__.k.register(_c, "JobCard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/site/motion.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SiteMotion",
    ()=>SiteMotion
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/gsap/ScrollTrigger.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$gsap$2f$react$2f$src$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@gsap/react/src/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lenis$2f$dist$2f$lenis$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lenis/dist/lenis.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$site$2d$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/site-motion.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].registerPlugin(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$gsap$2f$react$2f$src$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGSAP"], __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"]);
function SiteMotion({ children }) {
    _s();
    const root = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$gsap$2f$react$2f$src$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGSAP"])({
        "SiteMotion.useGSAP": ()=>{
            const reduced = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$site$2d$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["prefersReducedMotion"])();
            /*
       * Listeners and rAF loops GSAP does not own. A gsap context reverts tweens and
       * ScrollTriggers; it knows nothing about `addEventListener` or `requestAnimationFrame`,
       * so those are drained by hand in the cleanup returned below. Local to this run of the
       * hook — a module-level array would be shared between mounts and drain the wrong ones.
       */ const cleanups = [];
            /* ── Lenis ────────────────────────────────────────────────────────
       * Smooth scrolling is motion too, so reduced motion gets the native scroller. Lenis
       * drives the real scroll position rather than transforming a wrapper, so ScrollTrigger
       * needs no scrollerProxy — only its update hook and Lenis's raf on gsap's ticker.
       * lagSmoothing(0) stops a dropped frame desyncing scrub from scroll.
       */ let lenis = null;
            const bar = root.current?.querySelector('[data-site-bar]');
            const setStuck = {
                "SiteMotion.useGSAP.setStuck": (y)=>{
                    if (bar) bar.dataset.stuck = y > 24 ? '1' : '0';
                    /* drives the back-to-top control: far enough down that getting back is a real chore */ if (root.current) root.current.dataset.far = y > 900 ? '1' : '0';
                }
            }["SiteMotion.useGSAP.setStuck"];
            if (!reduced) {
                lenis = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lenis$2f$dist$2f$lenis$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]({
                    duration: 1.05,
                    smoothWheel: true
                });
                lenis.on('scroll', {
                    "SiteMotion.useGSAP": (e)=>{
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].update();
                        setStuck(e.scroll);
                    }
                }["SiteMotion.useGSAP"]);
                const raf = {
                    "SiteMotion.useGSAP.raf": (t)=>lenis?.raf(t * 1000)
                }["SiteMotion.useGSAP.raf"];
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].ticker.add(raf);
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].ticker.lagSmoothing(0);
                /* gsap.ticker is global and outlives this component, so remove the callback explicitly */ cleanups.push({
                    "SiteMotion.useGSAP": ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].ticker.remove(raf)
                }["SiteMotion.useGSAP"]);
            } else {
                const onScroll = {
                    "SiteMotion.useGSAP.onScroll": ()=>setStuck(window.scrollY)
                }["SiteMotion.useGSAP.onScroll"];
                window.addEventListener('scroll', onScroll, {
                    passive: true
                });
                cleanups.push({
                    "SiteMotion.useGSAP": ()=>window.removeEventListener('scroll', onScroll)
                }["SiteMotion.useGSAP"]);
            }
            /* in-page links have to go through Lenis or they fight the smooth scroller */ const barH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--bar-h')) || 64;
            const anchors = root.current?.querySelectorAll('a[href^="#"]') ?? [];
            let flashTimer = 0;
            const onAnchor = {
                "SiteMotion.useGSAP.onAnchor": (e)=>{
                    const a = e.currentTarget;
                    const target = document.querySelector(a.getAttribute('href'));
                    if (!target || !lenis) return;
                    e.preventDefault();
                    /*
         * Land the section's *content* just under the bar, not its box.
         *
         * A section carries up to 128px of its own top padding, so scrolling its box below the
         * bar left the heading a further ~108px down and the jump consistently stopped short.
         *
         * Two things have to be in this sum, and missing either leaves it wrong: Lenis applies
         * `scroll-margin-top` *in addition to* the offset given here, so the offset has to add
         * that margin back before subtracting the bar. Measured, not assumed — with a naive
         * `padTop - barH` the landing was 44px out, exactly the amount `scroll-margin-top`
         * had already contributed.
         */ const cs = getComputedStyle(target);
                    const padTop = parseFloat(cs.paddingTop) || 0;
                    const scrollMargin = parseFloat(cs.scrollMarginTop) || 0;
                    lenis.scrollTo(target, {
                        offset: scrollMargin + padTop - barH - 12
                    });
                    /*
         * Flash the thing you were sent to.
         *
         * Set as an attribute rather than relying on `:target`, because the handler above calls
         * preventDefault — the hash never changes, so `:target` would never match. Re-triggering
         * needs the attribute removed and re-added, hence the reflow read.
         */ window.clearTimeout(flashTimer);
                    target.removeAttribute('data-flash');
                    void target.offsetWidth;
                    target.setAttribute('data-flash', '1');
                    /* must outlast the CSS animation (2 × 1s) or the highlight is cut off mid-pulse */ flashTimer = window.setTimeout({
                        "SiteMotion.useGSAP.onAnchor": ()=>target.removeAttribute('data-flash')
                    }["SiteMotion.useGSAP.onAnchor"], 2100);
                }
            }["SiteMotion.useGSAP.onAnchor"];
            anchors.forEach({
                "SiteMotion.useGSAP": (a)=>a.addEventListener('click', onAnchor)
            }["SiteMotion.useGSAP"]);
            cleanups.push({
                "SiteMotion.useGSAP": ()=>{
                    window.clearTimeout(flashTimer);
                    anchors.forEach({
                        "SiteMotion.useGSAP": (a)=>a.removeEventListener('click', onAnchor)
                    }["SiteMotion.useGSAP"]);
                }
            }["SiteMotion.useGSAP"]);
            /* ── The hero's cursor light ──────────────────────────────────────
       * Not a GSAP tween — a rAF lerp writing two custom properties, the same shape as the
       * canvas cursor. Gated on a real pointer: a spotlight with nothing to follow is a hole.
       */ if (!reduced && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$site$2d$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hasFinePointer"])()) {
                const hero = root.current?.querySelector('[data-hero]');
                const light = root.current?.querySelector('[data-hero-light]');
                if (hero && light) {
                    const target = {
                        x: 0,
                        y: 0
                    };
                    const smooth = {
                        x: 0,
                        y: 0
                    };
                    let seeded = false;
                    let frame = 0;
                    /* accumulated idle offset, and the timestamp it was last advanced from */ let driftX = 0;
                    let driftY = 0;
                    let last = performance.now();
                    const onMove = {
                        "SiteMotion.useGSAP.onMove": (e)=>{
                            if (e.pointerType === 'touch') return;
                            const r = hero.getBoundingClientRect();
                            if (e.clientY > r.bottom) {
                                light.dataset.on = '0';
                                return;
                            }
                            target.x = e.clientX - r.left;
                            target.y = e.clientY - r.top;
                            if (!seeded) {
                                smooth.x = target.x;
                                smooth.y = target.y;
                                seeded = true;
                            }
                            light.dataset.on = '1';
                        }
                    }["SiteMotion.useGSAP.onMove"];
                    /*
           * The same lerped position drives the parallax, so the light and the grid can never
           * disagree about where the pointer is. Layers move by different amounts and in
           * opposite senses — the grid against the pointer, the bloom with it — which is what
           * gives the hero depth instead of a flat slide.
           */ const lines = root.current?.querySelector('[data-hero-lines]');
                    const glow = root.current?.querySelector('[data-hero-glow]');
                    const tick = {
                        "SiteMotion.useGSAP.tick": ()=>{
                            smooth.x += (target.x - smooth.x) * 0.11;
                            smooth.y += (target.y - smooth.y) * 0.11;
                            light.style.setProperty('--sx', `${smooth.x.toFixed(1)}px`);
                            light.style.setProperty('--sy', `${smooth.y.toFixed(1)}px`);
                            /*
             * Idle drift — continuous, not an oscillation.
             *
             * This started as two slow sines and read as completely static: a 57-second period
             * at 16px amplitude works out to ~1.6px/sec, which is real motion and invisible
             * motion. It accumulates distance every frame now, so the grid is *always* travelling
             * at ~44px/sec — half a grid tile every second.
             *
             * The heading rotates slowly (a full turn every ~70s) so it never settles into one
             * direction, and the offset wraps at 88px — one grid tile — so the wrap is invisible.
             * Frame-time is clamped so a backgrounded tab returning after a long pause does not
             * jump the grid across the screen in one frame.
             */ const now = performance.now();
                            const dt = Math.min((now - last) / 1000, 0.05);
                            last = now;
                            const heading = now / 1000 * 0.09;
                            driftX = (driftX + Math.cos(heading) * 44 * dt) % 88;
                            driftY = (driftY + Math.sin(heading) * 44 * dt) % 88;
                            let px = 0;
                            let py = 0;
                            let gx = 0;
                            let gy = 0;
                            if (seeded) {
                                const r = hero.getBoundingClientRect();
                                /* -0.5 … 0.5 across the hero, so direction follows the pointer rather than a loop */ const nx = smooth.x / Math.max(r.width, 1) - 0.5;
                                const ny = smooth.y / Math.max(r.height, 1) - 0.5;
                                px = -nx * 46;
                                py = -ny * 30;
                                gx = nx * 26;
                                gy = ny * 16;
                            }
                            /* grid against the pointer, bloom with it — the opposition is what reads as depth */ if (lines) {
                                lines.style.transform = `translate3d(${(px + driftX).toFixed(1)}px, ${(py + driftY).toFixed(1)}px, 0)`;
                            }
                            /*
             * The bloom must not wrap — a soft shape jumping 88px would be obvious — so it gets
             * the un-wrapped heading as a gentle sway instead.
             * `translate`, not `transform`: GSAP owns the bloom's transform for the scale breathe.
             */ if (glow) {
                                glow.style.translate = `${(gx + Math.cos(heading) * 18).toFixed(1)}px ${(gy + Math.sin(heading) * 12).toFixed(1)}px`;
                            }
                            frame = requestAnimationFrame(tick);
                        }
                    }["SiteMotion.useGSAP.tick"];
                    window.addEventListener('pointermove', onMove, {
                        passive: true
                    });
                    frame = requestAnimationFrame(tick);
                    cleanups.push({
                        "SiteMotion.useGSAP": ()=>{
                            window.removeEventListener('pointermove', onMove);
                            cancelAnimationFrame(frame);
                        }
                    }["SiteMotion.useGSAP"]);
                }
            }
            /* ── Everything scroll-driven ─────────────────────────────────────
       * One matchMedia owns the lot. Triggers are created top-to-bottom in page order, which is
       * the refresh order ScrollTrigger wants.
       */ const mm = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].matchMedia();
            mm.add(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$site$2d$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SITE_MEDIA"], {
                "SiteMotion.useGSAP": (ctx)=>{
                    if (ctx.conditions?.reduce) return;
                    /* hero intro */ const intro = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].timeline({
                        defaults: {
                            ease: 'power3.out'
                        }
                    });
                    intro.from('[data-hero-grid]', {
                        autoAlpha: 0,
                        duration: 1.1
                    }, 0).from('[data-intro="eyebrow"]', {
                        y: 14,
                        autoAlpha: 0,
                        duration: 0.6
                    }, 0.1)/* the clip is on .name__line; the child moves, so letters rise out of nothing */ .from('.name__line > span', {
                        yPercent: 108,
                        duration: 0.95,
                        stagger: 0.08
                    }, 0.15).from('.word > span', {
                        yPercent: 105,
                        duration: 0.7,
                        stagger: 0.035
                    }, 0.5).from('[data-intro="support"]', {
                        y: 14,
                        autoAlpha: 0,
                        duration: 0.6
                    }, 0.85).from('[data-intro="actions"]', {
                        y: 18,
                        autoAlpha: 0,
                        duration: 0.6
                    }, 0.95);
                    // the stat strip only renders when /edit has numbers in it
                    if (document.querySelector('[data-intro="stats"]')) intro.from('[data-intro="stats"]', {
                        y: 18,
                        autoAlpha: 0,
                        duration: 0.6
                    }, 1.05);
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.toArray('[data-count]').forEach({
                        "SiteMotion.useGSAP": (el)=>{
                            const end = parseFloat(el.dataset.count);
                            const dec = parseInt(el.dataset.dec ?? '0');
                            const o = {
                                v: 0
                            };
                            intro.to(o, {
                                v: end,
                                duration: 1.1,
                                ease: 'power2.out',
                                onUpdate: {
                                    "SiteMotion.useGSAP": ()=>{
                                        el.textContent = o.v.toFixed(dec);
                                    }
                                }["SiteMotion.useGSAP"]
                            }, 1.1);
                        }
                    }["SiteMotion.useGSAP"]);
                    /*
         * Idle drift only where there is no pointer to react to.
         *
         * On a touch screen there is nothing to follow, so the grid keeps a slow constant loop —
         * exactly one 88px tile, which repeats seamlessly. With a mouse this is skipped and the
         * grid is driven by the pointer instead (see the parallax block above), because a
         * background that always slides the same way reads as a loop no matter how slow it is.
         */ if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$site$2d$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hasFinePointer"])()) {
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to('[data-hero-lines]', {
                            x: 88,
                            y: 88,
                            duration: 9,
                            ease: 'none',
                            repeat: -1
                        });
                    }
                    /* the bloom breathes regardless — it is not directional, so it never reads as a loop */ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to('[data-hero-glow]', {
                        scale: 1.12,
                        duration: 13,
                        ease: 'sine.inOut',
                        repeat: -1,
                        yoyo: true,
                        transformOrigin: '50% 20%'
                    });
                    /* hero drifts out */ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to('[data-hero-inner]', {
                        yPercent: -12,
                        autoAlpha: 0.25,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: '[data-hero]',
                            start: 'top top',
                            end: 'bottom top',
                            scrub: true
                        }
                    });
                    /*
         * Skills: ONE trigger for the whole toolbox, not one per group. Per-group triggers at
         * `top 85%` left the bottom rows unrevealed when the section filled the screen — the
         * section exists to be legible in one look, and the reveal must not be what prevents it.
         */ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].from('[data-skills] .s-tool', {
                        y: 12,
                        autoAlpha: 0,
                        duration: 0.45,
                        ease: 'power3.out',
                        stagger: 0.025,
                        scrollTrigger: {
                            trigger: '[data-skills]',
                            start: 'top 70%',
                            once: true
                        }
                    });
                    /* generic entry reveals */ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].set('.reveal', {
                        y: 28,
                        autoAlpha: 0
                    });
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].batch('.reveal', {
                        start: 'top 88%',
                        once: true,
                        onEnter: {
                            "SiteMotion.useGSAP": (batch)=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(batch, {
                                    y: 0,
                                    autoAlpha: 1,
                                    duration: 0.7,
                                    ease: 'power3.out',
                                    stagger: 0.09,
                                    overwrite: true
                                })
                        }["SiteMotion.useGSAP"]
                    });
                    /* experience: light the index row matching the job in view */ const items = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.toArray('[data-xp-item]');
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.toArray('[data-job]').forEach({
                        "SiteMotion.useGSAP": (job, i)=>{
                            const light = {
                                "SiteMotion.useGSAP.light": ()=>items.forEach({
                                        "SiteMotion.useGSAP.light": (it, j)=>{
                                            it.dataset.on = j === i ? '1' : '0';
                                        }
                                    }["SiteMotion.useGSAP.light"])
                            }["SiteMotion.useGSAP.light"];
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].create({
                                trigger: job,
                                start: 'top 55%',
                                end: 'bottom 55%',
                                onEnter: light,
                                onEnterBack: light
                            });
                        }
                    }["SiteMotion.useGSAP"]);
                    /*
         * Work screenshots no longer drift inside their frames. The drift needed the image scaled
         * to 1.16 for headroom, which cropped ~8% off every edge of every screenshot — and the
         * whole screenshot is the point. They sit still, fitted, never cropped.
         */ /* closer parallax */ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to('[data-closer-field]', {
                        yPercent: 14,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: '[data-closer]',
                            start: 'top bottom',
                            end: 'bottom top',
                            scrub: true
                        }
                    });
                }
            }["SiteMotion.useGSAP"]);
            /*
       * Fonts and lazily-decoded images change layout metrics, which moves every trigger.
       * Viewport resize is handled automatically; these are not.
       */ void document.fonts?.ready.then({
                "SiteMotion.useGSAP": ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].refresh()
            }["SiteMotion.useGSAP"]);
            return ({
                "SiteMotion.useGSAP": ()=>{
                    lenis?.destroy();
                    mm.revert();
                    cleanups.forEach({
                        "SiteMotion.useGSAP": (fn)=>fn()
                    }["SiteMotion.useGSAP"]);
                }
            })["SiteMotion.useGSAP"];
        }
    }["SiteMotion.useGSAP"], {
        scope: root
    });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: root,
        "data-scroll-page": true,
        className: "site",
        children: children
    }, void 0, false, {
        fileName: "[project]/components/site/motion.tsx",
        lineNumber: 380,
        columnNumber: 5
    }, this);
}
_s(SiteMotion, "zB1iyNZzwhay0S5kVAi3Ku2nFuE=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$gsap$2f$react$2f$src$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGSAP"]
    ];
});
_c = SiteMotion;
var _c;
__turbopack_context__.k.register(_c, "SiteMotion");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/site/nav-drawer.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "NavDrawer",
    ()=>NavDrawer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2d$dom$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react-dom/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/content/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$site$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/site.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
function NavDrawer() {
    _s();
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const panel = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const button = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    /*
   * "Are we on the client yet?" — portals need a DOM to target and there is none during the
   * server render. `useSyncExternalStore` rather than `useState` + an effect, matching
   * lib/theme.ts and lib/shell-mode.ts: setting state in an effect costs a second render on
   * every mount, and the lint rule in this repo rejects it outright.
   */ const mounted = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"])({
        "NavDrawer.useSyncExternalStore[mounted]": ()=>({
                "NavDrawer.useSyncExternalStore[mounted]": ()=>{}
            })["NavDrawer.useSyncExternalStore[mounted]"]
    }["NavDrawer.useSyncExternalStore[mounted]"], {
        "NavDrawer.useSyncExternalStore[mounted]": ()=>true
    }["NavDrawer.useSyncExternalStore[mounted]"], {
        "NavDrawer.useSyncExternalStore[mounted]": ()=>false
    }["NavDrawer.useSyncExternalStore[mounted]"]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "NavDrawer.useEffect": ()=>{
            document.documentElement.toggleAttribute('data-drawer', open);
            if (!open) return;
            const onKey = {
                "NavDrawer.useEffect.onKey": (e)=>{
                    if (e.key === 'Escape') {
                        setOpen(false);
                        button.current?.focus();
                    }
                }
            }["NavDrawer.useEffect.onKey"];
            document.addEventListener('keydown', onKey);
            /* focus moves into the panel, or the drawer is invisible to a keyboard and a screen reader */ panel.current?.querySelector('a')?.focus();
            return ({
                "NavDrawer.useEffect": ()=>{
                    document.removeEventListener('keydown', onKey);
                    document.documentElement.removeAttribute('data-drawer');
                }
            })["NavDrawer.useEffect"];
        }
    }["NavDrawer.useEffect"], [
        open
    ]);
    const links = [
        {
            href: '#about',
            label: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$site$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["site"].nav.about
        },
        {
            href: '#skills',
            label: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$site$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["site"].nav.skills
        },
        {
            href: '#experience',
            label: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$site$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["site"].nav.experience
        },
        {
            href: '#work',
            label: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$site$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["site"].nav.work
        },
        {
            href: '#contact',
            label: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$site$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["site"].nav.contact
        }
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                ref: button,
                type: "button",
                className: "burger",
                "aria-expanded": open,
                "aria-controls": "site-drawer",
                "aria-label": open ? __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$site$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["site"].nav.closeMenu : __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$site$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["site"].nav.openMenu,
                onClick: ()=>setOpen((o)=>!o),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        "aria-hidden": true
                    }, void 0, false, {
                        fileName: "[project]/components/site/nav-drawer.tsx",
                        lineNumber: 82,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        "aria-hidden": true
                    }, void 0, false, {
                        fileName: "[project]/components/site/nav-drawer.tsx",
                        lineNumber: 83,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        "aria-hidden": true
                    }, void 0, false, {
                        fileName: "[project]/components/site/nav-drawer.tsx",
                        lineNumber: 84,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/site/nav-drawer.tsx",
                lineNumber: 73,
                columnNumber: 7
            }, this),
            mounted ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2d$dom$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createPortal"])(/*
             * `site` on the portal root is load-bearing: every drawer rule is scoped `.site .x`,
             * and portalling to <body> took the panel out of that subtree — the styles silently
             * stopped matching and it rendered as a 428×48 strip. `display: contents` keeps the
             * class in the ancestor chain without adding a box.
             */ /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "site drawer__root",
                "data-open": open ? '1' : '0',
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "drawer__scrim",
                        tabIndex: -1,
                        "aria-hidden": true,
                        onClick: ()=>setOpen(false)
                    }, void 0, false, {
                        fileName: "[project]/components/site/nav-drawer.tsx",
                        lineNumber: 97,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        id: "site-drawer",
                        className: "drawer",
                        ref: panel,
                        /* inert while closed, or its links stay in the tab order behind the page */ inert: !open,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                            "aria-label": __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$site$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["site"].nav.sectionsLabel,
                            children: [
                                links.map((l)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: l.href,
                                        onClick: ()=>setOpen(false),
                                        children: l.label
                                    }, l.href, false, {
                                        fileName: "[project]/components/site/nav-drawer.tsx",
                                        lineNumber: 114,
                                        columnNumber: 17
                                    }, this)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    className: "drawer__desk",
                                    href: "/canvas",
                                    onClick: ()=>setOpen(false),
                                    children: [
                                        __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$site$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["site"].nav.desk,
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "drawer__badge",
                                            children: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$site$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["site"].toDeskBadge
                                        }, void 0, false, {
                                            fileName: "[project]/components/site/nav-drawer.tsx",
                                            lineNumber: 120,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/site/nav-drawer.tsx",
                                    lineNumber: 118,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/site/nav-drawer.tsx",
                            lineNumber: 112,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/site/nav-drawer.tsx",
                        lineNumber: 105,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/site/nav-drawer.tsx",
                lineNumber: 95,
                columnNumber: 13
            }, this), document.body) : null
        ]
    }, void 0, true, {
        fileName: "[project]/components/site/nav-drawer.tsx",
        lineNumber: 72,
        columnNumber: 5
    }, this);
}
_s(NavDrawer, "AqksQfPX421MTXNRgANyBFXSV3Y=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"]
    ];
});
_c = NavDrawer;
var _c;
__turbopack_context__.k.register(_c, "NavDrawer");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/site/pointer-trail.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PointerTrail",
    ()=>PointerTrail
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
const lifetime = 620;
function PointerTrail() {
    _s();
    const canvas = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PointerTrail.useEffect": ()=>{
            const layer = canvas.current;
            const context = layer?.getContext('2d');
            if (!layer || !context) return;
            const motion = matchMedia('(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)');
            let points = [];
            let target;
            let x = 0;
            let y = 0;
            let vx = 0;
            let vy = 0;
            let lastFrame = 0;
            let raf = 0;
            let width = 0;
            let height = 0;
            const reset = {
                "PointerTrail.useEffect.reset": ()=>{
                    cancelAnimationFrame(raf);
                    raf = 0;
                    target = undefined;
                    points = [];
                    context.clearRect(0, 0, width, height);
                }
            }["PointerTrail.useEffect.reset"];
            const resize = {
                "PointerTrail.useEffect.resize": ()=>{
                    reset();
                    const scale = Math.min(devicePixelRatio || 1, 2);
                    width = layer.clientWidth;
                    height = layer.clientHeight;
                    layer.width = Math.round(width * scale);
                    layer.height = Math.round(height * scale);
                    context.setTransform(scale, 0, 0, scale, 0, 0);
                    context.lineCap = 'round';
                    context.lineWidth = 1.25;
                }
            }["PointerTrail.useEffect.resize"];
            const frame = {
                "PointerTrail.useEffect.frame": (time)=>{
                    raf = 0;
                    if (!target) return;
                    const step = Math.min(Math.max((time - lastFrame) / 16.67, 0), 1.5);
                    lastFrame = time;
                    vx = (vx + (target.x - x) * 0.19 * step) * 0.7 ** step;
                    vy = (vy + (target.y - y) * 0.19 * step) * 0.7 ** step;
                    x += vx * step;
                    y += vy * step;
                    if (time - target.time < 140) points.push({
                        x,
                        y,
                        time
                    });
                    while(points.length && time - points[0].time >= lifetime)points.shift();
                    context.clearRect(0, 0, width, height);
                    if (!points.length) {
                        target = undefined;
                        return;
                    }
                    context.strokeStyle = getComputedStyle(layer).color;
                    for(let strand = 0; strand < 6; strand++){
                        let previousX = points[0].x;
                        let previousY = points[0].y;
                        for(let i = 1; i < points.length; i++){
                            const point = points[i];
                            const dx = point.x - points[i - 1].x;
                            const dy = point.y - points[i - 1].y;
                            const distance = Math.hypot(dx, dy);
                            const fade = 1 - (time - point.time) / lifetime;
                            const wave = Math.sin(point.time / 47 + strand * 0.85);
                            const spread = Math.min(distance * 0.65, 22) * wave * fade;
                            const nextX = point.x - dy / (distance || 1) * spread;
                            const nextY = point.y + dx / (distance || 1) * spread;
                            context.globalAlpha = 0.34 * fade ** 2;
                            context.beginPath();
                            context.moveTo(previousX, previousY);
                            context.lineTo(nextX, nextY);
                            context.stroke();
                            previousX = nextX;
                            previousY = nextY;
                        }
                    }
                    raf = requestAnimationFrame(frame);
                }
            }["PointerTrail.useEffect.frame"];
            const move = {
                "PointerTrail.useEffect.move": (event)=>{
                    if (!motion.matches || event.pointerType === 'touch') return;
                    const time = performance.now();
                    if (!target) {
                        x = event.clientX;
                        y = event.clientY;
                        vx = 0;
                        vy = 0;
                        lastFrame = time;
                        points = [
                            {
                                x,
                                y,
                                time
                            }
                        ];
                    }
                    target = {
                        x: event.clientX,
                        y: event.clientY,
                        time
                    };
                    if (!raf) raf = requestAnimationFrame(frame);
                }
            }["PointerTrail.useEffect.move"];
            resize();
            window.addEventListener('resize', resize);
            window.addEventListener('pointermove', move, {
                passive: true
            });
            window.addEventListener('blur', reset);
            motion.addEventListener('change', resize);
            return ({
                "PointerTrail.useEffect": ()=>{
                    reset();
                    window.removeEventListener('resize', resize);
                    window.removeEventListener('pointermove', move);
                    window.removeEventListener('blur', reset);
                    motion.removeEventListener('change', resize);
                }
            })["PointerTrail.useEffect"];
        }
    }["PointerTrail.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
        ref: canvas,
        className: "site-pointer-trail",
        "aria-hidden": "true"
    }, void 0, false, {
        fileName: "[project]/components/site/pointer-trail.tsx",
        lineNumber: 129,
        columnNumber: 10
    }, this);
}
_s(PointerTrail, "Iosu+jEjScFAX5hfSp9z4J61DK4=");
_c = PointerTrail;
var _c;
__turbopack_context__.k.register(_c, "PointerTrail");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/site/portrait.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Portrait",
    ()=>Portrait
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/content/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$profile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/profile.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$site$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/site.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
/**
 * The About portrait, and the secret behind it.
 *
 * Ten taps on the photo asks a question; one particular answer flips the card. The whole thing
 * is deliberately invisible until you go looking — no hint, no cursor change, nothing in the
 * markup that reads as a control until the question is actually on screen.
 *
 * The egg only arms itself when `profile.portraitHidden` exists, so the component degrades to a
 * plain framed photo (or the placeholder) rather than counting taps toward a reveal that has
 * nothing to reveal.
 *
 * Accessibility: the photo stays presentational and the tap count is a pointer-only affordance —
 * a decorative image should not be in the tab order. The moment the question appears it becomes
 * a real labelled form, and the flipped state is announced, so the *outcome* is reachable even
 * though the trigger is a game.
 */ /**
 * Lowercase, letters only, and runs of a repeated letter collapsed to one.
 *
 *   "  AaLoo! " → "alo"      "aalu" → "alu"      "ALLOO" → "alo"
 *
 * Transliterating आलू has no single right answer — aloo, aaloo, alu, aalu are all fair — and
 * someone typing a joke answer into a hidden prompt should not be graded on spelling. Applied
 * to both sides of the comparison, so the accepted list in content stays human-readable.
 */ const squash = (s)=>s.toLowerCase().replace(/[^a-z]/g, '').replace(/(.)\1+/g, '$1');
function Portrait() {
    _s();
    const [taps, setTaps] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [asking, setAsking] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [answer, setAnswer] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [wrong, setWrong] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [flipped, setFlipped] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const inputRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const inputId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"])();
    const egg = __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$site$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["site"].portraitEgg;
    const armed = Boolean(__TURBOPACK__imported__module__$5b$project$5d2f$content$2f$profile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profile"].portrait && __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$profile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profile"].portraitHidden);
    if (!__TURBOPACK__imported__module__$5b$project$5d2f$content$2f$profile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profile"].portrait) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "about__photo about__photo--empty reveal",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: [
                    __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$site$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["site"].about.portraitPending,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                        fileName: "[project]/components/site/portrait.tsx",
                        lineNumber: 55,
                        columnNumber: 11
                    }, this),
                    "4 : 5"
                ]
            }, void 0, true, {
                fileName: "[project]/components/site/portrait.tsx",
                lineNumber: 53,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/site/portrait.tsx",
            lineNumber: 52,
            columnNumber: 7
        }, this);
    }
    const onTap = ()=>{
        if (!armed || flipped || asking) return;
        const next = taps + 1;
        setTaps(next);
        if (next >= egg.taps) {
            setAsking(true);
            setTaps(0);
            /* focus lands on the input so a keyboard can finish what a pointer started */ requestAnimationFrame(()=>inputRef.current?.focus());
        }
    };
    const onSubmit = (e)=>{
        e.preventDefault();
        if (egg.answers.some((a)=>squash(a) === squash(answer))) {
            setFlipped(true);
            setAsking(false);
            setWrong(false);
            setAnswer('');
        } else {
            setWrong(true);
            setAnswer('');
            inputRef.current?.focus();
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "portrait reveal",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "portrait__card",
                "data-flipped": flipped ? '1' : '0',
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "portrait__face portrait__face--front",
                        onClick: onTap,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                            src: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$profile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profile"].portrait,
                            alt: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$site$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["site"].about.portraitAlt
                        }, void 0, false, {
                            fileName: "[project]/components/site/portrait.tsx",
                            lineNumber: 93,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/site/portrait.tsx",
                        lineNumber: 91,
                        columnNumber: 9
                    }, this),
                    __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$profile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profile"].portraitHidden ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "portrait__face portrait__face--back",
                        children: [
                            asking || flipped ? // eslint-disable-next-line @next/next/no-img-element -- static asset, fixed 4:5 frame
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                src: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$profile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profile"].portraitHidden,
                                alt: egg.hiddenAlt
                            }, void 0, false, {
                                fileName: "[project]/components/site/portrait.tsx",
                                lineNumber: 105,
                                columnNumber: 15
                            }, this) : null,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "portrait__caption",
                                children: egg.caption
                            }, void 0, false, {
                                fileName: "[project]/components/site/portrait.tsx",
                                lineNumber: 107,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/site/portrait.tsx",
                        lineNumber: 97,
                        columnNumber: 11
                    }, this) : null
                ]
            }, void 0, true, {
                fileName: "[project]/components/site/portrait.tsx",
                lineNumber: 89,
                columnNumber: 7
            }, this),
            asking ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                className: "portrait__ask",
                onSubmit: onSubmit,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        htmlFor: inputId,
                        children: egg.question
                    }, void 0, false, {
                        fileName: "[project]/components/site/portrait.tsx",
                        lineNumber: 114,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "portrait__row",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                id: inputId,
                                ref: inputRef,
                                value: answer,
                                onChange: (e)=>{
                                    setAnswer(e.target.value);
                                    setWrong(false);
                                },
                                autoComplete: "off",
                                "aria-describedby": wrong ? `${inputId}-err` : undefined
                            }, void 0, false, {
                                fileName: "[project]/components/site/portrait.tsx",
                                lineNumber: 116,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "submit",
                                children: egg.submit
                            }, void 0, false, {
                                fileName: "[project]/components/site/portrait.tsx",
                                lineNumber: 127,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/site/portrait.tsx",
                        lineNumber: 115,
                        columnNumber: 11
                    }, this),
                    wrong ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "portrait__wrong",
                        id: `${inputId}-err`,
                        role: "alert",
                        children: egg.wrong
                    }, void 0, false, {
                        fileName: "[project]/components/site/portrait.tsx",
                        lineNumber: 131,
                        columnNumber: 13
                    }, this) : null,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "portrait__dismiss",
                        onClick: ()=>setAsking(false),
                        children: egg.dismiss
                    }, void 0, false, {
                        fileName: "[project]/components/site/portrait.tsx",
                        lineNumber: 135,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/site/portrait.tsx",
                lineNumber: 113,
                columnNumber: 9
            }, this) : null,
            flipped ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                className: "portrait__dismiss",
                onClick: ()=>setFlipped(false),
                children: egg.flipBack
            }, void 0, false, {
                fileName: "[project]/components/site/portrait.tsx",
                lineNumber: 142,
                columnNumber: 9
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/components/site/portrait.tsx",
        lineNumber: 88,
        columnNumber: 5
    }, this);
}
_s(Portrait, "BbQ6xAcIvdnkOga3pjkWS+G7/Ss=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"]
    ];
});
_c = Portrait;
var _c;
__turbopack_context__.k.register(_c, "Portrait");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/site/theme-toggle.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ThemeToggle",
    ()=>ThemeToggle
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/content/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$site$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/site.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$themes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/themes.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/theme.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
/**
 * Light / dark, and nothing else.
 *
 * The full 18-theme palette belongs on the canvas, where picking a theme is part of the toy.
 * This page is the one a recruiter or a parent lands on, and a two-column menu of Catppuccin
 * variants is a decision nobody came here to make. One button, two states.
 *
 * It still writes through `lib/theme.ts` — the same external store the canvas uses — so the
 * choice carries across both surfaces, and a theme picked on the canvas is honoured here.
 *
 * `useSyncExternalStore`, not `useState` + an effect: the live value is the `data-theme`
 * attribute an inline script sets before first paint, and reading it during render on the server
 * is a hydration mismatch. The server snapshot is the default, so first paint matches the markup.
 */ const isDark = (id)=>__TURBOPACK__imported__module__$5b$project$5d2f$content$2f$themes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["themes"].find((t)=>t.id === id)?.dark ?? false;
/* Named rather than "first of each kind" — array order silently decided this once already. */ const LIGHT_ID = __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$themes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEFAULT_THEME"];
const DARK_ID = __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$themes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["themes"].find((t)=>t.id === 'tokyo-night')?.id ?? __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$themes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEFAULT_THEME"];
function ThemeToggle() {
    _s();
    const active = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["subscribeTheme"], __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getThemeSnapshot"], __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getThemeServerSnapshot"]);
    const dark = isDark(active);
    /*
   * Remembers the theme last seen on each side, so someone who chose Gruvbox Dark on the canvas
   * and toggles to light and back gets Gruvbox Dark again rather than this page's default. One
   * button either way — the memory only stops the toggle quietly discarding their choice.
   */ const [lastLight, setLastLight] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [lastDark, setLastDark] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const toggle = ()=>{
        if (dark) {
            setLastDark(active);
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setTheme"])(lastLight ?? LIGHT_ID);
        } else {
            setLastLight(active);
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setTheme"])(lastDark ?? DARK_ID);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        className: "themepick",
        onClick: toggle,
        /* the label names what pressing it does, not what is currently showing */ "aria-label": dark ? __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$site$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["site"].theme.toLight : __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$site$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["site"].theme.toDark,
        title: dark ? __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$site$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["site"].theme.toLight : __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$site$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["site"].theme.toDark,
        children: dark ? MOON : SUN
    }, void 0, false, {
        fileName: "[project]/components/site/theme-toggle.tsx",
        lineNumber: 58,
        columnNumber: 5
    }, this);
}
_s(ThemeToggle, "LJkP8S/2sotTc9G2Tw/QojDEgSw=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"]
    ];
});
_c = ThemeToggle;
const icon = {
    width: 17,
    height: 17,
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
            fileName: "[project]/components/site/theme-toggle.tsx",
            lineNumber: 83,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0)),
        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.2 5.2l1.4 1.4M17.4 17.4l1.4 1.4M18.8 5.2l-1.4 1.4M6.6 17.4l-1.4 1.4"
        }, void 0, false, {
            fileName: "[project]/components/site/theme-toggle.tsx",
            lineNumber: 84,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0))
    ]
}, void 0, true, {
    fileName: "[project]/components/site/theme-toggle.tsx",
    lineNumber: 82,
    columnNumber: 3
}, ("TURBOPACK compile-time value", void 0));
const MOON = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
    ...icon,
    strokeLinejoin: "round",
    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
        d: "M20 14.2A8.2 8.2 0 0 1 9.8 4a8.2 8.2 0 1 0 10.2 10.2Z"
    }, void 0, false, {
        fileName: "[project]/components/site/theme-toggle.tsx",
        lineNumber: 90,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0))
}, void 0, false, {
    fileName: "[project]/components/site/theme-toggle.tsx",
    lineNumber: 89,
    columnNumber: 3
}, ("TURBOPACK compile-time value", void 0));
var _c;
__turbopack_context__.k.register(_c, "ThemeToggle");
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
"[project]/lib/contrib-grid.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Where each square of the front page's contribution calendar sits, what it says, and what colour
 * it is.
 *
 * Pure geometry over the calendar `lib/github.ts` already builds for the canvas card (padded
 * weeks, ramp levels, month labels), so the two surfaces cannot disagree about the data. Kept out
 * of the component so a recorded GraphQL response can be checked by `node --test`.
 *
 * The look is GitHub's own profile calendar (design/DIRECTION.md, "The contributions calendar on
 * `/`"): 10px squares on a 13px step. Those are the SVG's units; CSS draws it 1:1 or larger.
 */ __turbopack_context__.s([
    "CELL",
    ()=>CELL,
    "GREENS",
    ()=>GREENS,
    "LABEL_WEEKS",
    ()=>LABEL_WEEKS,
    "LINE",
    ()=>LINE,
    "RADIUS",
    ()=>RADIUS,
    "ROWS",
    ()=>ROWS,
    "STEP",
    ()=>STEP,
    "TIP",
    ()=>TIP,
    "calendarLayout",
    ()=>calendarLayout,
    "cellAt",
    ()=>cellAt,
    "dayName",
    ()=>dayName,
    "daySentence",
    ()=>daySentence,
    "fill",
    ()=>fill,
    "ordinal",
    ()=>ordinal,
    "scaleCss",
    ()=>scaleCss
]);
const CELL = 10;
const STEP = 13;
const RADIUS = 2;
const ROWS = 7;
const LABEL_WEEKS = 2;
function calendarLayout(data) {
    const weeks = data.weeks.length;
    const cells = [];
    data.weeks.forEach((week, wi)=>week.forEach((day, di)=>{
            if (day) cells.push({
                x: wi * STEP,
                y: di * STEP,
                level: day.level,
                date: day.date,
                count: day.count
            });
        }));
    const months = data.months.filter((m, i)=>{
        const next = data.months[i + 1]?.week ?? weeks;
        return next - m.week >= LABEL_WEEKS;
    });
    return {
        weeks,
        width: Math.max(0, weeks * STEP - (STEP - CELL)),
        height: ROWS * STEP - (STEP - CELL),
        cells,
        months
    };
}
function cellAt(x, y, weeks) {
    if (x < 0 || y < 0) return null;
    const week = Math.floor(x / STEP);
    const day = Math.floor(y / STEP);
    if (week >= weeks || day >= ROWS) return null;
    if (x - week * STEP >= CELL || y - day * STEP >= CELL) return null;
    return {
        week,
        day
    };
}
const MONTH_NAMES = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December'
];
function ordinal(n) {
    const teen = n % 100 >= 11 && n % 100 <= 13;
    const suffix = teen ? 'th' : ({
        1: 'st',
        2: 'nd',
        3: 'rd'
    })[n % 10] ?? 'th';
    return `${n}${suffix}`;
}
function dayName(date) {
    const [, m, d] = date.split('-').map(Number);
    return `${MONTH_NAMES[m - 1]} ${ordinal(d)}`;
}
function daySentence(count, date, copy) {
    const template = count === 0 ? copy.none : count === 1 ? copy.one : copy.many;
    return fill(template, {
        count: count.toLocaleString('en-GB'),
        date: dayName(date)
    });
}
const GREENS = {
    light: [
        '#ebedf0',
        '#9be9a8',
        '#40c463',
        '#30a14e',
        '#216e39'
    ],
    dark: [
        '#161b22',
        '#0e4429',
        '#006d32',
        '#26a641',
        '#39d353'
    ]
};
const TIP = {
    light: '#24292f',
    dark: '#3d444d'
};
const LINE = {
    light: 6,
    dark: 10
};
function scale(mode) {
    return [
        ...GREENS[mode].map((c, i)=>`--c${i}:${c}`),
        `--c-line:color-mix(in srgb, var(--ink) ${LINE[mode]}%, transparent)`,
        `--c-tip:${TIP[mode]}`
    ].join(';');
}
function scaleCss(themes) {
    const dark = themes.filter((t)=>t.dark).map((t)=>`[data-theme="${t.id}"] .site .contrib`);
    return `.site .contrib{${scale('light')}}` + (dark.length ? `${dark.join(',')}{${scale('dark')}}` : '');
}
function fill(template, values) {
    return template.replace(/\{(\w+)\}/g, (all, key)=>key in values ? String(values[key]) : all);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/motion/reduced.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MOTION_QUERY",
    ()=>MOTION_QUERY,
    "REDUCED_QUERY",
    ()=>REDUCED_QUERY,
    "prefersReducedMotion",
    ()=>prefersReducedMotion,
    "subscribeReducedMotion",
    ()=>subscribeReducedMotion,
    "useReducedMotion",
    ()=>useReducedMotion
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
const REDUCED_QUERY = '(prefers-reduced-motion: reduce)';
const MOTION_QUERY = '(prefers-reduced-motion: no-preference)';
/**
 * What the server assumes. "Reduced" is the honest answer when the question cannot be asked: a
 * server-rendered page that moves less than it might for one frame is harmless, and one that
 * starts an animation a reader asked not to see is not.
 */ const SERVER_SNAPSHOT = true;
function query() {
    if (("TURBOPACK compile-time value", "object") === 'undefined' || typeof window.matchMedia !== 'function') return null;
    return window.matchMedia(REDUCED_QUERY);
}
function prefersReducedMotion() {
    return query()?.matches ?? SERVER_SNAPSHOT;
}
function subscribeReducedMotion(listener) {
    const q = query();
    if (!q) return ()=>{};
    q.addEventListener('change', listener);
    return ()=>q.removeEventListener('change', listener);
}
const getServerSnapshot = ()=>SERVER_SNAPSHOT;
function useReducedMotion() {
    _s();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(subscribeReducedMotion, prefersReducedMotion, getServerSnapshot);
}
_s(useReducedMotion, "FpwL93IKMLJZuQQXefVtWynbBPQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"]
    ];
});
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
"[project]/lib/rich.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "rich",
    ()=>rich
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
function rich(text) {
    return text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((part, i)=>{
        if (part.startsWith('**') && part.endsWith('**')) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
            children: part.slice(2, -2)
        }, i, false, {
            fileName: "[project]/lib/rich.tsx",
            lineNumber: 15,
            columnNumber: 62
        }, this);
        if (part.startsWith('*') && part.endsWith('*')) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
            children: part.slice(1, -1)
        }, i, false, {
            fileName: "[project]/lib/rich.tsx",
            lineNumber: 16,
            columnNumber: 60
        }, this);
        return part;
    });
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/site-motion.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SITE_MEDIA",
    ()=>SITE_MEDIA,
    "SITE_NARROW",
    ()=>SITE_NARROW,
    "hasFinePointer",
    ()=>hasFinePointer,
    "prefersReducedMotion",
    ()=>prefersReducedMotion
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$motion$2f$reduced$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/motion/reduced.ts [app-client] (ecmascript)");
'use client';
;
const SITE_NARROW = 900;
const SITE_MEDIA = {
    motion: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$motion$2f$reduced$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOTION_QUERY"],
    reduce: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$motion$2f$reduced$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["REDUCED_QUERY"]
};
function prefersReducedMotion() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$motion$2f$reduced$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["prefersReducedMotion"])();
}
function hasFinePointer() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
}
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

//# sourceMappingURL=_1dhx0gf9axci_._.js.map