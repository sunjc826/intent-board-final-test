import { test } from "node:test";
import assert from "node:assert/strict";
import { formatList } from "../src/format.js";

test("an empty list", () => {
  assert.equal(formatList([]), "No tasks.");
});

test("done and open tasks", () => {
  const tasks = [{ id: 1, title: "a", done: true }, { id: 2, title: "b", done: false }];
  assert.equal(formatList(tasks), "[x] 1. a\n[ ] 2. b");
});
