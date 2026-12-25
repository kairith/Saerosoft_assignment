// Hash function given in the assignment, used for short URL codes.
// Polynomial rolling hash: hash = hash * 31 + char, kept small with a prime modulus.
// Same input -> same output (deterministic), base-36 makes it short and alphanumeric.
export function hashURL(longURL: string): string {
  let hash = 0;
  for (let i = 0; i < longURL.length; i++) {
    hash = (hash * 31 + longURL.charCodeAt(i)) % 1000000007;
  }
  return hash.toString(36);
}

// Custom 64-bit content hash for the file integrity check (no built-in crypto).
//
// - Two independent 32-bit lanes read every character, so a collision has to
//   happen in both lanes at once (64 bits in total instead of 32).
//   Lane 1 is FNV-1a, lane 2 is a multiply-rotate mix with a different prime.
// - The length is mixed in, so "ab" and "ab\0" give different hashes.
// - A final avalanche step (MurmurHash3's fmix32) makes a one-character change
//   flip about half of the output bits.
// - One pass over the content: O(n) time, O(1) extra memory.
export function contentHash(content: string): string {
  let lane1 = 0x811c9dc5; // FNV offset basis
  let lane2 = 0x9747b28c ^ content.length; // different seed so the lanes differ

  for (let i = 0; i < content.length; i++) {
    const char = content.charCodeAt(i);

    lane1 ^= char;
    lane1 = Math.imul(lane1, 0x01000193); // FNV prime

    lane2 = Math.imul(lane2 ^ char, 0x5bd1e995);
    lane2 = (lane2 << 13) | (lane2 >>> 19); // rotate left 13
  }

  lane1 = avalanche(lane1 ^ content.length);
  lane2 = avalanche(lane2 ^ lane1); // let lane 1 influence lane 2

  return toHex(lane1) + toHex(lane2);
}

// MurmurHash3 finalizer: spreads every input bit over the whole 32-bit value
function avalanche(hash: number): number {
  hash ^= hash >>> 16;
  hash = Math.imul(hash, 0x85ebca6b);
  hash ^= hash >>> 13;
  hash = Math.imul(hash, 0xc2b2ae35);
  hash ^= hash >>> 16;
  return hash >>> 0;
}

function toHex(value: number): string {
  return (value >>> 0).toString(16).padStart(8, "0");
}
