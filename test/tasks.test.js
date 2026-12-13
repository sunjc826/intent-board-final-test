import { test } from "node:test";
import assert from "node:assert/strict";
import { addTask, completeTask, removeTask, setPriority } from "../src/tasks.js";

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
