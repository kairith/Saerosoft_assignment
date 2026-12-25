# 1. Linked List

```bash
pnpm install
pnpm dev   # http://localhost:5173
```

Use the tabs at the top of the page to switch between exercises.

## Core (`src/core/`)

- `DoublyNode<T>` - a node with `prev` / `next` links
- `DoublyLinkedList<T>` - doubly linked list with dummy head and tail nodes (`insertFront`, `removeNode`, `moveToFront`, `getLast`, `findNode`)
- `HashMap<K, V>` - custom hash map with separate chaining (16 buckets)
- `interface.ts` - `INavigable`, `IKeyValueStore`, `ICache`

## Exercises (`src/exercises/`)

| # | Exercise | Data structure |
|---|---|---|
| 1 | Browser history | Doubly linked list. Visiting a new page drops the forward history |
| 2 | Infinite product carousel | Circular doubly linked list + `ScrollPhysics` for drag with momentum |
| 3 | LRU cache for API responses | Doubly linked list + `HashMap`: O(1) `get` / `put`, evicts the least recently used entry |
| 4 | Social media activity feed | Doubly linked list, newest first. `Activity` base class with `Post`, `Like`, `Comment` subclasses |
