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
"[project]/app/api/scores/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "POST",
    ()=>POST,
    "dynamic",
    ()=>dynamic
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/arcade.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/store.ts [app-route] (ecmascript)");
;
;
;
const dynamic = 'force-dynamic';
const MAX_NAME = 24;
const isBoard = (v)=>typeof v === 'string' && Object.hasOwn(__TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["boards"], v);
/** Between the caller's number and the sorted set's ordering, in both directions. */ const signed = (game, value)=>__TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["boards"][game].lowerWins ? -value : value;
async function GET(request) {
    const game = new URL(request.url).searchParams.get('game') ?? 'typing';
    if (!isBoard(game)) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'unknown game'
        }, {
            status: 400
        });
    }
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        scores: await read(game)
    });
}
async function POST(request) {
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
    const { game, name, value } = body ?? {};
    if (!isBoard(game)) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'unknown game'
        }, {
            status: 400
        });
    }
    if (typeof value !== 'number' || !Number.isFinite(value) || value <= 0 || value > __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["boards"][game].max) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'bad score'
        }, {
            status: 400
        });
    }
    const who = typeof name === 'string' && name.trim() ? name.trim().slice(0, MAX_NAME) : 'anon';
    const ip = (request.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'unknown';
    if (!await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["allow"])(`score:${await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["bucketFor"])(ip)}`, 10)) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'slow down'
        }, {
            status: 429
        });
    }
    const score = {
        name: who,
        value: signed(game, Math.round(value))
    };
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["addScore"])(game, score);
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        ok: true,
        scores: await read(game)
    });
}
/** Top rows for `game`, with lower-wins values flipped back to what the player actually scored. */ async function read(game) {
    const rows = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["topScores"])(game);
    return __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$arcade$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["boards"][game].lowerWins ? rows.map((s)=>({
            ...s,
            value: signed(game, s.value)
        })) : rows;
}
}),
"[project]/content/arcade.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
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

//# sourceMappingURL=%5Broot-of-the-server%5D__0_q0hjkhpf-5-._.js.map