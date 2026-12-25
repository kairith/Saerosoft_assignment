"use client";

import { useReducer, useState } from "react";
import {
  generateShortURL,
  getOriginalURL,
  getShortenerStats,
  getURLMappings,
} from "../function/urlShortener";

const SHORT_DOMAIN = "sho.rt/";

export default function UrlShortenerPanel() {
  // The hash tables live in the shortener; bump a counter to re-render after changes
  const [, rerender] = useReducer((count: number) => count + 1, 0);
  const [longInput, setLongInput] = useState("");
  const [shortInput, setShortInput] = useState("");
  const [created, setCreated] = useState<string | null>(null);
  const [lookup, setLookup] = useState<{ code: string; url: string | null } | null>(null);
  const [error, setError] = useState("");

  function handleShorten(e: React.FormEvent): void {
    e.preventDefault();
    const url = longInput.trim();
    if (!URL.canParse(url)) {
      setError("Enter a valid URL, e.g. https://www.example.com/page");
      return;
    }
    setError("");
    setCreated(generateShortURL(url));
    rerender();
  }

  function handleLookup(e: React.FormEvent): void {
    e.preventDefault();
    const code = shortInput.trim();
    if (!code) return;
    setLookup({ code, url: getOriginalURL(code) });
  }

  const mappings = getURLMappings();
  const stats = getShortenerStats();

  return (
    <section className="mx-auto mb-6 max-w-2xl rounded-xl border bg-white p-6 text-gray-800 shadow-sm">
      <h2 className="text-xl font-bold">URL Shortener</h2>
      <p className="mb-4 text-sm text-gray-500">
        Hash table: short code → long URL. The same URL always gets the same code.
      </p>

      {/* Shorten */}
      <form onSubmit={handleShorten} className="flex gap-2">
        <input
          value={longInput}
          onChange={(e) => setLongInput(e.target.value)}
          placeholder="https://www.example.com/long-url-with-query-params"
          className="flex-1 rounded border px-3 py-2 text-sm"
        />
        <button type="submit" className="rounded bg-blue-600 px-4 text-sm font-medium text-white">
          Shorten
        </button>
      </form>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
      {created && !error && (
        <p className="mt-2 text-sm">
          Short URL: <code className="rounded bg-gray-100 px-1.5 py-0.5">{SHORT_DOMAIN + created}</code>
        </p>
      )}

      {/* Look up */}
      <form onSubmit={handleLookup} className="mt-4 flex gap-2">
        <input
          value={shortInput}
          onChange={(e) => setShortInput(e.target.value)}
          placeholder="Short code or link, e.g. 7qp13m"
          className="flex-1 rounded border px-3 py-2 text-sm"
        />
        <button type="submit" className="rounded border px-4 text-sm font-medium">
          Get original
        </button>
      </form>
      {lookup && (
        <p className="mt-2 break-all text-sm">
          {lookup.url ? (
            <>Original URL: <span className="font-medium">{lookup.url}</span></>
          ) : (
            <span className="text-red-600">No URL found for &quot;{lookup.code}&quot;</span>
          )}
        </p>
      )}

      {/* Hash table contents */}
      <div className="mt-6 flex items-baseline justify-between">
        <h3 className="font-semibold">Stored mappings ({stats.size})</h3>
        <p className="text-xs text-gray-500">
          {stats.capacity} buckets · load factor {stats.loadFactor.toFixed(2)} · collisions resolved{" "}
          {stats.collisions}
        </p>
      </div>
      {mappings.length === 0 ? (
        <p className="mt-2 text-sm text-gray-400">Empty</p>
      ) : (
        <ul className="mt-2 divide-y rounded border text-sm">
          {mappings.map((m) => (
            <li key={m.shortCode} className="flex gap-3 px-3 py-2">
              <code className="shrink-0 font-semibold">{m.shortCode}</code>
              <span className="break-all text-gray-600">{m.longURL}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
