import FileIntegrityChecker, { StoredFile } from "../models/FileIntegrityChecker";

// One shared checker behind the function signatures required by the assignment
const checker = new FileIntegrityChecker();

// Custom hash function for file content (no built-in crypto)
export function generateFileHash(fileContent: string): string {
  return checker.generateFileHash(fileContent);
}

// Stores the file's initial hash value (a second store for the same file is ignored)
export function storeFileHash(fileName: string, fileContent: string): void {
  checker.storeFileHash(fileName, fileContent);
}

// For the UI: true if this file already has its initial hash stored
export function hasStoredHash(fileName: string): boolean {
  return checker.hasStoredHash(fileName);
}

// Returns "File is intact" or "File has been modified"
export function verifyFileIntegrity(fileName: string, fileContent: string): string {
  return checker.verifyFileIntegrity(fileName, fileContent);
}

// For the UI: every stored file name with its hash
export function getStoredFiles(): StoredFile[] {
  return checker.getStoredFiles();
}
