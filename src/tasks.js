// Core task functions. A task list is an array of { id, title, done, priority, due? }.
// Every function returns a new array and never changes its input.

const PRIORITIES = ["low", "medium", "high"];
const DUE_DATE_FORMAT = /^\d{4}-\d{2}-\d{2}$/;

export function addTask(tasks, title, due) {
  const text = String(title).trim();
  if (!text) throw new Error("a task needs a title");
  if (due !== undefined && !DUE_DATE_FORMAT.test(due)) {
    throw new Error("a due date must be in YYYY-MM-DD format");
  }
  const id = tasks.reduce((max, t) => Math.max(max, t.id), 0) + 1;
  const task = { id, title: text, done: false, priority: "medium" };
  if (due !== undefined) task.due = due;
  return [...tasks, task];
}

export function setPriority(tasks, id, priority) {
  if (!PRIORITIES.includes(priority)) throw new Error(`invalid priority: ${priority}`);
  if (!tasks.some((t) => t.id === id)) throw new Error(`no task with id ${id}`);
  return tasks.map((t) => (t.id === id ? { ...t, priority } : t));
}

export function completeTask(tasks, id) {
  if (!tasks.some((t) => t.id === id)) throw new Error(`no task with id ${id}`);
  return tasks.map((t) => (t.id === id ? { ...t, done: true } : t));
}

export function reopenTask(tasks, id) {
  if (!tasks.some((t) => t.id === id)) throw new Error(`no task with id ${id}`);
  return tasks.map((t) => (t.id === id ? { ...t, done: false } : t));
}

export function removeTask(tasks, id) {
  return tasks.filter((t) => t.id !== id);
}

export function addTag(tasks, id, tag) {
  if (!tasks.some((t) => t.id === id)) throw new Error(`no task with id ${id}`);
  return tasks.map((t) => {
    if (t.id !== id) return t;
    const tags = t.tags ?? [];
    return tags.includes(tag) ? t : { ...t, tags: [...tags, tag] };
  });
}

export function filterByTag(tasks, tag) {
  return tasks.filter((t) => (t.tags ?? []).includes(tag));
}

export function taskStats(tasks) {
  const done = tasks.filter((t) => t.done).length;
  return { open: tasks.length - done, done };
}

export function overdue(tasks, today) {
  return tasks.filter((t) => !t.done && t.due !== undefined && t.due < today);
}

export function searchByTitle(tasks, word) {
  const needle = word.toLowerCase();
  return tasks.filter((t) => t.title.toLowerCase().includes(needle));
}

export function sortByDue(tasks) {
  return [...tasks].sort((a, b) => {
    if (a.due === undefined && b.due === undefined) return 0;
    if (a.due === undefined) return 1;
    if (b.due === undefined) return -1;
    return a.due < b.due ? -1 : a.due > b.due ? 1 : 0;
  });
}
