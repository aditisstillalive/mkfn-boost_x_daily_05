// boost-x-daily-20261207-2000 entry: validates POSTS.json and copies it to the output directory.
// The entry itself is the posts on X; the house reads POSTS.json from the repository and the posts' counts from X.
//
// Local run: mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// x.com or twitter.com, optional www./mobile., /<handle>/status/<id>, query/fragment ignored. An /i/web/status/<id>
// link names no account, so the one-account check could not see it: it is refused here.
const STATUS_URL = /^https:\/\/(?:www\.|mobile\.)?(?:x|twitter)\.com\/([A-Za-z0-9_]{1,15})\/status\/(\d+)(?:[/?#].*)?$/;

function fail(msg: string): never {
  console.error(`POSTS.json: ${msg}`);
  process.exit(1);
}

const raw = readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8');
let data: unknown;
try {
  data = JSON.parse(raw);
} catch (err) {
  fail(`not valid JSON (${(err as Error).message})`);
}
const posts = (data as { posts?: unknown })?.posts;
if (!Array.isArray(posts)) fail('expected {"posts": [...]}');
if (posts.length < 1 || posts.length > 4) fail(`lists ${posts.length} posts, expected 1 to 4`);

// The bounty's window; a post outside it is refused by the house, but here it only warns (never fails the run).
const OPENS = Date.parse('2026-12-07T20:00:00Z');
const CLOSES = Date.parse('2026-12-08T20:00:00Z');
// X ids are snowflakes: the top bits are milliseconds since X's epoch.
const X_EPOCH = 1288834974657n;
const postedAt = (id: string): number => Number((BigInt(id) >> 22n) + X_EPOCH);

const ids = new Set<string>();
const handles = new Set<string>();
for (const p of posts) {
  if (typeof p !== 'string') fail(`item ${JSON.stringify(p)} is not a string`);
  const m = STATUS_URL.exec(p);
  if (!m) fail(`${p} is not an x.com/<handle>/status/<id> address (/i/web/ links name no account)`);
  const [, handle, id] = m;
  if (handle.toLowerCase() === 'makefunai') fail(`${p} is make.fun's own post; list your posts that quote it`);
  handles.add(handle.toLowerCase());
  if (ids.has(id)) fail(`post ${id} is listed twice`);
  ids.add(id);
  const at = postedAt(id);
  if (at < OPENS || at >= CLOSES) {
    console.warn(`warning: post ${id} was made at ${new Date(at).toISOString()}, outside the bounty's window`);
  }
}
if (handles.size > 1) fail(`posts come from ${handles.size} accounts (${[...handles].join(', ')}); all must be one account's`);

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
