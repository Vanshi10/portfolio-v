module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[project]/content/themes.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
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
"[project]/lib/theme.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$themes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/themes.ts [app-ssr] (ecmascript)");
'use client';
;
/**
 * Theme selection, as an external store.
 *
 * Same reasoning as the sound preference: reading localStorage during render is a hydration
 * mismatch, and setting state in an effect causes a cascading render. The live value is the
 * `data-theme` attribute on <html>, which an inline script in the document head sets before
 * first paint — so there is no flash of the wrong theme.
 */ const KEY = 'canvas.theme';
const VALID = new Set(__TURBOPACK__imported__module__$5b$project$5d2f$content$2f$themes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["themes"].map((t)=>t.id));
const listeners = new Set();
function subscribeTheme(listener) {
    listeners.add(listener);
    return ()=>listeners.delete(listener);
}
function getThemeSnapshot() {
    const attr = document.documentElement.dataset.theme;
    return attr && VALID.has(attr) ? attr : __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$themes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DEFAULT_THEME"];
}
function getThemeServerSnapshot() {
    return __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$themes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DEFAULT_THEME"];
}
function setTheme(id) {
    if (!VALID.has(id)) return;
    document.documentElement.dataset.theme = id;
    try {
        localStorage.setItem(KEY, id);
    } catch  {
    /* private mode — the choice just won't persist */ }
    for (const l of listeners)l();
}
const themeBootScript = `
(function(){try{
  var t=localStorage.getItem(${JSON.stringify(KEY)});
  var ok=${JSON.stringify([
    ...VALID
])};
  if(t&&ok.indexOf(t)>-1)document.documentElement.dataset.theme=t;
}catch(e){}})();
`;
}),
"[project]/lib/use-mobile.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MOBILE_QUERY",
    ()=>MOBILE_QUERY,
    "mobileBootScript",
    ()=>mobileBootScript,
    "useIsMobile",
    ()=>useIsMobile
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
'use client';
;
const MOBILE_QUERY = '((max-width: 760px) or (max-height: 520px)) and (pointer: coarse)';
const mobileBootScript = `
(function(){try{
  if (matchMedia(${JSON.stringify(MOBILE_QUERY)}).matches)
    document.documentElement.dataset.mobile = '1';
}catch(e){}})();
`;
function subscribe(onChange) {
    const mq = matchMedia(MOBILE_QUERY);
    mq.addEventListener('change', onChange);
    return ()=>mq.removeEventListener('change', onChange);
}
const getSnapshot = ()=>matchMedia(MOBILE_QUERY).matches;
function useIsMobile() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(subscribe, getSnapshot, ()=>false);
}
}),
"[project]/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
else {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    else {
        if ("TURBOPACK compile-time truthy", 1) {
            if ("TURBOPACK compile-time truthy", 1) {
                module.exports = __turbopack_context__.r("[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)");
            } else //TURBOPACK unreachable
            ;
        } else //TURBOPACK unreachable
        ;
    }
}
}),
"[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-ssr] (ecmascript)").vendored['react-ssr'].React;
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0r-siiz6kcx3e._.js.map