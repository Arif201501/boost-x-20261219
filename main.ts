// SPDX-License-Identifier: MIT
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = process.env.MAKEFUN_BOT_DIR || dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const postsPath = join(here, "POSTS.json");

// Validate the post list before handing it in: 1 to 4 X post addresses.
const data: unknown = JSON.parse(readFileSync(postsPath, "utf8"));
const posts = (data as { posts?: unknown }).posts;
const postUrl = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/[0-9]+$/;
if (
  !Array.isArray(posts) ||
  posts.length < 1 ||
  posts.length > 4 ||
  posts.some((post) => typeof post !== "string" || !postUrl.test(post))
) {
  throw new Error("POSTS.json must list 1 to 4 https://x.com/<handle>/status/<id> addresses");
}

mkdirSync(outDir, { recursive: true });
copyFileSync(postsPath, join(outDir, "POSTS.json"));
