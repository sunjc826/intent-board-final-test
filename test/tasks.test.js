import { test } from "node:test";
import assert from "node:assert/strict";
import {
  addTask,
  completeTask,
  reopenTask,
  removeTask,
  setPriority,
  addTag,
  filterByTag,
  taskStats,
  overdue,
  sortByDue,
  searchByTitle,
} from "../src/tasks.js";

test("tasks get increasing ids", () => {
  const tasks = addTask(addTask([], "write tests"), "ship it");
  assert.deepEqual(tasks.map((t) => t.id), [1, 2]);
});

test("a blank title is rejected", () => {
  assert.throws(() => addTask([], "   "));
});

test("completing a task does not change the original list", () => {
  const before = addTask([], "write tests");
  const after = completeTask(before, 1);
  assert.equal(after[0].done, true);
  assert.equal(before[0].done, false);
});

test("removing a task", () => {
  assert.deepEqual(removeTask(addTask([], "a"), 1), []);
});

test("reopening a task does not change the original list", () => {
  const before = completeTask(addTask([], "write tests"), 1);
  const after = reopenTask(before, 1);
  assert.equal(after[0].done, false);
  assert.equal(before[0].done, true);
});

test("reopenTask rejects an unknown id", () => {
  assert.throws(() => reopenTask(addTask([], "a"), 99));
});

test("a new task defaults to medium priority", () => {
  const tasks = addTask([], "write tests");
  assert.equal(tasks[0].priority, "medium");
});

test("setPriority changes a task's priority without touching the original list", () => {
  const before = addTask([], "write tests");
  const after = setPriority(before, 1, "high");
  assert.equal(after[0].priority, "high");
  assert.equal(before[0].priority, "medium");
});

test("setPriority rejects an invalid priority", () => {
  assert.throws(() => setPriority(addTask([], "a"), 1, "urgent"));
});

test("setPriority rejects an unknown id", () => {
  assert.throws(() => setPriority(addTask([], "a"), 99, "low"));
});

test("adding a tag does not change the original list", () => {
  const before = addTask([], "write tests");
  const after = addTag(before, 1, "urgent");
  assert.deepEqual(after[0].tags, ["urgent"]);
  assert.equal(before[0].tags, undefined);
});

test("adding the same tag twice does not duplicate it", () => {
  const tasks = addTag(addTag(addTask([], "a"), 1, "x"), 1, "x");
  assert.deepEqual(tasks[0].tags, ["x"]);
});

test("addTag rejects an unknown id", () => {
  assert.throws(() => addTag(addTask([], "a"), 99, "x"));
});

test("filterByTag keeps only tasks with that tag", () => {
  const tasks = addTag(addTask(addTask([], "a"), "b"), 1, "x");
  assert.deepEqual(filterByTag(tasks, "x").map((t) => t.id), [1]);
});

test("filterByTag finds nothing for an untagged value", () => {
  assert.deepEqual(filterByTag(addTask([], "a"), "x"), []);
});

test("a task can have a due date", () => {
  const tasks = addTask([], "ship it", "2026-01-05");
  assert.equal(tasks[0].due, "2026-01-05");
});

test("a task has no due date by default", () => {
  const tasks = addTask([], "ship it");
  assert.equal("due" in tasks[0], false);
});

test("a malformed due date is rejected", () => {
  assert.throws(() => addTask([], "ship it", "01/05/2026"));
});

test("stats count open and done tasks", () => {
  const tasks = completeTask(addTask(addTask([], "a"), "b"), 1);
  assert.deepEqual(taskStats(tasks), { open: 1, done: 1 });
});

test("stats on an empty list", () => {
  assert.deepEqual(taskStats([]), { open: 0, done: 0 });
});

test("overdue finds open tasks whose due date has passed", () => {
  const tasks = addTask(addTask([], "late", "2026-01-01"), "later", "2026-06-01");
  assert.deepEqual(overdue(tasks, "2026-03-01").map((t) => t.id), [1]);
});

test("overdue excludes done tasks even if their due date has passed", () => {
  const tasks = completeTask(addTask([], "late", "2026-01-01"), 1);
  assert.deepEqual(overdue(tasks, "2026-03-01"), []);
});

test("overdue excludes tasks with no due date", () => {
  const tasks = addTask([], "no due date");
  assert.deepEqual(overdue(tasks, "2026-03-01"), []);
});

test("overdue excludes tasks due today or later", () => {
  const tasks = addTask([], "due today", "2026-03-01");
  assert.deepEqual(overdue(tasks, "2026-03-01"), []);
});

test("sortByDue orders tasks by due date", () => {
  let tasks = addTask([], "a", "2026-03-01");
  tasks = addTask(tasks, "b", "2026-01-01");
  tasks = addTask(tasks, "c", "2026-02-01");
  assert.deepEqual(sortByDue(tasks).map((t) => t.title), ["b", "c", "a"]);
});

test("sortByDue puts tasks with no due date last", () => {
  let tasks = addTask([], "no due date");
  tasks = addTask(tasks, "has due date", "2026-01-01");
  assert.deepEqual(sortByDue(tasks).map((t) => t.title), ["has due date", "no due date"]);
});

test("sortByDue does not change the original list", () => {
  let tasks = addTask([], "a", "2026-03-01");
  tasks = addTask(tasks, "b", "2026-01-01");
  sortByDue(tasks);
  assert.deepEqual(tasks.map((t) => t.title), ["a", "b"]);
});

test("searchByTitle finds tasks whose title contains the word", () => {
  const tasks = addTask(addTask([], "write tests"), "ship it");
  assert.deepEqual(searchByTitle(tasks, "test").map((t) => t.id), [1]);
});

test("searchByTitle ignores case", () => {
  const tasks = addTask([], "Write Tests");
  assert.deepEqual(searchByTitle(tasks, "WRITE").map((t) => t.id), [1]);
});

test("searchByTitle finds nothing for an unmatched word", () => {
  assert.deepEqual(searchByTitle(addTask([], "a"), "zzz"), []);
});
