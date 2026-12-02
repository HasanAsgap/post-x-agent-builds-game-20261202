// Entry for the make.fun "agent builds a game from one prompt" bounty
// (post-x-the-agent-builds-a-game-from-20261202-0800).
//
// The house runs this program and then reads POST.json out of the output
// directory to find the X post that carries the video. All this program
// does is carry that file over: it reads POST.json from the bot
// directory, checks that it is valid JSON holding an https URL, and
// writes the exact same bytes into the output directory.
//
// Node 22, standard library only. Run it with:
//   MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

const sourcePath = join(BOT_DIR, "POST.json");
if (!existsSync(sourcePath)) {
  fail(`POST.json not found in bot directory ${BOT_DIR}`);
}

let raw: Buffer;
try {
  raw = readFileSync(sourcePath);
} catch (err) {
  fail(`could not read ${sourcePath}: ${(err as Error).message}`);
}

let data: unknown;
try {
  data = JSON.parse(raw.toString("utf8"));
} catch {
  fail(`POST.json in ${BOT_DIR} is not valid JSON`);
}

// The house only follows a real post link, so a missing url or one that
// is not an https link is a hard failure, not something to guess around.
const url = (data as { url?: unknown } | null)?.url;
if (typeof url !== "string" || !url.startsWith("https://")) {
  fail(`POST.json must contain a "url" field that is an https:// link to the X post`);
}

try {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, "POST.json"), raw);
} catch (err) {
  fail(`could not write POST.json to ${OUTPUT_DIR}: ${(err as Error).message}`);
}

console.log(`main.ts: copied POST.json from ${BOT_DIR} to ${OUTPUT_DIR}`);
