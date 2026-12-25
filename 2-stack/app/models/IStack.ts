// Common contract for every stack implementation (LIFO).
// TextHistory and BrowserHistory depend on this interface, not on a concrete class,
// so the array-based Stack and the LinkedStack can be swapped freely.
export interface IStack<T> {
  push(element: T): void;
  pop(): T | undefined;
  peek(): T | undefined;
  isEmpty(): boolean;
  size(): number;
  clear(): void;
  toArray(): T[]; // base -> top, a copy for display only
}
