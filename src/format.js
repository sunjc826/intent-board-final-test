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

function csvField(value) {
  const text = String(value);
  return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

export function toCsv(tasks) {
  const header = "id,title,done,priority,due,tags";
  const rows = tasks.map((t) =>
    [t.id, t.title, t.done, t.priority, t.due ?? "", (t.tags ?? []).join(";")].map(csvField).join(",")
  );
  return [header, ...rows].map((line) => line + "\n").join("");
}
