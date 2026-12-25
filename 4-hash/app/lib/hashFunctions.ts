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

