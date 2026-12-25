# 3. Queue

```bash
pnpm install
pnpm dev   # http://localhost:3000
```

Both exercises are shown on the same page.

## Data structures (`app/lib/queue.ts`)

- `Queue<T>` - FIFO queue built on a singly linked list: `enqueue` and `dequeue` are O(1)
- `PriorityQueue<T>` - max binary heap: `enqueue` and `dequeue` are O(log n). Items with equal priority keep their arrival order (FIFO)

## Exercises

| # | Exercise | Data structure |
|---|---|---|
| 1 | AI message queue chat | `Queue`. User messages show immediately; AI replies are processed one at a time, in order, after a random 3-5 s delay |
| 2 | Priority download manager | `PriorityQueue`. Max 3 downloads at once, simulated clock ticks every 0.1 s, higher priority starts first. "Run Example" reproduces the expected log from the assignment |
