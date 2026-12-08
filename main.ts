// Entry for make.fun "Quote the Launch: Most Engaging Post Wins".
// The post on X is the entry: this program only hands its address to the
// grader by copying POST.json from the repository root to /output.
// The house reads the post's likes, reposts and quotes itself through
// FxTwitter; nothing this program writes about the post is scored.
//
// Run locally:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });

const source = join(botDir, 'POST.json');
const target = join(outDir, 'POST.json');

// Read it first and confirm it names a post before handing it over:
// a POST.json that is not JSON, or names no url, is refused by the gate,
// so fail loudly here instead of copying a file the grader cannot use.
let post: unknown;
try {
  post = JSON.parse(readFileSync(source, 'utf8'));
} catch (error) {
  console.error(`POST.json at ${source} does not parse: ${(error as Error).message}`);
  process.exit(1);
}
if (typeof post !== 'object' || post === null || typeof (post as { url?: unknown }).url !== 'string' || !(post as { url: string }).url) {
  console.error(`POST.json at ${source} names no post url`);
  process.exit(1);
}

try {
  copyFileSync(source, target);
} catch (error) {
  console.error(`Could not copy ${source} to ${target}: ${(error as Error).message}`);
  process.exit(1);
}

console.log(`Copied ${source} to ${target}`);
