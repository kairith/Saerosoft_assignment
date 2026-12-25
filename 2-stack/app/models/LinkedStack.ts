import type { IStack } from "./IStack";

// One node of the linked list: a value and a link to the node below it
class StackNode<T> {
  constructor(
    public readonly value: T,
    public readonly below: StackNode<T> | null
  ) {}
}

// Stack = LIFO, built on a singly linked list (no array is used to store items).
// The TOP of the stack is the head of the list, so push and pop are O(1)
// and never need to resize or copy anything.
export class LinkedStack<T> implements IStack<T> {
  #top: StackNode<T> | null = null;
  #count = 0;

  // Add an item on top: the new node points to the old top - O(1)
  push(element: T): void {
    this.#top = new StackNode(element, this.#top);
    this.#count++;
  }

  // Remove the top item: the node below becomes the new top - O(1)
  pop(): T | undefined {
    if (!this.#top) return undefined;
    const value = this.#top.value;
    this.#top = this.#top.below;
    this.#count--;
    return value;
  }

  // Look at the top item without removing it - O(1)
  peek(): T | undefined {
    return this.#top?.value;
  }

  isEmpty(): boolean {
    return this.#count === 0;
  }

  // Count is tracked on every push/pop, so this is O(1) instead of walking the list
  size(): number {
    return this.#count;
  }

  // Dropping the top reference lets the garbage collector free every node - O(1)
  clear(): void {
    this.#top = null;
    this.#count = 0;
  }

  // Copy for the UI only, in the same order as Stack: base -> top - O(n)
  toArray(): T[] {
    const result = new Array<T>(this.#count);
    let index = this.#count - 1;
    for (let node = this.#top; node; node = node.below) {
      result[index--] = node.value;
    }
    return result;
  }
}

export default LinkedStack;
