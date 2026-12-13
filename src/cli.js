#!/usr/bin/env node
// Usage: node src/cli.js add "title" | done <id> | reopen <id> | remove <id> | list | stats | export [file] | search <word>
// Tasks are kept in tasks.json in the current directory.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { addTask, completeTask, reopenTask, removeTask, taskStats, searchByTitle } from "./tasks.js";
import { formatList, formatStats, toCsv } from "./format.js";

const FILE = "tasks.json";
const load = () => (existsSync(FILE) ? JSON.parse(readFileSync(FILE, "utf8")) : []);
const save = (tasks) => writeFileSync(FILE, JSON.stringify(tasks, null, 2) + "\n");

const [command, ...args] = process.argv.slice(2);
let tasks = load();

switch (command) {
  case "add":
    tasks = addTask(tasks, args.join(" "));
    save(tasks);
    break;
  case "done":
    tasks = completeTask(tasks, Number(args[0]));
    save(tasks);
    break;
  case "reopen":
    tasks = reopenTask(tasks, Number(args[0]));
    save(tasks);
    break;
  case "remove":
    tasks = removeTask(tasks, Number(args[0]));
    save(tasks);
    break;
  case "list":
    break;
  case "stats":
    console.log(formatStats(taskStats(tasks)));
    process.exit(0);
  case "export": {
    const file = args[0] ?? "tasks.csv";
    writeFileSync(file, toCsv(tasks));
    console.log(`Exported ${tasks.length} task(s) to ${file}`);
    process.exit(0);
  }
  case "search":
    tasks = searchByTitle(tasks, args.join(" "));
    break;
  default:
    console.error(
      'usage: cli.js add "title" | done <id> | reopen <id> | remove <id> | list | stats | export [file] | search <word>'
    );
    process.exit(1);
}
console.log(formatList(tasks));
