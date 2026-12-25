# Data Structure Assignments

Each topic is its own project in a numbered folder. All data structures are implemented by hand in TypeScript (no built-in `Map`, `Set`, or array-based queue tricks for the core logic), with a small React UI to try them out.

| # | Topic | What I implemented | Stack |
|---|---|---|---|
| 1 | [Linked List](./1-list) | Doubly linked list, circular doubly linked list, hash map. Exercises: browser history, infinite product carousel, LRU cache, activity feed | Vite + React |
| 2 | [Stack](./2-stack) | Stack with an array **and** with a linked list (same `IStack` interface). Exercises: undo/redo editor, browser back/forward, nested modals | Next.js |
| 3 | [Queue](./3-queue) | Linked-list FIFO queue, binary-heap priority queue. Exercises: AI message queue chat, priority download manager | Next.js |
| 4 | [Hash / Hash Table](./4-hash) | Hash table with separate chaining and resizing, custom 64-bit content hash. Exercises: URL shortener (with collision handling), file integrity check | Next.js |

## How to run

Every folder is a separate project. Requires Node.js 20+ and pnpm.

```bash
cd 1-list      # or 2-stack, 3-queue, 4-hash
pnpm install
pnpm dev
```

- `1-list` opens at http://localhost:5173
- `2-stack`, `3-queue` and `4-hash` open at http://localhost:3000

## Structure

The data structure logic lives in plain TypeScript classes, separate from the UI:

| Folder | Data structures | UI |
|---|---|---|
| `1-list` | `src/core/`, `src/exercises/` | `src/pages/` |
| `2-stack` | `app/models/` | `app/components/` |
| `3-queue` | `app/lib/`, `app/function/`, `app/models/` | `app/components/` |
| `4-hash` | `app/lib/`, `app/models/`, `app/function/` | `app/components/` |

Each project's commit history from its original repository is kept (merged with `git subtree`).
