module.exports = [
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/node:stream [external] (node:stream, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[project]/app/api/opens/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST,
    "dynamic",
    ()=>dynamic
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$apps$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/apps.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ping$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/ping.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/store.ts [app-route] (ecmascript)");
;
;
;
;
const dynamic = 'force-dynamic';
/** Ids that are not dock cards but are still real, spawned cards worth counting. */ const SPAWNED = /^(project|job|shot|archive|game):[a-z0-9-]{1,40}$/;
const DOCK_IDS = new Set([
    ...__TURBOPACK__imported__module__$5b$project$5d2f$content$2f$apps$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["apps"],
    ...__TURBOPACK__imported__module__$5b$project$5d2f$content$2f$apps$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["externalApps"]
].map((a)=>a.id));
/** One person cannot contribute more than this many opens an hour. */ const MAX_BATCHES_PER_HOUR = 20;
const MAX_IDS = 30;
const MAX_HOST = 80;
const isCard = (id)=>DOCK_IDS.has(id) || SPAWNED.test(id);
/** A hostname, not a URL and not a path — this becomes a field name in a hash. */ const isHost = (h)=>h.length <= MAX_HOST && /^[a-z0-9.-]+\.[a-z]{2,}$/i.test(h);
async function POST(request) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ping$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isBotUA"])(request.headers.get('user-agent'))) return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        counted: false
    }, {
        status: 403
    });
    let body;
    try {
        body = await request.json();
    } catch  {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'bad json'
        }, {
            status: 400
        });
    }
    const { opens, ref } = body ?? {};
    const ids = Array.isArray(opens) ? [
        ...new Set(opens.filter((x)=>typeof x === 'string').filter(isCard))
    ].slice(0, MAX_IDS) : [];
    const host = typeof ref === 'string' && isHost(ref) ? ref.toLowerCase() : null;
    if (!ids.length && !host) return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        counted: false
    });
    const ip = (request.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'unknown';
    if (!await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["allow"])(`opens:${await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["bucketFor"])(ip)}`, MAX_BATCHES_PER_HOUR, 3600)) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            counted: false
        });
    }
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["recordOpens"])(ids, host);
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        counted: true
    });
}
}),
"[project]/content/apps.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$profile$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/profile.ts [app-route] (ecmascript)");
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
        href: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$profile$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["profile"].links.find((link)=>link.label === 'GitHub')?.href
    },
    {
        id: 'linkedin',
        label: 'LinkedIn',
        icon: 'linkedin',
        colour: '#E8E6DE',
        tint: '#F4F2EA',
        width: 0,
        rotate: 0,
        href: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$profile$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["profile"].links.find((link)=>link.label === 'LinkedIn')?.href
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
"[project]/content/data/experience.json.[json].mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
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
"[project]/content/data/profile.json.[json].mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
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
"[project]/content/experience.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "awards",
    ()=>awards,
    "education",
    ()=>education,
    "jobs",
    ()=>jobs
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$data$2f$experience$2e$json$2e5b$json$5d2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/data/experience.json.[json].mjs [app-route] (ecmascript)");
;
/*
 * The data lives in `content/data/experience.json` — edit it at /edit, or by hand. Field help is in
 * `content/schema/index.ts`. This file only gives it a type.
 *
 * The cast goes through `unknown` on purpose: the type is declared here, never inferred from
 * the JSON's current contents — or a valid edit (emptying a list) would change the type and fail
 * the build. `validateSet` checks the data against the schema at build time instead.
 */ const data = __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$data$2f$experience$2e$json$2e5b$json$5d2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"];
const jobs = data.jobs;
const education = data.education;
const awards = data.awards;
}),
"[project]/content/profile.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "headlineStats",
    ()=>headlineStats,
    "profile",
    ()=>profile
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$data$2f$profile$2e$json$2e5b$json$5d2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/data/profile.json.[json].mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$experience$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/experience.ts [app-route] (ecmascript)");
;
;
const data = __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$data$2f$profile$2e$json$2e5b$json$5d2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"];
const profile = data.profile;
/**
 * Numbers computed from the content rather than typed, so they cannot fall out of step with it.
 * A stat in the JSON with `"derived": "wins"` becomes the number of awards.
 */ const DERIVED = {
    wins: ()=>String(__TURBOPACK__imported__module__$5b$project$5d2f$content$2f$experience$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["awards"].length)
};
const headlineStats = data.headlineStats.map((s)=>({
        value: s.derived ? DERIVED[s.derived]?.() ?? '' : s.value ?? '',
        label: s.label
    }));
}),
"[project]/lib/ping.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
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
}),
"[project]/lib/store.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * The only place that talks to shared storage.
 *
 * SERVER ONLY. It reads `process.env` for credentials, so it must never reach a client bundle —
 * import it from route handlers under `app/api/` and nowhere else. (There is no `server-only`
 * guard package here on purpose: that would be a runtime dependency, and this file is the one
 * thing standing between the project and its "Next and React only" rule.)
 *
 * Everything the canvas persists across visitors — the notes wall, the typing leaderboard, the
 * deep-space find counter, the visitor stats — goes through here, so swapping the backend is a
 * one-file change.
 *
 * Backed by Upstash Redis over its REST API, called with plain `fetch`. That is deliberate:
 * CLAUDE.md holds this project to "no runtime dependencies beyond Next and React", and a Redis
 * SDK would be the first break. REST costs us nothing here — every operation is one round trip.
 *
 * With no credentials configured it falls back to an in-memory store and warns once. That keeps
 * `next build` and local dev working with no secrets, which matters because this is deployed
 * from a repo that has none checked in.
 */ __turbopack_context__.s([
    "VISITOR_DAYS",
    ()=>VISITOR_DAYS,
    "addNote",
    ()=>addNote,
    "addScore",
    ()=>addScore,
    "allow",
    ()=>allow,
    "bucketFor",
    ()=>bucketFor,
    "bumpFound",
    ()=>bumpFound,
    "getEvents",
    ()=>getEvents,
    "getFound",
    ()=>getFound,
    "getOpens",
    ()=>getOpens,
    "getOpensVsVisits",
    ()=>getOpensVsVisits,
    "getPingDiag",
    ()=>getPingDiag,
    "getVisitors",
    ()=>getVisitors,
    "listNotes",
    ()=>listNotes,
    "noteEventRejected",
    ()=>noteEventRejected,
    "noteRejected",
    ()=>noteRejected,
    "recordEvents",
    ()=>recordEvents,
    "recordOpens",
    ()=>recordOpens,
    "recordVisit",
    ()=>recordVisit,
    "storeIsLive",
    ()=>storeIsLive,
    "topScores",
    ()=>topScores,
    "visitorId",
    ()=>visitorId
]);
const URL_ = process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN;
const live = Boolean(URL_ && TOKEN);
/* ---------------------------------------------------------------- keys */ const K = {
    notes: 'canvas:notes',
    notesHidden: 'canvas:notes:hidden',
    scores: (game)=>`canvas:scores:${game}`,
    found: 'canvas:found',
    rate: (bucket)=>`canvas:rl:${bucket}`
};
/** Notes kept in Redis. Older ones fall off the end rather than growing without bound. */ const NOTE_CAP = 500;
/* ------------------------------------------------------- upstash transport */ let warned = false;
function fallbackWarning() {
    if (warned) return;
    warned = true;
    console.warn('[store] UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN are not set. ' + 'Using an in-memory store: notes and scores will not persist and are not shared between ' + 'visitors or between server instances. Set both to enable real storage.');
}
/**
 * One Redis command. Upstash takes the command as a JSON array and answers `{ result }`.
 *
 * Failures return null rather than throwing: a dead cache should degrade the notes wall to an
 * empty list, not 500 the card.
 */ async function cmd(args) {
    if (!live) return null;
    try {
        const res = await fetch(URL_, {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${TOKEN}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(args),
            cache: 'no-store'
        });
        if (!res.ok) {
            console.warn(`[store] ${args[0]} failed: ${res.status}`);
            return null;
        }
        const json = await res.json();
        return json.result;
    } catch (err) {
        console.warn(`[store] ${args[0]} threw:`, err);
        return null;
    }
}
/**
 * Several commands, one round trip.
 *
 * Upstash's `/pipeline` endpoint takes an array of command arrays and answers an array of
 * `{ result }` in the same order. Recording a visit touches six keys and reading the card's
 * stats touches nineteen — as individual `cmd()` calls that would be nineteen HTTPS handshakes
 * on a route that runs on every page load.
 *
 * A single command inside the pipeline can fail while the rest succeed, so entries come back as
 * `{ error }` in that position; those become null rather than taking the whole batch down.
 */ async function pipe(cmds) {
    if (!live || !cmds.length) return null;
    try {
        const res = await fetch(`${URL_.replace(/\/+$/, '')}/pipeline`, {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${TOKEN}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(cmds),
            cache: 'no-store'
        });
        if (!res.ok) {
            console.warn(`[store] pipeline failed: ${res.status}`);
            return null;
        }
        const json = await res.json();
        if (!Array.isArray(json)) return null;
        return json.map((entry)=>'result' in entry ? entry.result : null);
    } catch (err) {
        console.warn('[store] pipeline threw:', err);
        return null;
    }
}
/* ------------------------------------------------------- in-memory fallback */ const mem = {
    notes: [],
    scores: new Map(),
    found: 0,
    rate: new Map(),
    vis: {
        /** A real Set here, not a HyperLogLog: exact is easy when it only has to last one process. */ ids: new Set(),
        day: new Map(),
        views: 0,
        online: new Map(),
        geo: new Map(),
        since: 0,
        diag: new Map(),
        viewDay: new Map(),
        gateSince: 0
    },
    opens: new Map(),
    openDay: new Map(),
    refs: new Map(),
    ev: new Map(),
    evDay: new Map(),
    evOpen: new Map()
};
/** `map[key] += by`, for the in-memory fallback's counters. */ function bump(map, key, by = 1) {
    map.set(key, (map.get(key) ?? 0) + by);
}
/** The day's inner map in one of the in-memory fallback's per-day tables. */ function dayMap(table, day) {
    let m = table.get(day);
    if (!m) {
        m = new Map();
        table.set(day, m);
    }
    return m;
}
async function listNotes(limit = 60) {
    if (!live) {
        fallbackWarning();
        return mem.notes.slice(0, limit);
    }
    const [raw, hidden] = await Promise.all([
        cmd([
            'LRANGE',
            K.notes,
            0,
            limit - 1
        ]),
        cmd([
            'SMEMBERS',
            K.notesHidden
        ])
    ]);
    if (!raw) return [];
    const blocked = new Set(hidden ?? []);
    const out = [];
    for (const s of raw){
        try {
            const n = JSON.parse(s);
            if (!blocked.has(n.id)) out.push(n);
        } catch  {
        // a malformed entry is skipped rather than taking the whole wall down
        }
    }
    return out;
}
async function addNote(note) {
    if (!live) {
        fallbackWarning();
        mem.notes.unshift(note);
        mem.notes.length = Math.min(mem.notes.length, NOTE_CAP);
        return;
    }
    await cmd([
        'LPUSH',
        K.notes,
        JSON.stringify(note)
    ]);
    await cmd([
        'LTRIM',
        K.notes,
        0,
        NOTE_CAP - 1
    ]);
}
async function topScores(game, limit = 5) {
    if (!live) {
        fallbackWarning();
        return [
            ...mem.scores.get(game)?.values() ?? []
        ].sort((a, b)=>b.value - a.value).slice(0, limit);
    }
    /*
   * Over-fetch, then collapse to one row per player.
   *
   * Members used to be `{name, at}` JSON, which made every attempt its own member and quietly
   * broke the one-row-per-player rule this board is supposed to enforce — the same person could
   * hold three of the top five. New writes key on the name alone, but rows written under the old
   * format are still in Redis, so the read handles both and keeps only each player's best.
   * `ZRANGE ... REV` is already sorted, so the first row seen for a name is that name's best.
   */ const raw = await cmd([
        'ZRANGE',
        K.scores(game),
        0,
        limit * 4 - 1,
        'REV',
        'WITHSCORES'
    ]);
    if (!raw) return [];
    const out = [];
    const seen = new Set();
    for(let i = 0; i < raw.length && out.length < limit; i += 2){
        const name = memberName(raw[i]);
        if (!name || seen.has(name)) continue;
        seen.add(name);
        out.push({
            name,
            value: Number(raw[i + 1])
        });
    }
    return out;
}
/** A member is a bare player name now, and was `{name, at}` JSON before. Accept either. */ function memberName(member) {
    try {
        const meta = JSON.parse(member);
        if (meta && typeof meta === 'object' && typeof meta.name === 'string') {
            return meta.name;
        }
    } catch  {
    /* not JSON, so it is already a plain name */ }
    return member;
}
async function addScore(game, score) {
    if (!live) {
        fallbackWarning();
        const board = mem.scores.get(game) ?? new Map();
        const prev = board.get(score.name);
        if (!prev || score.value > prev.value) board.set(score.name, score);
        mem.scores.set(game, board);
        return;
    }
    await cmd([
        'ZADD',
        K.scores(game),
        'GT',
        'CH',
        score.value,
        score.name
    ]);
}
async function getFound() {
    if (!live) {
        fallbackWarning();
        return mem.found;
    }
    return Number(await cmd([
        'GET',
        K.found
    ]) ?? 0);
}
async function bumpFound() {
    if (!live) {
        fallbackWarning();
        return ++mem.found;
    }
    return Number(await cmd([
        'INCR',
        K.found
    ]) ?? 0);
}
/* --------------------------------------------------------------- visitors */ /**
 * Visitor counting.
 *
 * Uniques live in a HyperLogLog rather than a set. That answers "how many distinct people" in a
 * fixed ~12KB no matter how much traffic arrives, and — the part that actually matters — it is
 * not reversible: the structure holds register maxima, not members, so there is nothing in here
 * to walk back to a person. The price is roughly 0.8% error on the count, which is well under
 * what anyone reading a portfolio card would notice.
 *
 * The visitor id is a truncated SHA-256 of address plus user agent, computed per request and
 * never stored on its own. No cookie is set anywhere on this site, and the raw address never
 * leaves the request handler.
 */ /** Someone counts as "here now" for this long after their last page load. */ const ONLINE_SEC = 300;
