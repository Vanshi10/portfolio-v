module.exports = [
"[project]/app/error.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ErrorPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$site$2f$doc$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/site/doc.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$errors$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/errors.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
;
function ErrorPage({ error, retry }) {
    const c = __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$errors$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["errors"].error;
    const home = {
        href: '/',
        label: c.home
    };
    const digest = error instanceof Error && 'digest' in error ? String(error.digest ?? '') : '';
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        console.error(error);
    }, [
        error
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        "data-scroll-page": true,
        className: "site",
        "data-error-page": "500",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$site$2f$doc$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DocBar"], {
                back: home
            }, void 0, false, {
                fileName: "[project]/app/error.tsx",
                lineNumber: 32,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "doc errpage",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "doc__meta",
                        children: c.meta
                    }, void 0, false, {
                        fileName: "[project]/app/error.tsx",
                        lineNumber: 35,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        children: c.title
                    }, void 0, false, {
                        fileName: "[project]/app/error.tsx",
                        lineNumber: 36,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "doc__lede",
                        children: c.lede
                    }, void 0, false, {
                        fileName: "[project]/app/error.tsx",
                        lineNumber: 37,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "doc__links errpage__links",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>retry(),
                                children: [
                                    c.retry,
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: home.href,
                                children: [
                                    home.label,
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
                    digest ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "errpage__ref",
                        children: [
                            c.ref,
                            " ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$site$2f$doc$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DocFoot"], {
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
}),
"[project]/components/desktop/cursor.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Cursor",
    ()=>Cursor
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
'use client';
;
;
function Cursor() {
    const dot = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const el = dot.current;
        if (!el) return;
        if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
        let cx = window.innerWidth / 2;
        let cy = window.innerHeight / 2;
        let tx = cx;
        let ty = cy;
        const move = (e)=>{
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
        };
        const leave = ()=>el.classList.remove('on');
        window.addEventListener('pointermove', move);
        window.addEventListener('pointerleave', leave);
        let raf = 0;
        const frame = ()=>{
            cx += (tx - cx) * 0.35;
            cy += (ty - cy) * 0.35;
            el.style.transform = `translate(${cx}px,${cy}px) translate(-50%,-50%)`;
            raf = requestAnimationFrame(frame);
        };
        raf = requestAnimationFrame(frame);
        return ()=>{
            window.removeEventListener('pointermove', move);
            window.removeEventListener('pointerleave', leave);
            cancelAnimationFrame(raf);
        };
    }, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: dot,
        id: "cursor",
        "aria-hidden": true
    }, void 0, false, {
        fileName: "[project]/components/desktop/cursor.tsx",
        lineNumber: 57,
        columnNumber: 10
    }, this);
}
}),
"[project]/components/site/doc.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DocBar",
    ()=>DocBar,
    "DocFoot",
    ()=>DocFoot
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$cursor$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/desktop/cursor.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$index$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/content/index.ts [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$profile$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/profile.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/site.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$site$2f$theme$2d$toggle$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/site/theme-toggle.tsx [app-ssr] (ecmascript)");
;
;
;
;
;
function DocBar({ back }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$desktop$2f$cursor$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Cursor"], {}, void 0, false, {
                fileName: "[project]/components/site/doc.tsx",
                lineNumber: 28,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "bar",
                "data-site-bar": true,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        className: "mark",
                        href: "/",
                        "aria-label": __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["site"].workPage.home,
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$profile$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["profile"].initials
                    }, void 0, false, {
                        fileName: "[project]/components/site/doc.tsx",
                        lineNumber: 31,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        className: "bar__back",
                        href: back.href,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                "aria-hidden": true,
                                children: "←"
                            }, void 0, false, {
                                fileName: "[project]/components/site/doc.tsx",
                                lineNumber: 36,
                                columnNumber: 9
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$site$2f$theme$2d$toggle$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ThemeToggle"], {}, void 0, false, {
                        fileName: "[project]/components/site/doc.tsx",
                        lineNumber: 41,
                        columnNumber: 7
                    }, this),
                    __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$profile$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["profile"].resumePdf ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        className: "bar__cta",
                        href: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$profile$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["profile"].resumePdf,
                        download: true,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["site"].resume.short
                            }, void 0, false, {
                                fileName: "[project]/components/site/doc.tsx",
                                lineNumber: 45,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "long",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["site"].resume.long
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
function DocFoot({ back }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
        className: "doc__foot",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                className: "doc__footlink",
                href: back.href,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
            __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$profile$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["profile"].email ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                href: `mailto:${__TURBOPACK__imported__module__$5b$project$5d2f$content$2f$profile$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["profile"].email}`,
                children: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$profile$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["profile"].email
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
}),
"[project]/components/site/theme-toggle.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ThemeToggle",
    ()=>ThemeToggle
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$index$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/content/index.ts [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/site.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$themes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/themes.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$theme$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/theme.ts [app-ssr] (ecmascript)");
'use client';
;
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
 */ const isDark = (id)=>__TURBOPACK__imported__module__$5b$project$5d2f$content$2f$themes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["themes"].find((t)=>t.id === id)?.dark ?? false;
/* Named rather than "first of each kind" — array order silently decided this once already. */ const LIGHT_ID = __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$themes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DEFAULT_THEME"];
const DARK_ID = __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$themes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["themes"].find((t)=>t.id === 'tokyo-night')?.id ?? __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$themes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DEFAULT_THEME"];
function ThemeToggle() {
    const active = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$theme$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["subscribeTheme"], __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$theme$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getThemeSnapshot"], __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$theme$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getThemeServerSnapshot"]);
    const dark = isDark(active);
    /*
   * Remembers the theme last seen on each side, so someone who chose Gruvbox Dark on the canvas
   * and toggles to light and back gets Gruvbox Dark again rather than this page's default. One
   * button either way — the memory only stops the toggle quietly discarding their choice.
   */ const [lastLight, setLastLight] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [lastDark, setLastDark] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const toggle = ()=>{
        if (dark) {
            setLastDark(active);
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$theme$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["setTheme"])(lastLight ?? LIGHT_ID);
        } else {
            setLastLight(active);
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$theme$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["setTheme"])(lastDark ?? DARK_ID);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        className: "themepick",
        onClick: toggle,
        /* the label names what pressing it does, not what is currently showing */ "aria-label": dark ? __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["site"].theme.toLight : __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["site"].theme.toDark,
        title: dark ? __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["site"].theme.toLight : __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["site"].theme.toDark,
        children: dark ? MOON : SUN
    }, void 0, false, {
        fileName: "[project]/components/site/theme-toggle.tsx",
        lineNumber: 58,
        columnNumber: 5
    }, this);
}
const icon = {
    width: 17,
    height: 17,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    'aria-hidden': true
};
const SUN = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
    ...icon,
    strokeLinecap: "round",
    children: [
        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
            cx: "12",
            cy: "12",
            r: "4"
        }, void 0, false, {
            fileName: "[project]/components/site/theme-toggle.tsx",
            lineNumber: 83,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0)),
        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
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
const MOON = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
    ...icon,
    strokeLinejoin: "round",
    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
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
}),
"[project]/content/apps.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$profile$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/profile.ts [app-ssr] (ecmascript)");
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
        href: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$profile$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["profile"].links.find((link)=>link.label === 'GitHub')?.href
    },
    {
        id: 'linkedin',
        label: 'LinkedIn',
        icon: 'linkedin',
        colour: '#E8E6DE',
        tint: '#F4F2EA',
        width: 0,
        rotate: 0,
        href: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$profile$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["profile"].links.find((link)=>link.label === 'LinkedIn')?.href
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
}),
"[project]/content/archive.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ARCHIVE_KINDS",
    ()=>ARCHIVE_KINDS,
    "archive",
    ()=>archive
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$data$2f$archive$2e$json$2e5b$json$5d2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/data/archive.json.[json].mjs [app-ssr] (ecmascript)");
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
const archive = __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$data$2f$archive$2e$json$2e5b$json$5d2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"];
}),
"[project]/content/data/archive.json.[json].mjs [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
"use turbopack: no side effects";
const __TURBOPACK__default__export__ = [];
}),
"[project]/content/data/experience.json.[json].mjs [app-ssr] (ecmascript)", ((__turbopack_context__) => {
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
}),
"[project]/content/data/profile.json.[json].mjs [app-ssr] (ecmascript)", ((__turbopack_context__) => {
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
}),
"[project]/content/data/projects.json.[json].mjs [app-ssr] (ecmascript)", ((__turbopack_context__) => {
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
}),
"[project]/content/data/site.json.[json].mjs [app-ssr] (ecmascript)", ((__turbopack_context__) => {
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
}),
"[project]/content/data/stack.json.[json].mjs [app-ssr] (ecmascript)", ((__turbopack_context__) => {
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
}),
"[project]/content/data/writing.json.[json].mjs [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
"use turbopack: no side effects";
const __TURBOPACK__default__export__ = [];
}),
"[project]/content/errors.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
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
}),
"[project]/content/experience.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "awards",
    ()=>awards,
    "education",
    ()=>education,
    "jobs",
    ()=>jobs
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$data$2f$experience$2e$json$2e5b$json$5d2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/data/experience.json.[json].mjs [app-ssr] (ecmascript)");
;
/*
 * The data lives in `content/data/experience.json` — edit it at /edit, or by hand. Field help is in
 * `content/schema/index.ts`. This file only gives it a type.
 *
 * The cast goes through `unknown` on purpose: the type is declared here, never inferred from
 * the JSON's current contents — or a valid edit (emptying a list) would change the type and fail
 * the build. `validateSet` checks the data against the schema at build time instead.
 */ const data = __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$data$2f$experience$2e$json$2e5b$json$5d2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"];
