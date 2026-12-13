// Core task functions. A task list is an array of { id, title, done }.
// Every function returns a new array and never changes its input.

export function addTask(tasks, title) {
  const text = String(title).trim();
  if (!text) throw new Error("a task needs a title");
  const id = tasks.reduce((max, t) => Math.max(max, t.id), 0) + 1;
  return [...tasks, { id, title: text, done: false }];
}

export function completeTask(tasks, id) {
  if (!tasks.some((t) => t.id === id)) throw new Error(`no task with id ${id}`);
  return tasks.map((t) => (t.id === id ? { ...t, done: true } : t));
}

export function removeTask(tasks, id) {
  return tasks.filter((t) => t.id !== id);
}
