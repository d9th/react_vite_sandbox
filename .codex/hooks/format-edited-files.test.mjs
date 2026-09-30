import assert from "node:assert/strict";
import { test } from "node:test";

import { extractEditedPaths, formatEditedFiles } from "./format-edited-files.mjs";

test("extracts file paths from an apply_patch command", () => {
  const patch = `*** Begin Patch
*** Update File: src/App.tsx
@@
*** Add File: src/new-file.ts
*** End Patch`;

  assert.deepEqual(extractEditedPaths({ tool_input: { command: patch } }), [
    "src/App.tsx",
    "src/new-file.ts",
  ]);
});

test("does not return paths for unrelated tool input", () => {
  assert.deepEqual(extractEditedPaths({ tool_input: { command: "pnpm test" } }), []);
});

test("runs the formatter only for edited paths", () => {
  const calls = [];

  formatEditedFiles(
    {
      cwd: "/workspace",
      tool_input: {
        command: "*** Update File: src/App.tsx\n*** Add File: src/new-file.ts",
      },
    },
    (...args) => calls.push(args),
  );

  assert.deepEqual(calls, [[["src/App.tsx", "src/new-file.ts"], "/workspace"]]);
});
