(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/app/error.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ErrorPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$site$2f$doc$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/site/doc.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$errors$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/errors.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
function ErrorPage({ error, retry }) {
    _s();
    const c = __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$errors$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["errors"].error;
    const home = {
        href: '/',
        label: c.home
    };
    const digest = error instanceof Error && 'digest' in error ? String(error.digest ?? '') : '';
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ErrorPage.useEffect": ()=>{
            console.error(error);
        }
    }["ErrorPage.useEffect"], [
        error
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        "data-scroll-page": true,
        className: "site",
        "data-error-page": "500",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$site$2f$doc$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DocBar"], {
                back: home
            }, void 0, false, {
                fileName: "[project]/app/error.tsx",
                lineNumber: 32,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "doc errpage",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "doc__meta",
                        children: c.meta
                    }, void 0, false, {
                        fileName: "[project]/app/error.tsx",
                        lineNumber: 35,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        children: c.title
                    }, void 0, false, {
                        fileName: "[project]/app/error.tsx",
                        lineNumber: 36,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "doc__lede",
                        children: c.lede
                    }, void 0, false, {
                        fileName: "[project]/app/error.tsx",
                        lineNumber: 37,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "doc__links errpage__links",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>retry(),
                                children: [
                                    c.retry,
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        "aria-hidden": true,
                                        children: "↻"
                                    }, void 0, false, {
                                        fileName: "[project]/app/error.tsx",
                                        lineNumber: 41,
                                        columnNumber: 23
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/error.tsx",
                                lineNumber: 40,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: home.href,
                                children: [
                                    home.label,
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        "aria-hidden": true,
                                        children: "→"
                                    }, void 0, false, {
                                        fileName: "[project]/app/error.tsx",
                                        lineNumber: 44,
                                        columnNumber: 26
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/error.tsx",
                                lineNumber: 43,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/error.tsx",
                        lineNumber: 39,
                        columnNumber: 9
                    }, this),
                    digest ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "errpage__ref",
                        children: [
                            c.ref,
                            " ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                children: digest
                            }, void 0, false, {
                                fileName: "[project]/app/error.tsx",
                                lineNumber: 50,
                                columnNumber: 21
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/error.tsx",
                        lineNumber: 49,
                        columnNumber: 11
                    }, this) : null,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$site$2f$doc$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DocFoot"], {
                        back: home
                    }, void 0, false, {
                        fileName: "[project]/app/error.tsx",
                        lineNumber: 54,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/error.tsx",
                lineNumber: 34,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/error.tsx",
        lineNumber: 31,
        columnNumber: 5
    }, this);
}
_s(ErrorPage, "OD7bBpZva5O2jO+Puf00hKivP7c=");
_c = ErrorPage;
var _c;
__turbopack_context__.k.register(_c, "ErrorPage");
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
"[project]/components/site/doc.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DocBar",
    ()=>DocBar,
    "DocFoot",
    ()=>DocFoot
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$cursor$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/desktop/cursor.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/content/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$profile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/profile.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$site$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/site.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$site$2f$theme$2d$toggle$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/site/theme-toggle.tsx [app-client] (ecmascript)");
;
;
;
;
;
function DocBar({ back }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$cursor$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Cursor"], {}, void 0, false, {
                fileName: "[project]/components/site/doc.tsx",
                lineNumber: 28,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "bar",
                "data-site-bar": true,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        className: "mark",
                        href: "/",
                        "aria-label": __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$site$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["site"].workPage.home,
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$profile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profile"].initials
                    }, void 0, false, {
                        fileName: "[project]/components/site/doc.tsx",
                        lineNumber: 31,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        className: "bar__back",
                        href: back.href,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                "aria-hidden": true,
                                children: "←"
                            }, void 0, false, {
                                fileName: "[project]/components/site/doc.tsx",
                                lineNumber: 36,
                                columnNumber: 9
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "bar__backlabel",
                                children: back.label
                            }, void 0, false, {
                                fileName: "[project]/components/site/doc.tsx",
                                lineNumber: 38,
                                columnNumber: 9
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/site/doc.tsx",
                        lineNumber: 35,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$site$2f$theme$2d$toggle$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ThemeToggle"], {}, void 0, false, {
                        fileName: "[project]/components/site/doc.tsx",
                        lineNumber: 41,
                        columnNumber: 7
                    }, this),
                    __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$profile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profile"].resumePdf ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        className: "bar__cta",
                        href: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$profile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profile"].resumePdf,
                        download: true,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$site$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["site"].resume.short
                            }, void 0, false, {
                                fileName: "[project]/components/site/doc.tsx",
                                lineNumber: 45,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "long",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$site$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["site"].resume.long
                            }, void 0, false, {
                                fileName: "[project]/components/site/doc.tsx",
                                lineNumber: 46,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/site/doc.tsx",
                        lineNumber: 44,
                        columnNumber: 9
                    }, this) : null
                ]
            }, void 0, true, {
                fileName: "[project]/components/site/doc.tsx",
                lineNumber: 30,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/site/doc.tsx",
        lineNumber: 22,
        columnNumber: 5
    }, this);
}
_c = DocBar;
function DocFoot({ back }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
        className: "doc__foot",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                className: "doc__footlink",
                href: back.href,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        "aria-hidden": true,
                        children: "←"
                    }, void 0, false, {
                        fileName: "[project]/components/site/doc.tsx",
                        lineNumber: 59,
                        columnNumber: 9
                    }, this),
                    " ",
                    back.label
                ]
            }, void 0, true, {
                fileName: "[project]/components/site/doc.tsx",
                lineNumber: 58,
                columnNumber: 7
            }, this),
            __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$profile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profile"].email ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                href: `mailto:${__TURBOPACK__imported__module__$5b$project$5d2f$content$2f$profile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profile"].email}`,
                children: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$profile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profile"].email
            }, void 0, false, {
                fileName: "[project]/components/site/doc.tsx",
                lineNumber: 61,
                columnNumber: 24
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/components/site/doc.tsx",
        lineNumber: 57,
        columnNumber: 5
    }, this);
}
_c1 = DocFoot;
var _c, _c1;
__turbopack_context__.k.register(_c, "DocBar");
__turbopack_context__.k.register(_c1, "DocFoot");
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
"[project]/content/errors.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * The words on the error pages: `app/not-found.tsx`, `app/error.tsx` and `app/global-error.tsx`.
 *
 * Code rather than `content/data/` because these pages are not the facts of a life: they change
 * when the site does, not when its owner's news does, as with `edit.ts`. Node-importable (no
 * imports), so rule SB reads the 404's heading from here.
 */ __turbopack_context__.s([
    "errors",
    ()=>errors
]);
const errors = {
    notFound: {
        /** The browser tab, before " — <name>". */ tabTitle: 'Not found',
        meta: '404',
        title: 'Nothing lives here.',
        lede: 'The link may be old, or the page may have moved. These are the places that do exist.',
        /** Where the page offers to go instead, in order. */ links: [
            {
                href: '/',
                label: 'The front page'
            },
            {
                href: '/work',
                label: 'All the work'
            },
            {
                href: '/canvas',
                label: 'The canvas'
            }
        ]
    },
    error: {
        meta: 'Error',
        title: 'Something broke on this page.',
        lede: 'It wasn’t you. Trying again usually works; if it doesn’t, the front page will.',
        retry: 'Try again',
        home: 'The front page',
        /** Shown with the error's digest, so a report can be matched to the server's log. */ ref: 'Reference'
    },
    /** When even the root layout failed: no theme, no fonts, no bar. */ global: {
        tabTitle: 'Something broke',
        title: 'Something broke.',
        lede: 'The site couldn’t load this page. Trying again usually works.',
        retry: 'Try again',
        home: 'The front page'
    }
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
"[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
'use client';
"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    default: null,
    useLinkStatus: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    /**
 * A React component that extends the HTML `<a>` element to provide
 * [prefetching](https://nextjs.org/docs/app/building-your-application/routing/linking-and-navigating#2-prefetching)
 * and client-side navigation. This is the primary way to navigate between routes in Next.js.
 *
 * @remarks
 * - Prefetching is only enabled in production.
 *
 * @see https://nextjs.org/docs/app/api-reference/components/link
 */ default: function() {
        return LinkComponent;
    },
    useLinkStatus: function() {
        return useLinkStatus;
    }
});
const _interop_require_wildcard = __turbopack_context__.r("[project]/node_modules/@swc/helpers/cjs/_interop_require_wildcard.cjs [app-client] (ecmascript)");
const _jsxruntime = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/jsx-runtime.js [app-client] (ecmascript)");
const _react = /*#__PURE__*/ _interop_require_wildcard._(__turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)"));
const _formaturl = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/router/utils/format-url.js [app-client] (ecmascript)");
const _approutercontextsharedruntime = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/app-router-context.shared-runtime.js [app-client] (ecmascript)");
const _usemergedref = __turbopack_context__.r("[project]/node_modules/next/dist/client/use-merged-ref.js [app-client] (ecmascript)");
const _utils = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/utils.js [app-client] (ecmascript)");
const _addbasepath = __turbopack_context__.r("[project]/node_modules/next/dist/client/add-base-path.js [app-client] (ecmascript)");
const _routerreducertypes = __turbopack_context__.r("[project]/node_modules/next/dist/client/components/router-reducer/router-reducer-types.js [app-client] (ecmascript)");
const _links = __turbopack_context__.r("[project]/node_modules/next/dist/client/components/links.js [app-client] (ecmascript)");
const _islocalurl = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/router/utils/is-local-url.js [app-client] (ecmascript)");
const _types = __turbopack_context__.r("[project]/node_modules/next/dist/client/components/segment-cache/types.js [app-client] (ecmascript)");
function isModifiedEvent(event) {
    const eventTarget = event.currentTarget;
    const target = eventTarget.getAttribute('target');
    return target && target !== '_self' || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || // triggers resource download
    event.nativeEvent && event.nativeEvent.which === 2;
}
function linkClicked(e, href, linkInstanceRef, replace, scroll, onNavigate, transitionTypes, prefetchIntent = 'none') {
    if (typeof window !== 'undefined') {
        const { nodeName } = e.currentTarget;
        // anchors inside an svg have a lowercase nodeName
        const isAnchorNodeName = nodeName.toUpperCase() === 'A';
        if (isAnchorNodeName && isModifiedEvent(e) || e.currentTarget.hasAttribute('download')) {
            // ignore click for browser’s default behavior
            return;
        }
        if (!(0, _islocalurl.isLocalURL)(href)) {
            if (replace) {
                // browser default behavior does not replace the history state
                // so we need to do it manually
                e.preventDefault();
                location.replace(href);
            }
            // ignore click for browser’s default behavior
            return;
        }
        e.preventDefault();
        if (onNavigate) {
            let isDefaultPrevented = false;
            onNavigate({
                preventDefault: ()=>{
                    isDefaultPrevented = true;
                }
            });
            if (isDefaultPrevented) {
                return;
            }
        }
        const { navigate } = __turbopack_context__.r("[project]/node_modules/next/dist/client/components/navigator.js [app-client] (ecmascript)");
        navigate(href, replace ? 'replace' : 'push', scroll === false ? _routerreducertypes.ScrollBehavior.NoScroll : _routerreducertypes.ScrollBehavior.Default, linkInstanceRef.current, transitionTypes, prefetchIntent);
    }
}
function formatStringOrUrl(urlObjOrString) {
    if (typeof urlObjOrString === 'string') {
        return urlObjOrString;
    }
    return (0, _formaturl.formatUrl)(urlObjOrString);
}
function LinkComponent(props) {
    const [linkStatus, setOptimisticLinkStatus] = (0, _react.useOptimistic)(_links.IDLE_LINK_STATUS);
    let children;
    const linkInstanceRef = (0, _react.useRef)(null);
    const { href: hrefProp, as: asProp, children: childrenProp, prefetch: prefetchProp = null, passHref, replace, shallow, scroll, onClick, onMouseEnter: onMouseEnterProp, onTouchStart: onTouchStartProp, legacyBehavior = false, onNavigate, transitionTypes, ref: forwardedRef, unstable_dynamicOnHover, ...restProps } = props;
    children = childrenProp;
    if (legacyBehavior && (typeof children === 'string' || typeof children === 'number')) {
        children = /*#__PURE__*/ (0, _jsxruntime.jsx)("a", {
            children: children
        });
    }
    const router = _react.default.useContext(_approutercontextsharedruntime.AppRouterContext);
    const prefetchEnabled = prefetchProp !== false;
    const prefetchIntent = prefetchProp === false ? 'none' : prefetchProp === true ? 'full' : 'auto';
    const fetchStrategy = prefetchIntent !== 'none' ? getFetchStrategyFromPrefetchIntent(prefetchIntent) : _types.FetchStrategy.PPR;
    if ("TURBOPACK compile-time truthy", 1) {
        function createPropError(args) {
            return new Error(`Failed prop type: The prop \`${args.key}\` expects a ${args.expected} in \`<Link>\`, but got \`${args.actual}\` instead.` + (typeof window !== 'undefined' ? "\nOpen your browser's console to view the Component stack trace." : ''));
        }
        // TypeScript trick for type-guarding:
        const requiredPropsGuard = {
            href: true
        };
        const requiredProps = Object.keys(requiredPropsGuard);
        requiredProps.forEach((key)=>{
            if (key === 'href') {
                if (props[key] == null || typeof props[key] !== 'string' && typeof props[key] !== 'object') {
                    throw createPropError({
                        key,
                        expected: '`string` or `object`',
                        actual: props[key] === null ? 'null' : typeof props[key]
                    });
                }
            } else {
                // TypeScript trick for type-guarding:
                const _ = key;
            }
        });
        // TypeScript trick for type-guarding:
        const optionalPropsGuard = {
            as: true,
            replace: true,
            scroll: true,
            shallow: true,
            passHref: true,
            prefetch: true,
            unstable_dynamicOnHover: true,
            onClick: true,
            onMouseEnter: true,
            onTouchStart: true,
            legacyBehavior: true,
            onNavigate: true,
            transitionTypes: true
        };
        const optionalProps = Object.keys(optionalPropsGuard);
        optionalProps.forEach((key)=>{
            const valType = typeof props[key];
            if (key === 'as') {
                if (props[key] && valType !== 'string' && valType !== 'object') {
                    throw createPropError({
                        key,
                        expected: '`string` or `object`',
                        actual: valType
                    });
                }
            } else if (key === 'onClick' || key === 'onMouseEnter' || key === 'onTouchStart' || key === 'onNavigate') {
                if (props[key] && valType !== 'function') {
                    throw createPropError({
                        key,
                        expected: '`function`',
                        actual: valType
                    });
                }
            } else if (key === 'replace' || key === 'scroll' || key === 'shallow' || key === 'passHref' || key === 'legacyBehavior' || key === 'unstable_dynamicOnHover') {
                if (props[key] != null && valType !== 'boolean') {
                    throw createPropError({
                        key,
                        expected: '`boolean`',
                        actual: valType
                    });
                }
            } else if (key === 'prefetch') {
                if (props[key] != null && valType !== 'boolean' && props[key] !== 'auto') {
                    throw createPropError({
                        key,
                        expected: '`boolean | "auto"`',
                        actual: valType
                    });
                }
            } else if (key === 'transitionTypes') {
                if (props[key] != null && !Array.isArray(props[key])) {
                    throw createPropError({
                        key,
                        expected: '`string[]`',
                        actual: valType
                    });
                }
            } else {
                // TypeScript trick for type-guarding:
                const _ = key;
            }
        });
    }
    const resolvedHref = asProp || hrefProp;
    const formattedHref = formatStringOrUrl(resolvedHref);
    if ("TURBOPACK compile-time truthy", 1) {
        const { warnOnce } = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/utils/warn-once.js [app-client] (ecmascript)");
        if (props.locale) {
            warnOnce('The `locale` prop is not supported in `next/link` while using the `app` router. Read more about app router internalization: https://nextjs.org/docs/app/building-your-application/routing/internationalization');
        }
        if (!asProp) {
            let href;
            if (typeof resolvedHref === 'string') {
                href = resolvedHref;
            } else if (typeof resolvedHref === 'object' && typeof resolvedHref.pathname === 'string') {
                href = resolvedHref.pathname;
            }
            if (href) {
                const hasDynamicSegment = href.split('/').some((segment)=>segment.startsWith('[') && segment.endsWith(']'));
                if (hasDynamicSegment) {
                    throw new Error(`Dynamic href \`${href}\` found in <Link> while using the \`/app\` router, this is not supported. Read more: https://nextjs.org/docs/messages/app-dir-dynamic-href`);
                }
            }
        }
    }
    // This will return the first child, if multiple are provided it will throw an error
    let child;
    if (legacyBehavior) {
        if (children?.$$typeof === Symbol.for('react.lazy')) {
            throw new Error(`\`<Link legacyBehavior>\` received a direct child that is either a Server Component, or JSX that was loaded with React.lazy(). This is not supported. Either remove legacyBehavior, or make the direct child a Client Component that renders the Link's \`<a>\` tag.`);
        }
        if ("TURBOPACK compile-time truthy", 1) {
            if (onClick) {
                console.warn(`"onClick" was passed to <Link> with \`href\` of \`${formattedHref}\` but "legacyBehavior" was set. The legacy behavior requires onClick be set on the child of next/link`);
            }
            if (onMouseEnterProp) {
                console.warn(`"onMouseEnter" was passed to <Link> with \`href\` of \`${formattedHref}\` but "legacyBehavior" was set. The legacy behavior requires onMouseEnter be set on the child of next/link`);
            }
            try {
                child = _react.default.Children.only(children);
            } catch (err) {
                if (!children) {
                    throw new Error(`No children were passed to <Link> with \`href\` of \`${formattedHref}\` but one child is required https://nextjs.org/docs/messages/link-no-children`);
                }
                throw new Error(`Multiple children were passed to <Link> with \`href\` of \`${formattedHref}\` but only one child is supported https://nextjs.org/docs/messages/link-multiple-children` + (typeof window !== 'undefined' ? " \nOpen your browser's console to view the Component stack trace." : ''));
            }
        } else //TURBOPACK unreachable
        ;
    } else {
        if ("TURBOPACK compile-time truthy", 1) {
            if (children?.type === 'a') {
                throw new Error('Invalid <Link> with <a> child. Please remove <a> or use <Link legacyBehavior>.\nLearn more: https://nextjs.org/docs/messages/invalid-new-link-with-extra-anchor');
            }
        }
    }
    const childRef = legacyBehavior ? child && typeof child === 'object' && child.ref : forwardedRef;
    // Capture the Owner Stack during render so dev-only warnings emitted later
    // at navigation time can be associated with the JSX that created
    // this <Link>.
    const ownerStack = ("TURBOPACK compile-time falsy", 0) ? "TURBOPACK unreachable" : undefined;
    // Use a callback ref to attach an IntersectionObserver to the anchor tag on
    // mount. In the future we will also use this to keep track of all the
    // currently mounted <Link> instances, e.g. so we can re-prefetch them after
    // a revalidation or refresh.
    const observeLinkVisibilityOnMount = _react.default.useCallback({
        "LinkComponent.useCallback[observeLinkVisibilityOnMount]": (element)=>{
            if (router !== null) {
                linkInstanceRef.current = (0, _links.mountLinkInstance)(element, formattedHref, router, fetchStrategy, prefetchEnabled, setOptimisticLinkStatus, ownerStack);
            }
            return ({
                "LinkComponent.useCallback[observeLinkVisibilityOnMount]": ()=>{
                    if (linkInstanceRef.current) {
                        (0, _links.unmountLinkForCurrentNavigation)(linkInstanceRef.current);
                        linkInstanceRef.current = null;
                    }
                    (0, _links.unmountPrefetchableInstance)(element);
                }
            })["LinkComponent.useCallback[observeLinkVisibilityOnMount]"];
        }
    }["LinkComponent.useCallback[observeLinkVisibilityOnMount]"], [
        prefetchEnabled,
        formattedHref,
        router,
        fetchStrategy,
        setOptimisticLinkStatus,
        ownerStack
    ]);
    const mergedRef = (0, _usemergedref.useMergedRef)(observeLinkVisibilityOnMount, childRef);
    const childProps = {
        ref: mergedRef,
        onClick (e) {
            if ("TURBOPACK compile-time truthy", 1) {
                if (!e) {
                    throw new Error(`Component rendered inside next/link has to pass click event to "onClick" prop.`);
                }
            }
            if (!legacyBehavior && typeof onClick === 'function') {
                onClick(e);
            }
            if (legacyBehavior && child.props && typeof child.props.onClick === 'function') {
                child.props.onClick(e);
            }
            if (!router) {
                return;
            }
            if (e.defaultPrevented) {
                return;
            }
            linkClicked(e, formattedHref, linkInstanceRef, replace, scroll, onNavigate, transitionTypes, prefetchIntent);
        },
        onMouseEnter (e) {
            if (!legacyBehavior && typeof onMouseEnterProp === 'function') {
                onMouseEnterProp(e);
            }
            if (legacyBehavior && child.props && typeof child.props.onMouseEnter === 'function') {
                child.props.onMouseEnter(e);
            }
            if (!router) {
                return;
            }
            if ("TURBOPACK compile-time truthy", 1) {
                return;
            }
            //TURBOPACK unreachable
            ;
            const upgradeToDynamicPrefetch = undefined;
        },
        onTouchStart: ("TURBOPACK compile-time falsy", 0) ? "TURBOPACK unreachable" : function onTouchStart(e) {
            if (!legacyBehavior && typeof onTouchStartProp === 'function') {
                onTouchStartProp(e);
            }
            if (legacyBehavior && child.props && typeof child.props.onTouchStart === 'function') {
                child.props.onTouchStart(e);
            }
            if (!router) {
                return;
            }
            if (!prefetchEnabled) {
                return;
            }
            const upgradeToDynamicPrefetch = unstable_dynamicOnHover === true;
            (0, _links.onNavigationIntent)(e.currentTarget, upgradeToDynamicPrefetch);
        }
    };
    // If the url is absolute, we can bypass the logic to prepend the basePath.
    if ((0, _utils.isAbsoluteUrl)(formattedHref)) {
        childProps.href = formattedHref;
    } else if (!legacyBehavior || passHref || child.type === 'a' && !('href' in child.props)) {
        childProps.href = (0, _addbasepath.addBasePath)(formattedHref);
    }
    let link;
    if (legacyBehavior) {
        if ("TURBOPACK compile-time truthy", 1) {
            const { errorOnce } = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/utils/error-once.js [app-client] (ecmascript)");
            errorOnce('`legacyBehavior` is deprecated and will be removed in a future ' + 'release. A codemod is available to upgrade your components:\n\n' + 'npx @next/codemod@latest new-link .\n\n' + 'Learn more: https://nextjs.org/docs/app/building-your-application/upgrading/codemods#remove-a-tags-from-link-components');
        }
        link = /*#__PURE__*/ _react.default.cloneElement(child, childProps);
    } else {
        link = /*#__PURE__*/ (0, _jsxruntime.jsx)("a", {
            ...restProps,
            ...childProps,
            children: children
        });
    }
    return /*#__PURE__*/ (0, _jsxruntime.jsx)(LinkStatusContext.Provider, {
        value: linkStatus,
        children: link
    });
}
const LinkStatusContext = /*#__PURE__*/ (0, _react.createContext)(_links.IDLE_LINK_STATUS);
const useLinkStatus = ()=>{
    return (0, _react.useContext)(LinkStatusContext);
};
function getFetchStrategyFromPrefetchIntent(prefetchIntent) {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    else {
        return prefetchIntent === 'auto' ? _types.FetchStrategy.PPR : _types.FetchStrategy.Full;
    }
}
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),
"[project]/node_modules/next/dist/client/use-merged-ref.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "useMergedRef", {
    enumerable: true,
    get: function() {
        return useMergedRef;
    }
});
const _react = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
function useMergedRef(refA, refB) {
    const cleanupA = (0, _react.useRef)(null);
    const cleanupB = (0, _react.useRef)(null);
    // NOTE: In theory, we could skip the wrapping if only one of the refs is non-null.
    // (this happens often if the user doesn't pass a ref to Link/Form/Image)
    // But this can cause us to leak a cleanup-ref into user code (previously via `<Link legacyBehavior>`),
    // and the user might pass that ref into ref-merging library that doesn't support cleanup refs
    // (because it hasn't been updated for React 19)
    // which can then cause things to blow up, because a cleanup-returning ref gets called with `null`.
    // So in practice, it's safer to be defensive and always wrap the ref, even on React 19.
    return (0, _react.useCallback)((current)=>{
        if (current === null) {
            const cleanupFnA = cleanupA.current;
            if (cleanupFnA) {
                cleanupA.current = null;
                cleanupFnA();
            }
            const cleanupFnB = cleanupB.current;
            if (cleanupFnB) {
                cleanupB.current = null;
                cleanupFnB();
            }
        } else {
            if (refA) {
                cleanupA.current = applyRef(refA, current);
            }
            if (refB) {
                cleanupB.current = applyRef(refB, current);
            }
        }
    }, [
        refA,
        refB
    ]);
}
function applyRef(refA, current) {
    if (typeof refA === 'function') {
        const cleanup = refA(current);
        if (typeof cleanup === 'function') {
            return cleanup;
        } else {
            return ()=>refA(null);
        }
    } else {
        refA.current = current;
        return ()=>{
            refA.current = null;
        };
    }
}
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),
"[project]/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
/**
 * @license React
 * react-jsx-dev-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ "use strict";
"production" !== ("TURBOPACK compile-time value", "development") && function() {
    function getComponentNameFromType(type) {
        if (null == type) return null;
        if ("function" === typeof type) return type.$$typeof === REACT_CLIENT_REFERENCE ? null : type.displayName || type.name || null;
        if ("string" === typeof type) return type;
        switch(type){
            case REACT_FRAGMENT_TYPE:
                return "Fragment";
            case REACT_PROFILER_TYPE:
                return "Profiler";
            case REACT_STRICT_MODE_TYPE:
                return "StrictMode";
            case REACT_SUSPENSE_TYPE:
                return "Suspense";
            case REACT_SUSPENSE_LIST_TYPE:
                return "SuspenseList";
            case REACT_ACTIVITY_TYPE:
                return "Activity";
            case REACT_VIEW_TRANSITION_TYPE:
                return "ViewTransition";
        }
        if ("object" === typeof type) switch("number" === typeof type.tag && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), type.$$typeof){
            case REACT_PORTAL_TYPE:
                return "Portal";
            case REACT_CONTEXT_TYPE:
                return type.displayName || "Context";
            case REACT_CONSUMER_TYPE:
                return (type._context.displayName || "Context") + ".Consumer";
            case REACT_FORWARD_REF_TYPE:
                var innerType = type.render;
                type = type.displayName;
                type || (type = innerType.displayName || innerType.name || "", type = "" !== type ? "ForwardRef(" + type + ")" : "ForwardRef");
                return type;
            case REACT_MEMO_TYPE:
                return innerType = type.displayName || null, null !== innerType ? innerType : getComponentNameFromType(type.type) || "Memo";
            case REACT_LAZY_TYPE:
                innerType = type._payload;
                type = type._init;
                try {
                    return getComponentNameFromType(type(innerType));
                } catch (x) {}
        }
        return null;
    }
    function testStringCoercion(value) {
        return "" + value;
    }
    function checkKeyStringCoercion(value) {
        try {
            testStringCoercion(value);
            var JSCompiler_inline_result = !1;
        } catch (e) {
            JSCompiler_inline_result = !0;
        }
        if (JSCompiler_inline_result) {
            JSCompiler_inline_result = console;
            var JSCompiler_temp_const = JSCompiler_inline_result.error;
            var JSCompiler_inline_result$jscomp$0 = "function" === typeof Symbol && Symbol.toStringTag && value[Symbol.toStringTag] || value.constructor.name || "Object";
            JSCompiler_temp_const.call(JSCompiler_inline_result, "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", JSCompiler_inline_result$jscomp$0);
            return testStringCoercion(value);
        }
    }
    function getTaskName(type) {
        if (type === REACT_FRAGMENT_TYPE) return "<>";
        if ("object" === typeof type && null !== type && type.$$typeof === REACT_LAZY_TYPE) return "<...>";
        try {
            var name = getComponentNameFromType(type);
            return name ? "<" + name + ">" : "<...>";
        } catch (x) {
            return "<...>";
        }
    }
    function getOwner() {
        var dispatcher = ReactSharedInternals.A;
        return null === dispatcher ? null : dispatcher.getOwner();
    }
    function UnknownOwner() {
        return Error("react-stack-top-frame");
    }
    function hasValidKey(config) {
        if (hasOwnProperty.call(config, "key")) {
            var getter = Object.getOwnPropertyDescriptor(config, "key").get;
            if (getter && getter.isReactWarning) return !1;
        }
        return void 0 !== config.key;
    }
    function defineKeyPropWarningGetter(props, displayName) {
        function warnAboutAccessingKey() {
            specialPropKeyWarningShown || (specialPropKeyWarningShown = !0, console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", displayName));
        }
        warnAboutAccessingKey.isReactWarning = !0;
        Object.defineProperty(props, "key", {
            get: warnAboutAccessingKey,
            configurable: !0
        });
    }
    function elementRefGetterWithDeprecationWarning() {
        var componentName = getComponentNameFromType(this.type);
        didWarnAboutElementRef[componentName] || (didWarnAboutElementRef[componentName] = !0, console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."));
        componentName = this.props.ref;
        return void 0 !== componentName ? componentName : null;
    }
    function ReactElement(type, key, props, owner, debugStack, debugTask) {
        var refProp = props.ref;
        type = {
            $$typeof: REACT_ELEMENT_TYPE,
            type: type,
            key: key,
            props: props,
            _owner: owner
        };
        null !== (void 0 !== refProp ? refProp : null) ? Object.defineProperty(type, "ref", {
            enumerable: !1,
            get: elementRefGetterWithDeprecationWarning
        }) : Object.defineProperty(type, "ref", {
            enumerable: !1,
            value: null
        });
        type._store = {};
        Object.defineProperty(type._store, "validated", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: 0
        });
        Object.defineProperty(type, "_debugInfo", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: null
        });
        Object.defineProperty(type, "_debugStack", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugStack
        });
        Object.defineProperty(type, "_debugTask", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugTask
        });
        Object.freeze && (Object.freeze(type.props), Object.freeze(type));
        return type;
    }
    function jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStack, debugTask) {
        var children = config.children;
        if (void 0 !== children) if (isStaticChildren) if (isArrayImpl(children)) {
            for(isStaticChildren = 0; isStaticChildren < children.length; isStaticChildren++)validateChildKeys(children[isStaticChildren]);
            Object.freeze && Object.freeze(children);
        } else console.error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
        else validateChildKeys(children);
        if (hasOwnProperty.call(config, "key")) {
            children = getComponentNameFromType(type);
            var keys = Object.keys(config).filter(function(k) {
                return "key" !== k;
            });
            isStaticChildren = 0 < keys.length ? "{key: someKey, " + keys.join(": ..., ") + ": ...}" : "{key: someKey}";
            didWarnAboutKeySpread[children + isStaticChildren] || (keys = 0 < keys.length ? "{" + keys.join(": ..., ") + ": ...}" : "{}", console.error('A props object containing a "key" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />', isStaticChildren, children, keys, children), didWarnAboutKeySpread[children + isStaticChildren] = !0);
        }
        children = null;
        void 0 !== maybeKey && (checkKeyStringCoercion(maybeKey), children = "" + maybeKey);
        hasValidKey(config) && (checkKeyStringCoercion(config.key), children = "" + config.key);
        if ("key" in config) {
            maybeKey = {};
            for(var propName in config)"key" !== propName && (maybeKey[propName] = config[propName]);
        } else maybeKey = config;
        children && defineKeyPropWarningGetter(maybeKey, "function" === typeof type ? type.displayName || type.name || "Unknown" : type);
        return ReactElement(type, children, maybeKey, getOwner(), debugStack, debugTask);
    }
    function validateChildKeys(node) {
        isValidElement(node) ? node._store && (node._store.validated = 1) : "object" === typeof node && null !== node && node.$$typeof === REACT_LAZY_TYPE && ("fulfilled" === node._payload.status ? isValidElement(node._payload.value) && node._payload.value._store && (node._payload.value._store.validated = 1) : node._store && (node._store.validated = 1));
    }
    function isValidElement(object) {
        return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
    }
    var React = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)"), REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = Symbol.for("react.suspense"), REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list"), REACT_MEMO_TYPE = Symbol.for("react.memo"), REACT_LAZY_TYPE = Symbol.for("react.lazy"), REACT_ACTIVITY_TYPE = Symbol.for("react.activity"), REACT_VIEW_TRANSITION_TYPE = Symbol.for("react.view_transition"), REACT_CLIENT_REFERENCE = Symbol.for("react.client.reference"), ReactSharedInternals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, hasOwnProperty = Object.prototype.hasOwnProperty, isArrayImpl = Array.isArray, createTask = console.createTask ? console.createTask : function() {
        return null;
    };
    React = {
        react_stack_bottom_frame: function(callStackForError) {
            return callStackForError();
        }
    };
    var specialPropKeyWarningShown;
    var didWarnAboutElementRef = {};
    var unknownOwnerDebugStack = React.react_stack_bottom_frame.bind(React, UnknownOwner)();
    var unknownOwnerDebugTask = createTask(getTaskName(UnknownOwner));
    var didWarnAboutKeySpread = {};
    exports.Fragment = REACT_FRAGMENT_TYPE;
    exports.jsxDEV = function(type, config, maybeKey, isStaticChildren) {
        var trackActualOwner = 1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++;
        if (trackActualOwner) {
            var previousStackTraceLimit = Error.stackTraceLimit;
            Error.stackTraceLimit = 10;
            var debugStackDEV = Error("react-stack-top-frame");
            Error.stackTraceLimit = previousStackTraceLimit;
        } else debugStackDEV = unknownOwnerDebugStack;
        return jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStackDEV, trackActualOwner ? createTask(getTaskName(type)) : unknownOwnerDebugTask);
    };
}();
}),
"[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
'use strict';
if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
else {
    module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)");
}
}),
"[project]/node_modules/next/dist/shared/lib/router/utils/format-url.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
// Format function modified from nodejs
// Copyright Joyent, Inc. and other Node contributors.
//
// Permission is hereby granted, free of charge, to any person obtaining a
// copy of this software and associated documentation files (the
// "Software"), to deal in the Software without restriction, including
// without limitation the rights to use, copy, modify, merge, publish,
// distribute, sublicense, and/or sell copies of the Software, and to permit
// persons to whom the Software is furnished to do so, subject to the
// following conditions:
//
// The above copyright notice and this permission notice shall be included
// in all copies or substantial portions of the Software.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS
// OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
// MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN
// NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
// DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR
// OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE
// USE OR OTHER DEALINGS IN THE SOFTWARE.
"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    formatUrl: null,
    formatWithValidation: null,
    urlObjectKeys: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    formatUrl: function() {
        return formatUrl;
    },
    formatWithValidation: function() {
        return formatWithValidation;
    },
    urlObjectKeys: function() {
        return urlObjectKeys;
    }
});
const _interop_require_wildcard = __turbopack_context__.r("[project]/node_modules/@swc/helpers/cjs/_interop_require_wildcard.cjs [app-client] (ecmascript)");
const _querystring = /*#__PURE__*/ _interop_require_wildcard._(__turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/router/utils/querystring.js [app-client] (ecmascript)"));
const slashedProtocols = /https?|ftp|gopher|file/;
function formatUrl(urlObj) {
    let { auth, hostname } = urlObj;
    let protocol = urlObj.protocol || '';
    let pathname = urlObj.pathname || '';
    let hash = urlObj.hash || '';
    let query = urlObj.query || '';
    let host = false;
    auth = auth ? encodeURIComponent(auth).replace(/%3A/i, ':') + '@' : '';
    if (urlObj.host) {
        host = auth + urlObj.host;
    } else if (hostname) {
        host = auth + (~hostname.indexOf(':') ? `[${hostname}]` : hostname);
        if (urlObj.port) {
            host += ':' + urlObj.port;
        }
    }
    if (query && typeof query === 'object') {
        query = String(_querystring.urlQueryToSearchParams(query));
    }
    let search = urlObj.search || query && `?${query}` || '';
    if (protocol && !protocol.endsWith(':')) protocol += ':';
    if (urlObj.slashes || (!protocol || slashedProtocols.test(protocol)) && host !== false) {
        host = '//' + (host || '');
        if (pathname && pathname[0] !== '/') pathname = '/' + pathname;
    } else if (!host) {
        host = '';
    }
    if (hash && hash[0] !== '#') hash = '#' + hash;
    if (search && search[0] !== '?') search = '?' + search;
    pathname = pathname.replace(/[?#]/g, encodeURIComponent);
    search = search.replace('#', '%23');
    return `${protocol}${host}${pathname}${search}${hash}`;
}
const urlObjectKeys = [
    'auth',
    'hash',
    'host',
    'hostname',
    'href',
    'path',
    'pathname',
    'port',
    'protocol',
    'query',
    'search',
    'slashes'
];
function formatWithValidation(url) {
    if ("TURBOPACK compile-time truthy", 1) {
        if (url !== null && typeof url === 'object') {
            Object.keys(url).forEach((key)=>{
                if (!urlObjectKeys.includes(key)) {
                    console.warn(`Unknown key passed via urlObject into url.format: ${key}`);
                }
            });
        }
    }
    return formatUrl(url);
}
}),
"[project]/node_modules/next/dist/shared/lib/router/utils/is-local-url.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "isLocalURL", {
    enumerable: true,
    get: function() {
        return isLocalURL;
    }
});
const _utils = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/utils.js [app-client] (ecmascript)");
const _hasbasepath = __turbopack_context__.r("[project]/node_modules/next/dist/client/has-base-path.js [app-client] (ecmascript)");
function isLocalURL(url) {
    // prevent a hydration mismatch on href for url with anchor refs
    if (!(0, _utils.isAbsoluteUrl)(url)) return true;
    try {
        // absolute urls can be local if they are on the same origin
        const locationOrigin = (0, _utils.getLocationOrigin)();
        const resolved = new URL(url, locationOrigin);
        return resolved.origin === locationOrigin && (0, _hasbasepath.hasBasePath)(resolved.pathname);
    } catch (_) {
        return false;
    }
}
}),
"[project]/node_modules/next/dist/shared/lib/utils.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    DecodeError: null,
    MiddlewareNotFoundError: null,
    MissingStaticPage: null,
    NormalizeError: null,
    PageNotFoundError: null,
    SP: null,
    ST: null,
    WEB_VITALS: null,
    execOnce: null,
    getDisplayName: null,
    getLocationOrigin: null,
    getURL: null,
    isAbsoluteUrl: null,
    isResSent: null,
    loadGetInitialProps: null,
    normalizeRepeatedSlashes: null,
    stringifyError: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    DecodeError: function() {
        return DecodeError;
    },
    MiddlewareNotFoundError: function() {
        return MiddlewareNotFoundError;
    },
    MissingStaticPage: function() {
        return MissingStaticPage;
    },
    NormalizeError: function() {
        return NormalizeError;
    },
    PageNotFoundError: function() {
        return PageNotFoundError;
    },
    SP: function() {
        return SP;
    },
    ST: function() {
        return ST;
    },
    WEB_VITALS: function() {
        return WEB_VITALS;
    },
    execOnce: function() {
        return execOnce;
    },
    getDisplayName: function() {
        return getDisplayName;
    },
    getLocationOrigin: function() {
        return getLocationOrigin;
    },
    getURL: function() {
        return getURL;
    },
    isAbsoluteUrl: function() {
        return isAbsoluteUrl;
    },
    isResSent: function() {
        return isResSent;
    },
    loadGetInitialProps: function() {
        return loadGetInitialProps;
    },
    normalizeRepeatedSlashes: function() {
        return normalizeRepeatedSlashes;
    },
    stringifyError: function() {
        return stringifyError;
    }
});
const WEB_VITALS = [
    'CLS',
    'FCP',
    'INP',
    'LCP',
    'TTFB'
];
function execOnce(fn) {
    let used = false;
    let result;
    return (...args)=>{
        if (!used) {
            used = true;
            result = fn(...args);
        }
        return result;
    };
}
// Scheme: https://tools.ietf.org/html/rfc3986#section-3.1
// Absolute URL: https://tools.ietf.org/html/rfc3986#section-4.3
const ABSOLUTE_URL_REGEX = /^[a-zA-Z][a-zA-Z\d+\-.]*?:/;
const isAbsoluteUrl = (url)=>{
    // Fast path: an absolute URL must start with a letter (the scheme).
    // Check for a-z and A-Z without the cost of the regex.
    const c = url.charCodeAt(0);
    const isLetter = c >= 65 /* A */  && c <= 90 || c >= 97 /* a */  && c <= 122;
    /* z */ if (!isLetter) {
        return false;
    }
    return ABSOLUTE_URL_REGEX.test(url);
};
function getLocationOrigin() {
    const { protocol, hostname, port } = window.location;
    return `${protocol}//${hostname}${port ? ':' + port : ''}`;
}
function getURL() {
    const { href } = window.location;
    const origin = getLocationOrigin();
    return href.substring(origin.length);
}
function getDisplayName(Component) {
    return typeof Component === 'string' ? Component : Component.displayName || Component.name || 'Unknown';
}
function isResSent(res) {
    return res.finished || res.headersSent;
}
function normalizeRepeatedSlashes(url) {
    const urlParts = url.split('?');
    const urlNoQuery = urlParts[0];
    return urlNoQuery // first we replace any non-encoded backslashes with forward
    // then normalize repeated forward slashes
    .replace(/\\/g, '/').replace(/\/\/+/g, '/') + (urlParts[1] ? `?${urlParts.slice(1).join('?')}` : '');
}
async function loadGetInitialProps(App, ctx) {
    if ("TURBOPACK compile-time truthy", 1) {
        if (App.prototype?.getInitialProps) {
            const message = `"${getDisplayName(App)}.getInitialProps()" is defined as an instance method - visit https://nextjs.org/docs/messages/get-initial-props-as-an-instance-method for more information.`;
            throw new Error(message);
        }
    }
    // when called from _app `ctx` is nested in `ctx`
    const res = ctx.res || ctx.ctx && ctx.ctx.res;
    if (!App.getInitialProps) {
        if (ctx.ctx && ctx.Component) {
            // @ts-ignore pageProps default
            return {
                pageProps: await loadGetInitialProps(ctx.Component, ctx.ctx)
            };
        }
        return {};
    }
    const props = await App.getInitialProps(ctx);
    if (res && isResSent(res)) {
        return props;
    }
    if (!props) {
        const message = `"${getDisplayName(App)}.getInitialProps()" should resolve to an object. But found "${props}" instead.`;
        throw new Error(message);
    }
    if ("TURBOPACK compile-time truthy", 1) {
        if (Object.keys(props).length === 0 && !ctx.ctx) {
            console.warn(`${getDisplayName(App)} returned an empty object from \`getInitialProps\`. This de-optimizes and prevents automatic static optimization. https://nextjs.org/docs/messages/empty-object-getInitialProps`);
        }
    }
    return props;
}
const SP = typeof performance !== 'undefined';
const ST = SP && [
    'mark',
    'measure',
    'getEntriesByName'
].every((method)=>typeof performance[method] === 'function');
class DecodeError extends Error {
}
class NormalizeError extends Error {
}
class PageNotFoundError extends Error {
    constructor(page){
        super();
        this.code = 'ENOENT';
        this.name = 'PageNotFoundError';
        this.message = `Cannot find module for page: ${page}`;
    }
}
class MissingStaticPage extends Error {
    constructor(page, message){
        super();
        this.message = `Failed to load static file for page: ${page} ${message}`;
    }
}
class MiddlewareNotFoundError extends Error {
    constructor(){
        super();
        this.code = 'ENOENT';
        this.message = `Cannot find the middleware module`;
    }
}
function stringifyError(error) {
    return JSON.stringify({
        message: error.message,
        stack: error.stack
    });
}
}),
"[project]/node_modules/next/dist/shared/lib/utils/error-once.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "errorOnce", {
    enumerable: true,
    get: function() {
        return errorOnce;
    }
});
let errorOnce = (_)=>{};
if ("TURBOPACK compile-time truthy", 1) {
    const errors = new Set();
    errorOnce = (msg)=>{
        if (!errors.has(msg)) {
            console.error(msg);
        }
        errors.add(msg);
    };
}
}),
]);

//# sourceMappingURL=_008chquz0324r._.js.map