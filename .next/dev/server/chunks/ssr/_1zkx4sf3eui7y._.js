module.exports = [
"[project]/app/global-error.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>GlobalError
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$errors$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/errors.ts [app-ssr] (ecmascript)");
'use client';
;
;
/*
 * The last resort: the root layout itself threw, so this replaces it, `<html>` and all. None of
 * the layout's work is here: no theme CSS, no font, no boot scripts, no bar. It is deliberately
 * the smallest page that still looks like the site, in the default `cream` theme, with the values
 * from design/DIRECTION.md written out, because the theme tokens are what failed to load.
 *
 * No imports beyond its copy: this file is part of every page's client bundle, so anything it
 * pulled in, every page would pay for.
 */ const CSS = `
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; padding: 1.5rem;
    background: #F7F5EE; color: #161616; font: 400 1.0625rem/1.6 system-ui, sans-serif; }
  main { max-width: 34rem; }
  h1 { font-size: clamp(2rem, 7vw, 3.25rem); line-height: 1.05; letter-spacing: -0.03em; margin: 0; }
  p { color: rgba(22,22,22,0.62); margin: 1rem 0 0; }
  .row { display: flex; flex-wrap: wrap; gap: 0.75rem; margin-top: 1.75rem; }
  button, a { display: inline-flex; align-items: center; min-height: 44px; padding: 0 1rem; font: inherit;
    font-weight: 500; color: #161616; text-decoration: none; border: 2px solid #161616; border-radius: 8px;
    background: #FFFFFF; box-shadow: 4px 4px 0 0 #161616; cursor: pointer; }
  button { background: #FACC00; }
  :focus-visible { outline: 3px solid #FACC00; outline-offset: 3px; }
`;
function GlobalError({ retry }) {
    const c = __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$errors$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["errors"].global;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("html", {
        lang: "en",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("head", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("title", {
                        children: c.tabTitle
                    }, void 0, false, {
                        fileName: "[project]/app/global-error.tsx",
                        lineNumber: 34,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("meta", {
                        name: "robots",
                        content: "noindex"
                    }, void 0, false, {
                        fileName: "[project]/app/global-error.tsx",
                        lineNumber: 35,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("style", {
                        dangerouslySetInnerHTML: {
                            __html: CSS
                        }
                    }, void 0, false, {
                        fileName: "[project]/app/global-error.tsx",
                        lineNumber: 36,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/global-error.tsx",
                lineNumber: 33,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("body", {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                    "data-error-page": "global",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                            children: c.title
                        }, void 0, false, {
                            fileName: "[project]/app/global-error.tsx",
                            lineNumber: 40,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: c.lede
                        }, void 0, false, {
                            fileName: "[project]/app/global-error.tsx",
                            lineNumber: 41,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "row",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: ()=>retry(),
                                    children: c.retry
                                }, void 0, false, {
                                    fileName: "[project]/app/global-error.tsx",
                                    lineNumber: 43,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: "/",
                                    children: c.home
                                }, void 0, false, {
                                    fileName: "[project]/app/global-error.tsx",
                                    lineNumber: 48,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/global-error.tsx",
                            lineNumber: 42,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/global-error.tsx",
                    lineNumber: 39,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/global-error.tsx",
                lineNumber: 38,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/global-error.tsx",
        lineNumber: 32,
        columnNumber: 5
    }, this);
}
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
"[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-ssr] (ecmascript)").vendored['react-ssr'].ReactJsxDevRuntime;
}),
];

//# sourceMappingURL=_1zkx4sf3eui7y._.js.map