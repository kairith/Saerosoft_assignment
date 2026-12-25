import UrlShortener, { UrlMapping } from "../models/UrlShortener";

// One shared shortener behind the function signatures required by the assignment
const shortener = new UrlShortener();

// Creates a unique short URL from a long URL and stores the mapping in a hash table
export function generateShortURL(longURL: string): string {
  return shortener.generateShortURL(longURL);
}

// Retrieves the original URL from a short URL, or null if it is unknown
export function getOriginalURL(shortURL: string): string | null {
  return shortener.getOriginalURL(shortURL);
}

// For the UI: current mappings and hash table stats
export function getURLMappings(): UrlMapping[] {
  return shortener.getMappings();
}

export function getShortenerStats() {
  return { ...shortener.getTableStats(), collisions: shortener.getCollisionCount() };
}
