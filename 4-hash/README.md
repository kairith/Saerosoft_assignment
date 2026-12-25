# 4. Hash / Hash Table

```bash
pnpm install
pnpm dev   # http://localhost:3000
```

Both exercises are shown on the same page.

## Data structures (`app/lib/`)

- `HashTable<V>` - hash table with **separate chaining** (each bucket is a list). FNV-1a picks the bucket. When the load factor goes above 0.75 it doubles its buckets and re-inserts every entry, so `get` / `set` / `delete` stay O(1) on average
- `hashFunctions.ts`
  - `hashURL` - the polynomial hash given in the assignment (base-36 short codes)
  - `contentHash` - my own 64-bit hash for file content: two 32-bit lanes (FNV-1a and a multiply-rotate mix) plus a final avalanche step. A one-character change flips about 32 of the 64 bits on average

## Exercises

| # | Exercise | How it works |
|---|---|---|
| 1 | URL shortener | `models/UrlShortener.ts`. Two hash tables: short code → long URL (lookup) and long URL → short code (same URL always gets the same code). **Collision:** if a code already belongs to another URL, it re-hashes `url#1`, `url#2`, ... until it finds a free code |
| 2 | File integrity check | `models/FileIntegrityChecker.ts`. Stores file name → content hash on first upload (storing the same file again is ignored, so a modified file can't replace its original hash). Verifying hashes the current content and returns `"File is intact"` or `"File has been modified"` |

The required function signatures are in `app/function/`:

```ts
generateShortURL(longURL: string): string
getOriginalURL(shortURL: string): string | null

generateFileHash(fileContent: string): string
storeFileHash(fileName: string, fileContent: string): void
verifyFileIntegrity(fileName: string, fileContent: string): string
```

## Example

```ts
generateShortURL("https://www.example.com/long-url-with-query-params"); // "7qp13m"
getOriginalURL("7qp13m"); // "https://www.example.com/long-url-with-query-params"

storeFileHash("report.txt", "Hello, this is my report.");
verifyFileIntegrity("report.txt", "Hello, this is my report.");          // "File is intact"
verifyFileIntegrity("report.txt", "Hello, this is my modified report."); // "File has been modified"
```
