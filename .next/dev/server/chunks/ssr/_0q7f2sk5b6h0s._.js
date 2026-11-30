module.exports = [
"[project]/app/layout.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>RootLayout,
    "metadata",
    ()=>metadata,
    "viewport",
    ()=>viewport
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$spacegrotesk_630f67b0$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/spacegrotesk_630f67b0.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$plusjakartasans_be1b874f$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/plusjakartasans_be1b874f.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/content/index.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$profile$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/profile.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$themes$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/themes.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$theme$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/theme.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$use$2d$mobile$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/use-mobile.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$site$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/site.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$seo$2f$meta$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/seo/meta.ts [app-rsc] (ecmascript)");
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
const viewport = {
    width: 'device-width',
    initialScale: 1,
    // viewport-fit lets the dock sit above the home indicator via env(safe-area-inset-bottom)
    viewportFit: 'cover'
};
const metadata = {
    metadataBase: new URL(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$site$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SITE_URL"]),
    // Tab title is the name alone. The role belongs in the OG card below, where there is room for
    // it; in a tab strip it is truncated to noise long before the interesting half is reached.
    title: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$profile$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["profile"].name,
    description: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$profile$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["profile"].intro,
    /*
   * The defaults for a page that states none of its own: the 404, the error page. Every
   * indexable page builds all of these through `pageMeta()` (lib/seo/meta.ts), because Next
   * merges each of these objects shallowly and a page's own would replace them whole.
   */ alternates: {
        types: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$seo$2f$meta$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["feedAlternate"]
    },
    openGraph: {
        title: `${__TURBOPACK__imported__module__$5b$project$5d2f$content$2f$profile$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["profile"].name} — ${__TURBOPACK__imported__module__$5b$project$5d2f$content$2f$profile$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["profile"].role.prefix} ${__TURBOPACK__imported__module__$5b$project$5d2f$content$2f$profile$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["profile"].role.emphasis}`,
        description: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$profile$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["profile"].intro,
        type: 'profile',
        siteName: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$profile$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["profile"].name
    },
    twitter: {
        card: 'summary_large_image',
        title: `${__TURBOPACK__imported__module__$5b$project$5d2f$content$2f$profile$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["profile"].name} — ${__TURBOPACK__imported__module__$5b$project$5d2f$content$2f$profile$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["profile"].role.prefix} ${__TURBOPACK__imported__module__$5b$project$5d2f$content$2f$profile$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["profile"].role.emphasis}`,
        description: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$profile$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["profile"].intro
    }
};
function RootLayout({ children }) {
    return(/*
     * suppressHydrationWarning covers this element's own attributes, nothing deeper. Both boot
     * scripts below deliberately write to <html> before React hydrates — the theme one so a
     * remembered theme never flashes the default, the mobile one so a phone never flashes the
     * canvas. React then finds attributes the server never sent and reports a mismatch it
     * cannot patch up. The writes are the point, so the warning is what has to go.
     */ /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("html", {
        lang: "en",
        "data-theme": __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$themes$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["DEFAULT_THEME"],
        className: `${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$spacegrotesk_630f67b0$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].variable} ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$plusjakartasans_be1b874f$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].variable}`,
        suppressHydrationWarning: true,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("head", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("style", {
                        dangerouslySetInnerHTML: {
                            __html: (0, __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$themes$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["themeCss"])()
                        }
                    }, void 0, false, {
                        fileName: "[project]/app/layout.tsx",
                        lineNumber: 86,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("script", {
                        dangerouslySetInnerHTML: {
                            __html: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$theme$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["themeBootScript"]
                        }
                    }, void 0, false, {
                        fileName: "[project]/app/layout.tsx",
                        lineNumber: 88,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("script", {
                        dangerouslySetInnerHTML: {
                            __html: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$use$2d$mobile$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["mobileBootScript"]
                        }
                    }, void 0, false, {
                        fileName: "[project]/app/layout.tsx",
                        lineNumber: 89,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/layout.tsx",
                lineNumber: 84,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("body", {
                children: children
            }, void 0, false, {
                fileName: "[project]/app/layout.tsx",
                lineNumber: 91,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/layout.tsx",
        lineNumber: 78,
        columnNumber: 5
    }, this));
}
}),
"[project]/app/layout.tsx [app-rsc] (ecmascript, Next.js Server Component)", (function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/app/layout.tsx [app-rsc] (ecmascript)"));
}),
"[project]/app/plusjakartasans_be1b874f.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$plusjakartasans_be1b874f$2e$module$2e$css__$5b$app$2d$rsc$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/app/plusjakartasans_be1b874f.module.css [app-rsc] (css module)");
;
const fontData = {
    className: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$plusjakartasans_be1b874f$2e$module$2e$css__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].className,
    style: {
        fontFamily: "'plusJakartaSans', 'plusJakartaSans Fallback'"
    }
};
if (__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$plusjakartasans_be1b874f$2e$module$2e$css__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].variable != null) {
    fontData.variable = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$plusjakartasans_be1b874f$2e$module$2e$css__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].variable;
}
const __TURBOPACK__default__export__ = fontData;
}),
"[project]/app/plusjakartasans_be1b874f.module.css [app-rsc] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "className": "plusjakartasans_be1b874f-module__khJ16W__className",
  "variable": "plusjakartasans_be1b874f-module__khJ16W__variable",
});
}),
"[project]/app/spacegrotesk_630f67b0.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$spacegrotesk_630f67b0$2e$module$2e$css__$5b$app$2d$rsc$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/app/spacegrotesk_630f67b0.module.css [app-rsc] (css module)");
;
const fontData = {
    className: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$spacegrotesk_630f67b0$2e$module$2e$css__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].className,
    style: {
        fontFamily: "'spaceGrotesk', 'spaceGrotesk Fallback'"
    }
};
if (__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$spacegrotesk_630f67b0$2e$module$2e$css__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].variable != null) {
    fontData.variable = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$spacegrotesk_630f67b0$2e$module$2e$css__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].variable;
}
const __TURBOPACK__default__export__ = fontData;
}),
"[project]/app/spacegrotesk_630f67b0.module.css [app-rsc] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "className": "spacegrotesk_630f67b0-module__Ul8y6a__className",
  "variable": "spacegrotesk_630f67b0-module__Ul8y6a__variable",
});
}),
"[project]/content/themes.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Themes.
 *
 * Every theme must define every token — there are no fallbacks, because a half-defined theme
 * fails silently by inheriting the previous one's colours.
 *
 * `border` is deliberately a token. Near-black borders are right in Blush and wrong in Mocha;
 * dark themes use a light border, which is what neobrutalism does when it goes dark.
 *
 * The per-card pastels in `apps.ts` do NOT change with the theme — they're each card's identity.
 * That is also why `accentInk` is dark in every theme: these accents are light enough for dark text,
 * so light text on it fails contrast. `npm run check:contrast` enforces that against the live
 * page rather than against this table.
 *
 * Two lists. `themes` is the site's eighteen: the canvas's Themes window, its dock menu, the
 * command palette, the terminal and `/`'s toggle all list exactly these, and `lib/theme.ts` only
 * accepts these. `labThemes` is the Lab theme (design/DIRECTION.md, "The Lab"): two fixed
 * palettes, `labOnly`, that nothing outside `/lab` can pick. Keeping them out of `themes` rather
 * than filtering them out of every list means no picker can forget to. `allThemes` is both, and
 * only `themeCss()` and the contrast check read it.
 */ __turbopack_context__.s([
    "DEFAULT_DARK_THEME",
    ()=>DEFAULT_DARK_THEME,
    "DEFAULT_THEME",
    ()=>DEFAULT_THEME,
    "allThemes",
    ()=>allThemes,
    "labThemes",
    ()=>labThemes,
    "themeCss",
    ()=>themeCss,
    "themes",
    ()=>themes
]);
/** Positional so each palette reads as one line: canvas, surface, ink×3, accent, accentInk, border, grid. */ const t = (canvas, surface, ink, inkMuted, inkSubtle, accent, accentInk, border, grid)=>({
        canvas,
        surface,
        ink,
        inkMuted,
        inkSubtle,
        accent,
        accentInk,
        border,
        grid
    });
