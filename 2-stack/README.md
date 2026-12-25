# 2. Stack

```bash
pnpm install
pnpm dev   # http://localhost:3000
```

## Models (`app/models/`)

The models own all the data structure logic. The components only call them and render the result.

- `IStack<T>` - the common stack interface
- `Stack<T>` - stack built on an array
- `LinkedStack<T>` - stack built on a singly linked list (no array)
- `TextHistory` - undo / redo with two stacks
- `BrowserHistory` - back / forward with two stacks

`TextHistory` and `BrowserHistory` depend on `IStack`, so either stack can be passed in. `UndoRedoEditor` uses the array `Stack` (the default) and `BrowserNavigation` uses `LinkedStack`.

## Exercises (`app/components/`)

| # | Exercise | How the stack is used |
|---|---|---|
| 1 | Undo / redo editor (Ctrl+Z / Ctrl+Y) | A new edit pushes the old text to the undo stack and clears the redo stack |
| 2 | Browser back / forward | Back stack and forward stack. Visiting a page clears the forward stack |
| 3 | Nested modals | Only the top modal can be closed (LIFO) |

## Array stack vs linked-list stack

| | `Stack` (array) | `LinkedStack` (linked list) |
|---|---|---|
| `push` / `pop` / `peek` | O(1) amortized: the array sometimes grows and copies all items | O(1) always: only the top pointer changes |
| Memory | Compact, items stored next to each other (cache friendly) | One extra node object and pointer per item |
| Unused space | Array capacity can be larger than the number of items | None, each node is created only when needed |
| Index access / `toArray` | Simple, the array is already in order | Must walk every node, O(n) |
| Best when | Size is small or predictable, speed of iteration matters | Size changes a lot, or no reallocation spikes are wanted |

In JavaScript the array version is usually faster in practice because engines optimise arrays heavily. The linked list shows how a stack works without relying on a built-in structure.
