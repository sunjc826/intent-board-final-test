// Turning tasks into text for the terminal.

export function formatTask(task) {
  return `${task.done ? "[x]" : "[ ]"} ${task.id}. ${task.title}`;
}

export function formatList(tasks) {
  if (tasks.length === 0) return "No tasks.";
  return tasks.map(formatTask).join("\n");
}
