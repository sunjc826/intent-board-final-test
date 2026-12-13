// Turning tasks into text for the terminal.

export function formatTask(task) {
  const due = task.due ? ` (due ${task.due})` : "";
  return `${task.done ? "[x]" : "[ ]"} ${task.id}. ${task.title}${due}`;
}

export function formatList(tasks) {
  if (tasks.length === 0) return "No tasks.";
  return tasks.map(formatTask).join("\n");
}

export function formatStats({ open, done }) {
  return `${open} open, ${done} done`;
}
