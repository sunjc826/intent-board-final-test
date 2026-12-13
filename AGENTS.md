# Working in this repository

Four people work on this project at the same time, each with their own agent.

- Keep the functions in `src/tasks.js` pure: return new arrays, never mutate.
- Every feature needs tests. Run `npm test` before you commit.
- Commit each finished task with a message body that says what you
  implemented and anything a teammate must know to build on it.
- Then publish it: `git pull --rebase origin main`, run `npm test` again, and
  `git push origin main`. If the push is rejected because a teammate pushed
  first, pull with rebase again, re-run the tests and retry. Resolve rebase
  conflicts by keeping both sides' features.
