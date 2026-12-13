# Working in this repository

Four people work on this project at the same time, each with their own agent.

- Keep the functions in `src/tasks.js` pure: return new arrays, never mutate.
- Every feature needs tests. Run `npm test` before you commit.
- Commit each finished task with a message body that says what you
  implemented and anything a teammate must know to build on it.
- Sign off every commit with your user's name: use `git commit -s`, which adds
  a `Signed-off-by:` line from this checkout's git identity. Do not change
  the git identity.
- Then publish it: `git pull --rebase origin main`, run `npm test` again, and
  `git push origin main`. If the push is rejected because a teammate pushed
  first, pull with rebase again, re-run the tests and retry. Resolve rebase
  conflicts by keeping both sides' features.

<!-- intent-board:start (managed by bootstrap.sh; edits here are replaced on upgrade) -->
## Team coordination: the intent board

Several people are working on this repository at the same time, each with
their own coding agent. A shared board records what each agent is doing.

- If your harness runs the hooks in this repository, a note starting with
  `[intent-board]` is added to your context when a prompt arrives. It lists
  what teammates are doing, and ends with your own entry as they see it: your
  prompt has been posted for you. Read the note before you edit. If the prompt
  describes the work poorly, you may add a clearer description with
  `tools/board claim "..."`; it is shown alongside the prompt.
- If there is no such note, the hooks did not run. Run `tools/board list`
  before starting a task, and `tools/board claim "one-line description of the
  task"` once you start (400 characters at most; a longer one is refused, not
  shortened).
- If the task would build or change the same feature or behaviour a teammate
  is working on, or make a design decision that contradicts theirs, tell your
  user which teammate and what overlaps before you start. Do not try to
  resolve it yourself. Touching the same files as a teammate is fine.
- Commit and push small changes often. An entry that lists uncommitted files
  or commits not pushed describes work you cannot see in git yet.
<!-- intent-board:end -->
