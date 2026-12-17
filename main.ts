import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const posts = readFileSync(join(here, "POSTS.json"), "utf8");
process.stdout.write(posts.endsWith("\n") ? posts : posts + "\n");
