import { expect, test } from "vitest";

import example from "./example";

// 動作確認用ユニットテスト
test("add 1 + 2 to equal 3", () => {
  expect(example(1, 2)).toBe(3);
});
