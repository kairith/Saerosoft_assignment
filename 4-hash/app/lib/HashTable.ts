// One key/value pair stored in a bucket
interface Entry<V> {
  key: string;
  value: V;
}

const INITIAL_CAPACITY = 16;
const MAX_LOAD_FACTOR = 0.75; // grow when entries / buckets goes above this

// Hash table with SEPARATE CHAINING (no built-in Map or Set).
// - hash(key) picks a bucket (an index in the buckets array)
// - every bucket is a small list, so keys that land in the same bucket
//   (a collision) are stored side by side instead of overwriting each other
// - when the table gets too full it doubles its buckets and re-inserts
//   everything, so the chains stay short and get/set stay O(1) on average
export class HashTable<V> {
  private buckets: Entry<V>[][];
  private count = 0;

  constructor(capacity: number = INITIAL_CAPACITY) {
    this.buckets = HashTable.createBuckets(capacity);
  }

  // Add or update a key - O(1) average
  set(key: string, value: V): void {
    const bucket = this.bucketFor(key);
    const existing = bucket.find((entry) => entry.key === key);
    if (existing) {
      existing.value = value; // same key: replace the value
      return;
    }

    bucket.push({ key, value });
    this.count++;
    if (this.loadFactor() > MAX_LOAD_FACTOR) {
      this.resize(this.buckets.length * 2);
    }
  }

  // Find the value for a key, or null - O(1) average
  get(key: string): V | null {
    const entry = this.bucketFor(key).find((item) => item.key === key);
    return entry ? entry.value : null;
  }

  has(key: string): boolean {
    return this.bucketFor(key).some((entry) => entry.key === key);
  }

  // Remove a key, returns true if it was there - O(1) average
  delete(key: string): boolean {
    const bucket = this.bucketFor(key);
    const index = bucket.findIndex((entry) => entry.key === key);
    if (index === -1) return false;
    bucket.splice(index, 1);
    this.count--;
    return true;
  }

  size(): number {
    return this.count;
  }

  capacity(): number {
    return this.buckets.length;
  }

  loadFactor(): number {
    return this.count / this.buckets.length;
  }

  // Number of buckets holding more than one entry (for showing collisions in the UI)
  collidingBuckets(): number {
    return this.buckets.filter((bucket) => bucket.length > 1).length;
  }

  // All entries, as a copy for display
  entries(): Entry<V>[] {
    return this.buckets.flat().map((entry) => ({ ...entry }));
  }

  clear(): void {
    this.buckets = HashTable.createBuckets(INITIAL_CAPACITY);
    this.count = 0;
  }

  // FNV-1a string hash, reduced to a bucket index
  private indexFor(key: string): number {
    let hash = 0x811c9dc5;
    for (let i = 0; i < key.length; i++) {
      hash ^= key.charCodeAt(i);
      hash = Math.imul(hash, 0x01000193);
    }
    return (hash >>> 0) % this.buckets.length;
  }

  private bucketFor(key: string): Entry<V>[] {
    return this.buckets[this.indexFor(key)];
  }

  // Double the buckets and re-insert every entry at its new index - O(n), rare
  private resize(newCapacity: number): void {
    const oldEntries = this.buckets.flat();
    this.buckets = HashTable.createBuckets(newCapacity);
    for (const entry of oldEntries) {
      this.bucketFor(entry.key).push(entry);
    }
  }

  private static createBuckets<V>(capacity: number): Entry<V>[][] {
    return Array.from({ length: capacity }, () => []);
  }
}

export default HashTable;