const jobs = data.jobs;
const education = data.education;
const awards = data.awards;
}),
"[project]/content/index.ts [app-ssr] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

/**
 * Single import point for all site content.
 *
 *   import { profile, projects } from '@/content'
 *
 * Nothing in `components/` should hardcode copy — if you find yourself typing a sentence
 * into a component, it belongs in one of these files instead.
 */ __turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$profile$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/profile.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$projects$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/projects.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$experience$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/experience.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$writing$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/writing.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$archive$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/archive.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$stack$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/stack.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$apps$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/apps.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$site$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/site.ts [app-ssr] (ecmascript)");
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
}),
"[project]/content/profile.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "headlineStats",
    ()=>headlineStats,
    "profile",
    ()=>profile
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$data$2f$profile$2e$json$2e5b$json$5d2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/data/profile.json.[json].mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$experience$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/experience.ts [app-ssr] (ecmascript)");
;
;
const data = __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$data$2f$profile$2e$json$2e5b$json$5d2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"];
const profile = data.profile;
/**
 * Numbers computed from the content rather than typed, so they cannot fall out of step with it.
 * A stat in the JSON with `"derived": "wins"` becomes the number of awards.
 */ const DERIVED = {
    wins: ()=>String(__TURBOPACK__imported__module__$5b$project$5d2f$content$2f$experience$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["awards"].length)
};
const headlineStats = data.headlineStats.map((s)=>({
        value: s.derived ? DERIVED[s.derived]?.() ?? '' : s.value ?? '',
        label: s.label
    }));
}),
"[project]/content/projects.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "aiProjects",
    ()=>aiProjects,
    "frontendProjects",
    ()=>frontendProjects,
    "projects",
    ()=>projects
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$data$2f$projects$2e$json$2e5b$json$5d2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/data/projects.json.[json].mjs [app-ssr] (ecmascript)");
;
const projects = __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$data$2f$projects$2e$json$2e5b$json$5d2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"];
const ordered = [
    ...projects
].sort((a, b)=>(b.year ?? 0) - (a.year ?? 0));
const aiProjects = ordered.filter((project)=>project.category !== 'frontend');
const frontendProjects = ordered.filter((project)=>project.category === 'frontend');
}),
"[project]/content/site.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "site",
    ()=>site
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$data$2f$site$2e$json$2e5b$json$5d2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/data/site.json.[json].mjs [app-ssr] (ecmascript)");
;
const site = __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$data$2f$site$2e$json$2e5b$json$5d2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"];
}),
"[project]/content/stack.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "toolGroups",
    ()=>toolGroups,
    "toolsByName",
    ()=>toolsByName
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$data$2f$stack$2e$json$2e5b$json$5d2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/data/stack.json.[json].mjs [app-ssr] (ecmascript)");
;
const toolGroups = __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$data$2f$stack$2e$json$2e5b$json$5d2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"];
const toolsByName = new Map(toolGroups.flatMap((g)=>g.tools.map((t)=>[
            t.name,
            t
        ])));
}),
"[project]/content/writing.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "posts",
    ()=>posts
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$data$2f$writing$2e$json$2e5b$json$5d2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/data/writing.json.[json].mjs [app-ssr] (ecmascript)");
;
const posts = __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$data$2f$writing$2e$json$2e5b$json$5d2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"];
}),
];

//# sourceMappingURL=_0jg801g9le0lp._.js.map