import HashTable from "../lib/HashTable";
import { contentHash } from "../lib/hashFunctions";

export const FILE_INTACT = "File is intact";
export const FILE_MODIFIED = "File has been modified";
export const FILE_UNKNOWN = "No stored hash for this file";

export interface StoredFile {
  fileName: string;
  hash: string;
}

// Stores a hash of each file when it is first uploaded (fileName -> hash),
// then detects changes by hashing the new content and comparing.
// Only the small hash is kept, never the file content itself.
export class FileIntegrityChecker {
  private hashes = new HashTable<string>();

  constructor(private readonly hash: (content: string) => string = contentHash) {}

  generateFileHash(fileContent: string): string {
    return this.hash(fileContent);
  }

  // Save the hash from the FIRST upload only. Storing the same file name again
  // is ignored, otherwise a modified file could replace its own original hash
  // and then always pass verification. Returns false if a hash was already stored.
  storeFileHash(fileName: string, fileContent: string): boolean {
    const name = fileName.trim();
    if (!name) throw new Error("File name cannot be empty");
    if (this.hashes.has(name)) return false;
    this.hashes.set(name, this.generateFileHash(fileContent));
    return true;
  }

  hasStoredHash(fileName: string): boolean {
    return this.hashes.has(fileName.trim());
  }

  verifyFileIntegrity(fileName: string, fileContent: string): string {
    const storedHash = this.hashes.get(fileName.trim());
    if (storedHash === null) return FILE_UNKNOWN;
    return storedHash === this.generateFileHash(fileContent) ? FILE_INTACT : FILE_MODIFIED;
  }

  getStoredFiles(): StoredFile[] {
    return this.hashes.entries().map((entry) => ({ fileName: entry.key, hash: entry.value }));
  }
}

export default FileIntegrityChecker;
