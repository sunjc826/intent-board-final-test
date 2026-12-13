import { test } from "node:test";
import assert from "node:assert/strict";
import { formatList, formatStats } from "../src/format.js";

test("an empty list", () => {
  assert.equal(formatList([]), "No tasks.");
});

test("done and open tasks", () => {
  const tasks = [{ id: 1, title: "a", done: true }, { id: 2, title: "b", done: false }];
  assert.equal(formatList(tasks), "[x] 1. a\n[ ] 2. b");
});

test("a task with a due date shows it", () => {
  const tasks = [{ id: 1, title: "a", done: false, due: "2026-01-05" }];
  assert.equal(formatList(tasks), "[ ] 1. a (due 2026-01-05)");
});

test("formatting stats", () => {
  assert.equal(formatStats({ open: 1, done: 2 }), "1 open, 2 done");
});
