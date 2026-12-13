// Core task functions. A task list is an array of { id, title, done, priority }.
// Every function returns a new array and never changes its input.

const PRIORITIES = ["low", "medium", "high"];

export function addTask(tasks, title) {
  const text = String(title).trim();
  if (!text) throw new Error("a task needs a title");
  const id = tasks.reduce((max, t) => Math.max(max, t.id), 0) + 1;
  return [...tasks, { id, title: text, done: false, priority: "medium" }];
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