const VISITOR_DAYS = 14;
/** Daily keys outlive the chart window by a margin and then expire themselves. */ const DAY_TTL_SEC = (VISITOR_DAYS + 7) * 86_400;
/** Countries shown on the card, most visitors first. */ const GEO_LIMIT = 8;
/**
 * Preview deploys and `npm run dev` share this Redis with production, so they get their own
 * namespace. Without it every local reload would inflate the number on the live site, and the
 * first thing you would do after shipping this is stop trusting it.
 */ const VNS = process.env.VERCEL_ENV === 'production' ? 'canvas:vis' : 'canvas:vis:dev';
const V = {
    uniq: `${VNS}:uniq`,
    day: (d)=>`${VNS}:day:${d}`,
    views: `${VNS}:views`,
    online: `${VNS}:online`,
    geo: `${VNS}:geo`,
    since: `${VNS}:since`,
    diag: `${VNS}:diag`,
    /** Admitted page loads per day. Added with the shared gate, so older days have none. */ viewDay: (d)=>`${VNS}:views:${d}`,
    /** Epoch ms when the shared admission gate first counted anything (SET NX). */ gateSince: `${VNS}:gate:since`
};
const NO_VISITORS = {
    unique: 0,
    views: 0,
    online: 0,
    daily: Array(VISITOR_DAYS).fill(0),
    days: chartDays(),
    countries: [],
    countryCount: 0,
    since: null,
    live
};
/** UTC day stamp, `YYYY-MM-DD`. UTC so the series does not shift when the server region does. */ function utcDay(offsetDays = 0) {
    return new Date(Date.now() + offsetDays * 86_400_000).toISOString().slice(0, 10);
}
/** The `VISITOR_DAYS` day stamps the chart covers, oldest first, ending today. */ function chartDays() {
    return Array.from({
        length: VISITOR_DAYS
    }, (_, i)=>utcDay(i - (VISITOR_DAYS - 1)));
}
async function visitorId(ip, ua) {
    const data = new TextEncoder().encode(`canvas:visitor:${ip}:${ua}`);
    const digest = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(digest).slice(0, 12)).map((b)=>b.toString(16).padStart(2, '0')).join('');
}
async function recordVisit(id, country, buckets = []) {
    const now = Date.now();
    const today = utcDay();
    if (!live) {
        fallbackWarning();
        for (const b of buckets)mem.vis.diag.set(b, (mem.vis.diag.get(b) ?? 0) + 1);
        const fresh = !mem.vis.ids.has(id);
        mem.vis.ids.add(id);
        let day = mem.vis.day.get(today);
        if (!day) {
            day = new Set();
            mem.vis.day.set(today, day);
        }
        day.add(id);
        mem.vis.views += 1;
        bump(mem.vis.viewDay, today);
        if (!mem.vis.gateSince) mem.vis.gateSince = now;
        mem.vis.online.set(id, now);
        if (!mem.vis.since) mem.vis.since = now;
        if (fresh && country) mem.vis.geo.set(country, (mem.vis.geo.get(country) ?? 0) + 1);
        return;
    }
    const out = await pipe([
        [
            'PFADD',
            V.uniq,
            id
        ],
        [
            'PFADD',
            V.day(today),
            id
        ],
        [
            'EXPIRE',
            V.day(today),
            DAY_TTL_SEC
        ],
        [
            'INCR',
            V.views
        ],
        [
            'INCR',
            V.viewDay(today)
        ],
        [
            'EXPIRE',
            V.viewDay(today),
            DAY_TTL_SEC
        ],
        [
            'SET',
            V.gateSince,
            now,
            'NX'
        ],
        [
            'ZADD',
            V.online,
            now,
            id
        ],
        // sweep the window on every write, so nothing else has to own expiring it
        [
            'ZREMRANGEBYSCORE',
            V.online,
            '-inf',
            now - ONLINE_SEC * 1000
        ],
        [
            'EXPIRE',
            V.online,
            ONLINE_SEC * 3
        ],
        [
            'SET',
            V.since,
            now,
            'NX'
        ],
        ...buckets.map((b)=>[
                'HINCRBY',
                V.diag,
                b,
                1
            ])
    ]);
    /*
   * Country is counted per PERSON, not per page load, so it can only be bumped once the PFADD
   * above reports it actually added something — and that answer arrives one round trip later.
   * The cost is a second call on a visitor's first-ever page load, and nothing on any load after
   * it. Counting it inline instead would quietly turn this row into a view count wearing a
   * visitor count's label.
   */ if (country && out?.[0] === 1) await cmd([
        'HINCRBY',
        V.geo,
        country,
        1
    ]);
}
/** Upstash answers HGETALL as a flat `[field, value, ...]` array; older responses use an object. */ function readHash(raw) {
    if (!raw) return {};
    if (Array.isArray(raw)) {
        const out = {};
        for(let i = 0; i + 1 < raw.length; i += 2)out[String(raw[i])] = String(raw[i + 1]);
        return out;
    }
    if (typeof raw === 'object') return raw;
    return {};
}
function rankGeo(counts) {
    const all = Object.entries(counts).map(([code, n])=>({
            code,
            n
        })).filter((c)=>c.n > 0).sort((a, b)=>b.n - a.n || a.code.localeCompare(b.code));
    return {
        countries: all.slice(0, GEO_LIMIT),
        countryCount: all.length
    };
}
async function getVisitors() {
    const now = Date.now();
    const days = chartDays();
    if (!live) {
        fallbackWarning();
        return {
            ...NO_VISITORS,
            unique: mem.vis.ids.size,
            views: mem.vis.views,
            online: [
                ...mem.vis.online.values()
            ].filter((t)=>t > now - ONLINE_SEC * 1000).length,
            daily: days.map((d)=>mem.vis.day.get(d)?.size ?? 0),
            days,
            ...rankGeo(Object.fromEntries(mem.vis.geo)),
            since: mem.vis.since || null
        };
    }
    const out = await pipe([
        [
            'PFCOUNT',
            V.uniq
        ],
        [
            'GET',
            V.views
        ],
        [
            'ZCOUNT',
            V.online,
            now - ONLINE_SEC * 1000,
            '+inf'
        ],
        [
            'HGETALL',
            V.geo
        ],
        [
            'GET',
            V.since
        ],
        ...days.map((d)=>[
                'PFCOUNT',
                V.day(d)
            ])
    ]);
    if (!out) return NO_VISITORS;
    const [unique, views, online, geo, since, ...daily] = out;
    const counts = {};
    for (const [code, n] of Object.entries(readHash(geo)))counts[code] = Number(n) || 0;
    return {
        unique: Number(unique) || 0,
        views: Number(views) || 0,
        online: Number(online) || 0,
        // pad defensively: a short pipeline answer must not shorten the chart and shift its axis
        daily: days.map((_, i)=>Number(daily[i]) || 0),
        days,
        ...rankGeo(counts),
        since: Number(since) || null,
        live: true
    };
}
const NO_DIAG = {
    rejected: [],
    via: [],
    input: [],
    width: [],
    focus: []
};
async function noteRejected(reason) {
    const field = `rej:${reason}`;
    if (!live) {
        fallbackWarning();
        mem.vis.diag.set(field, (mem.vis.diag.get(field) ?? 0) + 1);
        return;
    }
    await cmd([
        'HINCRBY',
        V.diag,
        field,
        1
    ]);
}
const INPUT_BANDS = [
    '<1s',
    '1-3s',
    '3-10s',
    '10s+'
];
function groupDiag(counts) {
    const pick = (prefix)=>Object.entries(counts).filter(([k, n])=>k.startsWith(prefix) && n > 0).map(([k, n])=>({
                k: k.slice(prefix.length),
                n
            }));
    const bySize = (rows)=>rows.sort((a, b)=>b.n - a.n || a.k.localeCompare(b.k));
    return {
        rejected: bySize(pick('rej:')),
        via: bySize(pick('via:')),
        input: pick('input:').sort((a, b)=>INPUT_BANDS.indexOf(a.k) - INPUT_BANDS.indexOf(b.k)),
        width: pick('width:').sort((a, b)=>Number(a.k) - Number(b.k)),
        focus: bySize(pick('focus:'))
    };
}
async function getPingDiag() {
    if (!live) {
        fallbackWarning();
        return groupDiag(Object.fromEntries(mem.vis.diag));
    }
    const raw = await cmd([
        'HGETALL',
        V.diag
    ]);
    if (!raw) return NO_DIAG;
    const counts = {};
    for (const [k, n] of Object.entries(readHash(raw)))counts[k] = Number(n) || 0;
    return groupDiag(counts);
}
/* ----------------------------------------------------------- card opens */ /**
 * Which cards people actually open.
 *
 * The Visitors card answers "how many people"; this answers "and what did they look at", which
 * is the question that changes what goes on the site. It is deliberately not public: a project
 * nobody opens is useful to know and embarrassing to publish.
 *
 * A plain hash of counters — no per-visitor rows, so this cannot be turned into a session
 * replay even by whoever holds the token. It says a card was opened N times, and nothing about
 * who or in what order.
 */ const C = {
    opens: `${VNS}:opens`,
    openDay: (d)=>`${VNS}:opens:${d}`,
    referrers: `${VNS}:refs`
};
/** Cards opened per day are kept for a fortnight; the all-time hash never expires. */ const OPEN_DAY_TTL_SEC = 14 * 86_400;
const NO_OPENS = {
    cards: [],
    referrers: [],
    total: 0
};
async function recordOpens(ids, referrer) {
    if (!ids.length && !referrer) return;
    const today = utcDay();
    if (!live) {
        fallbackWarning();
        for (const id of ids){
            bump(mem.opens, id);
            bump(dayMap(mem.openDay, today), id);
        }
        if (referrer) bump(mem.refs, referrer);
        if (!mem.vis.gateSince) mem.vis.gateSince = Date.now();
        return;
    }
    const cmds = [
        [
            'SET',
            V.gateSince,
            Date.now(),
            'NX'
        ]
    ];
    for (const id of ids){
        cmds.push([
            'HINCRBY',
            C.opens,
            id,
            1
        ]);
        cmds.push([
            'HINCRBY',
            C.openDay(today),
            id,
            1
        ]);
    }
    if (ids.length) cmds.push([
        'EXPIRE',
        C.openDay(today),
        OPEN_DAY_TTL_SEC
    ]);
    if (referrer) cmds.push([
        'HINCRBY',
        C.referrers,
        referrer,
        1
    ]);
    await pipe(cmds);
}
async function getOpens() {
    if (!live) {
        fallbackWarning();
        const cards = [
            ...mem.opens.entries()
        ].map(([id, n])=>({
                id,
                n
            })).sort((a, b)=>b.n - a.n);
        return {
            cards,
            referrers: [
                ...mem.refs.entries()
            ].map(([host, n])=>({
                    host,
                    n
                })).sort((a, b)=>b.n - a.n),
            total: cards.reduce((t, c)=>t + c.n, 0)
        };
    }
    const out = await pipe([
        [
            'HGETALL',
            C.opens
        ],
        [
            'HGETALL',
            C.referrers
        ]
    ]);
    if (!out) return NO_OPENS;
    const cards = Object.entries(readHash(out[0])).map(([id, n])=>({
            id,
            n: Number(n) || 0
        })).sort((a, b)=>b.n - a.n);
    const referrers = Object.entries(readHash(out[1])).map(([host, n])=>({
            host,
            n: Number(n) || 0
        })).sort((a, b)=>b.n - a.n);
    return {
        cards,
        referrers,
        total: cards.reduce((t, c)=>t + c.n, 0)
    };
}
async function getOpensVsVisits() {
    const days = chartDays();
    if (!live) {
        fallbackWarning();
        return {
            days: days.map((day)=>({
                    day,
                    visits: mem.vis.viewDay.get(day) ?? null,
                    visitors: mem.vis.day.get(day)?.size ?? 0,
                    opens: [
                        ...mem.openDay.get(day)?.values() ?? []
                    ].reduce((t, n)=>t + n, 0)
                })),
            gateSince: mem.vis.gateSince || null
        };
    }
    const out = await pipe([
        [
            'GET',
            V.gateSince
        ],
        ...days.flatMap((d)=>[
                [
                    'GET',
                    V.viewDay(d)
                ],
                [
                    'PFCOUNT',
                    V.day(d)
                ],
                [
                    'HVALS',
                    C.openDay(d)
                ]
            ])
    ]);
    if (!out) return {
        days: days.map((day)=>({
                day,
                visits: null,
                visitors: 0,
                opens: 0
            })),
        gateSince: null
    };
    const [since, ...rest] = out;
    return {
        days: days.map((day, i)=>{
            const [v, u, o] = rest.slice(i * 3, i * 3 + 3);
            return {
                day,
                visits: v === null || v === undefined ? null : Number(v) || 0,
                visitors: Number(u) || 0,
                opens: Array.isArray(o) ? o.reduce((t, n)=>t + (Number(n) || 0), 0) : 0
            };
        }),
        gateSince: Number(since) || null
    };
}
/* ---------------------------------------------------------------- events */ /**
 * Analytics events (`lib/events.ts`), as plain counters.
 *
 * Three hashes, none holding a row per event or anything about who sent it:
 *   - `ev`, all time: each event's name, each closed-set prop as `name.prop:value`, and why
 *     `/api/events` turned requests away (`rej:<reason>`);
 *   - `ev:<day>`, the same counts for one day, kept for the chart window;
 *   - `ev:open:<day>`, the open-ended values (`name|path`, `lead_use.lead|id`), one day each,
 *     expiring, and capped at `OPEN_FIELD_CAP` fields a day. Paths are shape-checked but not
 *     checked against real routes, so the cap and the expiry are what keep forged ones from
 *     growing it: a flood can fill one day's hash, and that day ages out on its own.
 */ const E = {
    all: `${VNS}:ev`,
    day: (d)=>`${VNS}:ev:${d}`,
    open: (d)=>`${VNS}:ev:open:${d}`
};
const OPEN_FIELD_CAP = 2000;
async function noteEventRejected(reason) {
    const field = `rej:${reason}`;
    if (!live) {
        fallbackWarning();
        bump(mem.ev, field);
        return;
    }
    await cmd([
        'HINCRBY',
        E.all,
        field,
        1
    ]);
}
async function recordEvents(counts, open) {
    if (!counts.length) return;
    const today = utcDay();
    const tally = (fields)=>{
        const m = new Map();
        for (const f of fields)bump(m, f);
        return m;
    };
    const c = tally(counts);
    const o = tally(open);
    if (!live) {
        fallbackWarning();
        for (const [f, n] of c){
            bump(mem.ev, f, n);
            bump(dayMap(mem.evDay, today), f, n);
        }
        const om = dayMap(mem.evOpen, today);
        for (const [f, n] of o)if (om.has(f) || om.size < OPEN_FIELD_CAP) bump(om, f, n);
        if (!mem.vis.gateSince) mem.vis.gateSince = Date.now();
        return;
    }
    const out = await pipe([
        ...[
            ...c
        ].flatMap(([f, n])=>[
                [
                    'HINCRBY',
                    E.all,
                    f,
                    n
                ],
                [
                    'HINCRBY',
                    E.day(today),
                    f,
                    n
                ]
            ]),
        [
            'EXPIRE',
            E.day(today),
            DAY_TTL_SEC
        ],
        [
            'SET',
            V.gateSince,
            Date.now(),
            'NX'
        ],
        [
            'HLEN',
            E.open(today)
        ]
    ]);
    if (!o.size) return;
    // the cap is checked a round trip before the write, so it can overshoot by one batch: fine
    const held = Number(out?.[out.length - 1]) || 0;
    if (held >= OPEN_FIELD_CAP) return;
    await pipe([
        ...[
            ...o
        ].map(([f, n])=>[
                'HINCRBY',
                E.open(today),
                f,
                n
            ]),
        [
            'EXPIRE',
            E.open(today),
            DAY_TTL_SEC
        ]
    ]);
}
async function getEvents(names) {
    const days = chartDays();
    let all = {};
    const perDay = [];
    const openDays = [];
    const nums = (h)=>{
        const r = {};
        if (!h) return r;
        for (const [k, v] of h instanceof Map ? h : Object.entries(h))r[k] = Number(v) || 0;
        return r;
    };
    if (!live) {
        fallbackWarning();
        all = nums(mem.ev);
        for (const d of days){
            perDay.push(nums(mem.evDay.get(d)));
            openDays.push(nums(mem.evOpen.get(d)));
        }
    } else {
        const out = await pipe([
            [
                'HGETALL',
                E.all
            ],
            ...days.flatMap((d)=>[
                    [
                        'HGETALL',
                        E.day(d)
                    ],
                    [
                        'HGETALL',
                        E.open(d)
                    ]
                ])
        ]);
        if (out) {
            all = nums(readHash(out[0]));
            days.forEach((_, i)=>{
                perDay.push(nums(readHash(out[1 + i * 2])));
                openDays.push(nums(readHash(out[2 + i * 2])));
            });
        }
    }
    const sum = (rows, k)=>rows.reduce((t, r)=>t + (r[k] ?? 0), 0);
    const bySize = (rows)=>rows.sort((a, b)=>b.n - a.n || a.k.localeCompare(b.k));
    const props = new Map();
    const rejected = [];
    for (const [field, n] of Object.entries(all)){
        if (n <= 0) continue;
        if (field.startsWith('rej:')) {
            rejected.push({
                k: field.slice(4),
                n
            });
            continue;
        }
        const m = field.match(/^([a-z_]+\.[a-z]+):(.+)$/);
        if (!m) continue;
        const rows = props.get(m[1]) ?? [];
        rows.push({
            k: m[2],
            n
        });
        props.set(m[1], rows);
    }
    const open = new Map();
    for (const d of openDays)for (const [k, n] of Object.entries(d))bump(open, k, n);
    return {
        names: names.map((name)=>({
                name,
                today: perDay[perDay.length - 1]?.[name] ?? 0,
                days: sum(perDay, name),
                all: all[name] ?? 0
            })),
        props: [
            ...props
        ].sort(([a], [b])=>a.localeCompare(b)).map(([key, rows])=>({
                key,
                rows: bySize(rows)
            })),
        open: bySize([
            ...open
        ].map(([k, n])=>({
                k,
                n
            }))).filter((r)=>r.n > 0),
        rejected: bySize(rejected)
    };
}
async function allow(bucket, max = 3, windowSec = 60) {
    if (!live) {
        fallbackWarning();
        const now = Date.now();
        const hit = mem.rate.get(bucket);
        if (!hit || hit.until < now) {
            mem.rate.set(bucket, {
                n: 1,
                until: now + windowSec * 1000
            });
            return true;
        }
        hit.n += 1;
        return hit.n <= max;
    }
    const key = K.rate(bucket);
    const n = await cmd([
        'INCR',
        key
    ]);
    if (n === null) return true // storage is down; don't lock the wall shut
    ;
    if (n === 1) await cmd([
        'EXPIRE',
        key,
        windowSec
    ]);
    return n <= max;
}
async function bucketFor(ip) {
    const data = new TextEncoder().encode(`canvas:${ip}`);
    const digest = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(digest).slice(0, 8)).map((b)=>b.toString(16).padStart(2, '0')).join('');
}
const storeIsLive = live;
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__1sk5voh8_0plf._.js.map