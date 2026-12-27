const { copyFileSync, mkdirSync } = require("node:fs");
const { join } = require("node:path");

const botDir = process.env.MAKEFUN_BOT_DIR || ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const filename = "POSTS.json";

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, filename), join(outputDir, filename));
