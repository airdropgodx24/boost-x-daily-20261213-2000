// Four Quotes, Four Builders — boost-x-daily-20261213-2000 entry program.
// The scored work is the four public quote posts named in POSTS.json.
// This program only hands that list to the grader, byte for byte,
// so two runs always produce identical output.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const sourcePath = join(botDir, "POSTS.json");
const raw = readFileSync(sourcePath, "utf8");
const parsed: unknown = JSON.parse(raw);

if (
  typeof parsed !== "object" ||
  parsed === null ||
  !Array.isArray((parsed as { posts?: unknown }).posts)
) {
  throw new Error("POSTS.json must be an object with a posts array");
}

const posts = (parsed as { posts: unknown[] }).posts;
if (posts.length > 4) {
  throw new Error("POSTS.json may name at most 4 posts");
}
for (const post of posts) {
  if (
    typeof post !== "string" ||
    !/^https:\/\/(www\.|mobile\.)?(x|twitter)\.com\/[^/]+\/status\/\d+$/.test(post)
  ) {
    throw new Error(`POSTS.json entry is not an X post address: ${String(post)}`);
  }
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, join(outputDir, "POSTS.json"));

console.log(`boost-x entry: copied POSTS.json with ${posts.length} post(s)`);