/**
 * The five Lab tokens for a site theme, by one rule written out once (DIRECTION, "The Lab →
 * Tokens") rather than eighteen times. Paper is the site's own theme, so these only name roles the
 * Lab needs and the site already has a colour for:
 *
 *   trail      light: the accent, laid over the ink edge.   dark: `inkMuted`, a line of its own
 *   raised     `surface`: Paper has no second step
 *   shadowInk  `border`: the offset is the frame's own colour, as on the canvas
 *   hair       `border`: Paper's rules are the frame's colour at 2px
 *   mark       light: 70% accent into the surface.          dark: the full accent
 */ const withLabTokens = ({ tokens: k, ...theme })=>({
        ...theme,
        tokens: {
            ...k,
            trail: theme.dark ? k.inkMuted : k.accent,
            raised: k.surface,
            shadowInk: k.border,
            hair: k.border,
            mark: theme.dark ? k.accent : `color-mix(in srgb, ${k.accent} 70%, ${k.surface})`
        }
    });
const themes = [
    {
        id: 'cream',
        label: 'Blush',
        dark: false,
        tokens: t('#F5F5F7', '#FFFFFF', '#161616', 'rgba(22,22,22,.74)', 'rgba(22,22,22,.60)', '#FCE7F0', '#161616', '#161616', 'rgba(22,22,22,.055)')
    },
    {
        id: 'latte',
        label: 'Catppuccin Latte',
        dark: false,
        tokens: t('#EFF1F5', '#FFFFFF', '#4C4F69', '#575A70', '#5F6379', '#DF8E1D', '#11111B', '#4C4F69', 'rgba(76,79,105,.08)')
    },
    {
        id: 'frappe',
        label: 'Catppuccin Frappé',
        dark: true,
        tokens: t('#303446', '#292C3C', '#C6D0F5', '#B5BFE2', '#A5ADCE', '#E5C890', '#232634', '#C6D0F5', 'rgba(198,208,245,.08)')
    },
    {
        id: 'macchiato',
        label: 'Catppuccin Macchiato',
        dark: true,
        tokens: t('#24273A', '#1E2030', '#CAD3F5', '#B8C0E0', '#A5ADCB', '#EED49F', '#181926', '#CAD3F5', 'rgba(202,211,245,.08)')
    },
    {
        id: 'mocha',
        label: 'Catppuccin Mocha',
        dark: true,
        tokens: t('#1E1E2E', '#181825', '#CDD6F4', '#BAC2DE', '#A6ADC8', '#F9E2AF', '#11111B', '#CDD6F4', 'rgba(205,214,244,.08)')
    },
    {
        id: 'rose-pine',
        label: 'Rosé Pine',
        dark: true,
        tokens: t('#191724', '#1F1D2E', '#E0DEF4', '#C4C1DC', '#A6A1C0', '#F6C177', '#191724', '#E0DEF4', 'rgba(224,222,244,.08)')
    },
    {
        id: 'rose-pine-moon',
        label: 'Rosé Pine Moon',
        dark: true,
        tokens: t('#232136', '#2A273F', '#E0DEF4', '#C4C1DC', '#A9A5C4', '#F6C177', '#232136', '#E0DEF4', 'rgba(224,222,244,.08)')
    },
    {
        id: 'rose-pine-dawn',
        label: 'Rosé Pine Dawn',
        dark: false,
        tokens: t('#FAF4ED', '#FFFAF3', '#575279', '#63597F', '#6E6A86', '#EA9D34', '#26233A', '#575279', 'rgba(87,82,121,.09)')
    },
    {
        id: 'nord',
        label: 'Nord',
        dark: true,
        tokens: t('#2E3440', '#3B4252', '#ECEFF4', '#D8DEE9', '#B8C1D0', '#EBCB8B', '#2E3440', '#ECEFF4', 'rgba(236,239,244,.07)')
    },
    {
        id: 'gruvbox-dark',
        label: 'Gruvbox Dark',
        dark: true,
        tokens: t('#282828', '#32302F', '#EBDBB2', '#D5C4A1', '#BDAE93', '#FABD2F', '#282828', '#EBDBB2', 'rgba(235,219,178,.07)')
    },
    {
        id: 'gruvbox-light',
        label: 'Gruvbox Light',
        dark: false,
        tokens: t('#FBF1C7', '#FFFBEF', '#3C3836', '#504945', '#5F5650', '#D79921', '#1D2021', '#3C3836', 'rgba(60,56,54,.09)')
    },
    {
        id: 'dracula',
        label: 'Dracula',
        dark: true,
        tokens: t('#282A36', '#21222C', '#F8F8F2', '#E2E2DC', '#BFC7E0', '#F1FA8C', '#282A36', '#F8F8F2', 'rgba(248,248,242,.07)')
    },
    {
        id: 'tokyo-night',
        label: 'Tokyo Night',
        dark: true,
        tokens: t('#1A1B26', '#16161E', '#C0CAF5', '#A9B1D6', '#949EC8', '#F3ACC9', '#1A1B26', '#C0CAF5', 'rgba(192,202,245,.07)')
    },
    {
        id: 'everforest',
        label: 'Everforest',
        dark: true,
        tokens: t('#2D353B', '#343F44', '#D3C6AA', '#C0B296', '#A5AC9E', '#DBBC7F', '#2D353B', '#D3C6AA', 'rgba(211,198,170,.07)')
    },
    {
        id: 'kanagawa',
        label: 'Kanagawa',
        dark: true,
        tokens: t('#1F1F28', '#16161D', '#DCD7BA', '#C8C093', '#A9A18B', '#E6C384', '#1F1F28', '#DCD7BA', 'rgba(220,215,186,.07)')
    },
    {
        id: 'solarized-dark',
        label: 'Solarized Dark',
        dark: true,
        tokens: t('#002B36', '#073642', '#EEE8D5', '#C6C3B4', '#A2A093', '#B58900', '#002B36', '#EEE8D5', 'rgba(238,232,213,.07)')
    },
    {
        id: 'solarized-light',
        label: 'Solarized Light',
        dark: false,
        tokens: t('#FDF6E3', '#FFFDF6', '#073642', '#31555F', '#4E6E78', '#B58900', '#002B36', '#073642', 'rgba(7,54,66,.09)')
    },
    {
        id: 'one-dark',
        label: 'One Dark',
        dark: true,
        tokens: t('#282C34', '#21252B', '#DCE0E8', '#C2C8D4', '#9AA3B2', '#E5C07B', '#282C34', '#DCE0E8', 'rgba(220,224,232,.07)')
    }
].map(withLabTokens);
const labThemes = [
    {
        id: 'lab-light',
        label: 'Lab Light',
        dark: false,
        labOnly: true,
        tokens: {
            canvas: '#FAFAF7',
            surface: '#FFFFFF',
            ink: '#141413',
            inkMuted: 'rgba(20,20,19,.70)',
            inkSubtle: 'rgba(20,20,19,.60)',
            accent: '#FACC00',
            accentInk: '#141413',
            border: '#262520',
            grid: 'transparent',
            trail: '#FACC00',
            raised: '#F3F2EE',
            shadowInk: '#B9B4A6',
            hair: 'rgba(20,20,19,.10)',
            mark: 'color-mix(in srgb, #FACC00 55%, #FFFFFF)'
        }
    },
    {
        id: 'lab-dark',
        label: 'Lab Dark',
        dark: true,
        labOnly: true,
        tokens: {
            canvas: '#0B0B0A',
            surface: '#131311',
            ink: '#EEECE5',
            inkMuted: 'rgba(238,236,229,.66)',
            inkSubtle: 'rgba(238,236,229,.54)',
            accent: '#F5C518',
            accentInk: '#0B0B0A',
            border: '#7F6C45',
            grid: 'transparent',
            trail: 'rgba(238,236,229,.66)',
            raised: '#1B1A17',
            shadowInk: '#7F6C45',
            hair: 'rgba(238,236,229,.08)',
            mark: 'color-mix(in srgb, #F5C518 85%, #131311)'
        }
    }
];
const allThemes = [
    ...themes,
    ...labThemes
];
const DEFAULT_THEME = 'cream';
const DEFAULT_DARK_THEME = 'tokyo-night';
function themeCss() {
    return allThemes.map(({ id, tokens: k })=>`[data-theme="${id}"]{` + [
            `--canvas-base:${k.canvas}`,
            `--canvas-grid:${k.grid}`,
            `--surface:${k.surface}`,
            `--ink:${k.ink}`,
            `--ink-muted:${k.inkMuted}`,
            `--ink-subtle:${k.inkSubtle}`,
            `--accent:${k.accent}`,
            `--accent-ink:${k.accentInk}`,
            `--border:${k.border}`,
            `--trail:${k.trail}`,
            `--raised:${k.raised}`,
            `--shadow-ink:${k.shadowInk}`,
            `--hair:${k.hair}`,
            `--mark:${k.mark}`
        ].join(';') + `}`).join('\n');
}
}),
"[project]/lib/seo/meta.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FEED_PATH",
    ()=>FEED_PATH,
    "feedAlternate",
    ()=>feedAlternate,
    "pageMeta",
    ()=>pageMeta
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/content/index.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$profile$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/profile.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$site$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/site.ts [app-rsc] (ecmascript)");
;
;
const FEED_PATH = '/feed.xml';
/** The site's share cards, served by `app/opengraph-image.tsx` and `app/twitter-image.tsx`. */ const OG_IMAGE = {
    url: '/opengraph-image',
    width: 1200,
    height: 630,
    alt: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$profile$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["profile"].name
};
const TWITTER_IMAGE = {
    url: '/twitter-image',
    width: 1200,
    height: 630,
    alt: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$profile$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["profile"].name
};
const feedAlternate = {
    'application/rss+xml': FEED_PATH
};
function pageMeta({ path, title, description, shareTitle = title, type = 'website', ownImage = false }) {
    const url = path === '/' ? __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$site$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SITE_URL"] : `${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$site$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SITE_URL"]}${path}`;
    return {
        title,
        description,
        alternates: {
            canonical: url,
            types: feedAlternate
        },
        openGraph: {
            type,
            url,
            title: shareTitle,
            description,
            siteName: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$profile$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["profile"].name,
            ...ownImage ? {} : {
                images: [
                    OG_IMAGE
                ]
            }
        },
        twitter: {
            card: 'summary_large_image',
            title: shareTitle,
            description,
            ...ownImage ? {} : {
                images: [
                    TWITTER_IMAGE
                ]
            }
        }
    };
}
}),
"[project]/lib/site.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/** Canonical origin for metadata, social previews, the sitemap, and the feed. */ __turbopack_context__.s([
    "SITE_URL",
    ()=>SITE_URL
]);
const SITE_URL = (process.env.SITE_URL?.trim() || 'http://localhost:3000').replace(/\/+$/, '');
}),
"[project]/lib/theme.ts [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getThemeServerSnapshot",
    ()=>getThemeServerSnapshot,
    "getThemeSnapshot",
    ()=>getThemeSnapshot,
    "setTheme",
    ()=>setTheme,
    "subscribeTheme",
    ()=>subscribeTheme,
    "themeBootScript",
    ()=>themeBootScript
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const getThemeServerSnapshot = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call getThemeServerSnapshot() from the server but getThemeServerSnapshot is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/lib/theme.ts", "getThemeServerSnapshot");
const getThemeSnapshot = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call getThemeSnapshot() from the server but getThemeSnapshot is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/lib/theme.ts", "getThemeSnapshot");
const setTheme = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call setTheme() from the server but setTheme is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/lib/theme.ts", "setTheme");
const subscribeTheme = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call subscribeTheme() from the server but subscribeTheme is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/lib/theme.ts", "subscribeTheme");
const themeBootScript = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call themeBootScript() from the server but themeBootScript is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/lib/theme.ts", "themeBootScript");
}),
"[project]/lib/theme.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$theme$2e$ts__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/lib/theme.ts [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$theme$2e$ts__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/lib/use-mobile.ts [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MOBILE_QUERY",
    ()=>MOBILE_QUERY,
    "mobileBootScript",
    ()=>mobileBootScript,
    "useIsMobile",
    ()=>useIsMobile
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const MOBILE_QUERY = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call MOBILE_QUERY() from the server but MOBILE_QUERY is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/lib/use-mobile.ts", "MOBILE_QUERY");
const mobileBootScript = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call mobileBootScript() from the server but mobileBootScript is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/lib/use-mobile.ts", "mobileBootScript");
const useIsMobile = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call useIsMobile() from the server but useIsMobile is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/lib/use-mobile.ts", "useIsMobile");
}),
"[project]/lib/use-mobile.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$use$2d$mobile$2e$ts__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/lib/use-mobile.ts [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$use$2d$mobile$2e$ts__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
];

//# sourceMappingURL=_0q7f2sk5b6h0s._.js.map