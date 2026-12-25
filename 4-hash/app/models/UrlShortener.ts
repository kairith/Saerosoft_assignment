import HashTable from "../lib/HashTable";
import { hashURL } from "../lib/hashFunctions";

// Safety stop: a broken hash function must not loop forever
const MAX_ATTEMPTS = 1000;

export interface UrlMapping {
  shortCode: string;
  longURL: string;
}

// Turns long URLs into short codes and back, using two hash tables:
// - shortToLong: short code -> long URL   (getOriginalURL, O(1) average)
// - longToShort: long URL  -> short code  (same URL always gets the same code)
export class UrlShortener {
  private shortToLong = new HashTable<string>();
  private longToShort = new HashTable<string>();
  private collisions = 0;

  // The hash function is injectable so tests can force collisions
  constructor(private readonly hash: (input: string) => string = hashURL) {}

  generateShortURL(longURL: string): string {
    const url = longURL.trim();
    if (!url) throw new Error("URL cannot be empty");

    // Same long URL -> same short code
    const existing = this.longToShort.get(url);
    if (existing !== null) return existing;

    // Collision handling: if the code already belongs to ANOTHER URL,
    // re-hash with an attempt number ("url#1", "url#2", ...) until a free code is found.
    // This is deterministic: the same URL always tries the same codes in the same order.
    let code = this.hash(url);
    let attempt = 0;
    while (this.shortToLong.has(code)) {
      attempt++;
      if (attempt > MAX_ATTEMPTS) throw new Error("Could not find a free short code");
      code = this.hash(`${url}#${attempt}`);
    }
    if (attempt > 0) this.collisions++;

    this.shortToLong.set(code, url);
    this.longToShort.set(url, code);
    return code;
  }

  // Accepts the bare code ("abc123") or a full short link ("https://sho.rt/abc123")
  getOriginalURL(shortURL: string): string | null {
    const code = shortURL.trim().split("/").pop() ?? "";
    return this.shortToLong.get(code);
  }

  getMappings(): UrlMapping[] {
    return this.shortToLong
      .entries()
      .map((entry) => ({ shortCode: entry.key, longURL: entry.value }));
  }

  getCollisionCount(): number {
    return this.collisions;
  }

  // Size, capacity and load factor of the short -> long table, for the UI
  getTableStats(): { size: number; capacity: number; loadFactor: number } {
    return {
      size: this.shortToLong.size(),
      capacity: this.shortToLong.capacity(),
      loadFactor: this.shortToLong.loadFactor(),
    };
  }
}

export default UrlShortener;
