import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const EDITED_PATH_PATTERN = /^\*\*\* (?:Update|Add) File: (.+)$/gm;

export function extractEditedPaths(event) {
  const command = event?.tool_input?.command;

  if (typeof command !== "string") {
    return [];
  }

  return [...command.matchAll(EDITED_PATH_PATTERN)].map((match) => match[1]);
}

export function formatEditedFiles(event, runFormatter = runOxfmt) {
  const paths = extractEditedPaths(event);

  if (paths.length === 0) {
    return;
  }

  runFormatter(paths, event.cwd ?? process.cwd());
}

function runOxfmt(paths, cwd) {
  execFileSync("pnpm", ["exec", "oxfmt", "--", ...paths], {
    cwd,
    stdio: "inherit",
  });
}

if (process.argv[1] === new URL(import.meta.url).pathname) {
  const event = JSON.parse(readFileSync(0, "utf8"));
  formatEditedFiles(event);
}
