#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

const input = process.argv[2];

if (!input) {
  console.error("Usage: node tools/srt-to-html.js path/to/transcript.srt > transcript-fragment.html");
  process.exit(1);
}

const srt = fs.readFileSync(path.resolve(input), "utf8");

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const blocks = srt
  .replace(/\r/g, "")
  .trim()
  .split(/\n{2,}/)
  .map((block) => block.split("\n").filter(Boolean));

for (const block of blocks) {
  const timeLine = block.find((line) => line.includes("-->"));
  if (!timeLine) continue;

  const text = block
    .slice(block.indexOf(timeLine) + 1)
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();

  if (!text) continue;

  const timestamp = timeLine.split("-->")[0].trim().replace(",", ".");
  console.log(`          <p><span class="timestamp">${escapeHtml(timestamp)}</span> ${escapeHtml(text)}</p>`);
}
