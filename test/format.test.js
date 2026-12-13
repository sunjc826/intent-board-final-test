import { test } from "node:test";
import assert from "node:assert/strict";
import { formatList, formatStats, toCsv } from "../src/format.js";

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

test("exporting tasks to csv", () => {
  const tasks = [
    { id: 1, title: "a", done: false, priority: "medium", due: "2026-01-05", tags: ["x", "y"] },
    { id: 2, title: "b", done: true, priority: "high" },
  ];
  assert.equal(
    toCsv(tasks),
    "id,title,done,priority,due,tags\n1,a,false,medium,2026-01-05,x;y\n2,b,true,high,,\n"
  );
});

test("csv fields with commas or quotes are escaped", () => {
  const tasks = [{ id: 1, title: 'a, "big" task', done: false, priority: "low" }];
  assert.equal(toCsv(tasks), 'id,title,done,priority,due,tags\n1,"a, ""big"" task",false,low,,\n');
});
