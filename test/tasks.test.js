import { test } from "node:test";
import assert from "node:assert/strict";
import {
  addTask,
  addSubtask,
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

test("tasks get unique, short string ids", () => {
  const tasks = addTask(addTask([], "write tests"), "ship it");
  for (const t of tasks) assert.match(t.id, /^t-[0-9a-f]{4}$/);
  assert.notEqual(tasks[0].id, tasks[1].id);
});

test("a blank title is rejected", () => {
  assert.throws(() => addTask([], "   "));
});

test("completing a task does not change the original list", () => {
  const before = addTask([], "write tests");
  const after = completeTask(before, before[0].id);
  assert.equal(after[0].done, true);
  assert.equal(before[0].done, false);
});

test("removing a task", () => {
  const tasks = addTask([], "a");
  assert.deepEqual(removeTask(tasks, tasks[0].id), []);
});

test("reopening a task does not change the original list", () => {
  const added = addTask([], "write tests");
  const before = completeTask(added, added[0].id);
  const after = reopenTask(before, added[0].id);
  assert.equal(after[0].done, false);
  assert.equal(before[0].done, true);
});

test("reopenTask rejects an unknown id", () => {
  assert.throws(() => reopenTask(addTask([], "a"), "no-such-id"));
});

test("a new task defaults to medium priority", () => {
  const tasks = addTask([], "write tests");
  assert.equal(tasks[0].priority, "medium");
});

test("setPriority changes a task's priority without touching the original list", () => {
  const before = addTask([], "write tests");
  const after = setPriority(before, before[0].id, "high");
  assert.equal(after[0].priority, "high");
  assert.equal(before[0].priority, "medium");
});

test("setPriority rejects an invalid priority", () => {
  const tasks = addTask([], "a");
  assert.throws(() => setPriority(tasks, tasks[0].id, "urgent"));
});

test("setPriority rejects an unknown id", () => {
  assert.throws(() => setPriority(addTask([], "a"), "no-such-id", "low"));
});

test("adding a tag does not change the original list", () => {
  const before = addTask([], "write tests");
  const after = addTag(before, before[0].id, "urgent");
  assert.deepEqual(after[0].tags, ["urgent"]);
  assert.equal(before[0].tags, undefined);
});

test("adding the same tag twice does not duplicate it", () => {
  const base = addTask([], "a");
  const id = base[0].id;
  const tasks = addTag(addTag(base, id, "x"), id, "x");
  assert.deepEqual(tasks[0].tags, ["x"]);
});

test("addTag rejects an unknown id", () => {
  assert.throws(() => addTag(addTask([], "a"), "no-such-id", "x"));
});

test("filterByTag keeps only tasks with that tag", () => {
  let tasks = addTask(addTask([], "a"), "b");
  const firstId = tasks[0].id;
  tasks = addTag(tasks, firstId, "x");
  assert.deepEqual(filterByTag(tasks, "x").map((t) => t.id), [firstId]);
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
  const before = addTask(addTask([], "a"), "b");
  const tasks = completeTask(before, before[0].id);
  assert.deepEqual(taskStats(tasks), { open: 1, done: 1 });
});

test("stats on an empty list", () => {
  assert.deepEqual(taskStats([]), { open: 0, done: 0 });
});

test("overdue finds open tasks whose due date has passed", () => {
  const tasks = addTask(addTask([], "late", "2026-01-01"), "later", "2026-06-01");
  assert.deepEqual(overdue(tasks, "2026-03-01").map((t) => t.id), [tasks[0].id]);
});

test("overdue excludes done tasks even if their due date has passed", () => {
  const before = addTask([], "late", "2026-01-01");
  const tasks = completeTask(before, before[0].id);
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
  assert.deepEqual(searchByTitle(tasks, "test").map((t) => t.id), [tasks[0].id]);
});

test("searchByTitle ignores case", () => {
  const tasks = addTask([], "Write Tests");
  assert.deepEqual(searchByTitle(tasks, "WRITE").map((t) => t.id), [tasks[0].id]);
});

test("searchByTitle finds nothing for an unmatched word", () => {
  assert.deepEqual(searchByTitle(addTask([], "a"), "zzz"), []);
});

test("addSubtask gets its own id and points at its parent", () => {
  const parent = addTask([], "write tests");
  const parentId = parent[0].id;
  const tasks = addSubtask(parent, parentId, "write unit tests");
  const subtask = tasks[1];
  assert.match(subtask.id, /^t-[0-9a-f]{4}$/);
  assert.notEqual(subtask.id, parentId);
  assert.equal(subtask.parentId, parentId);
});

test("addSubtask does not change the original list", () => {
  const parent = addTask([], "write tests");
  addSubtask(parent, parent[0].id, "write unit tests");
  assert.equal(parent.length, 1);
});

test("addSubtask rejects an unknown parent id", () => {
  assert.throws(() => addSubtask(addTask([], "a"), "no-such-id", "sub"));
});

test("addSubtask rejects a blank title", () => {
  const parent = addTask([], "write tests");
  assert.throws(() => addSubtask(parent, parent[0].id, "   "));
});
