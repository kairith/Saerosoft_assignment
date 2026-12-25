"use client";

import { useReducer, useState } from "react";
import {
  generateFileHash,
  getStoredFiles,
  hasStoredHash,
  storeFileHash,
  verifyFileIntegrity,
} from "../function/fileIntegrity";
import { FILE_INTACT, FILE_MODIFIED } from "../models/FileIntegrityChecker";

export default function FileIntegrityPanel() {
  // The stored hashes live in the checker; bump a counter to re-render after changes
  const [, rerender] = useReducer((count: number) => count + 1, 0);
  const [fileName, setFileName] = useState("report.txt");
  const [content, setContent] = useState("Hello, this is my report.");
  const [result, setResult] = useState<string | null>(null);

  // Read an uploaded file as text into the form
  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>): Promise<void> {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    setContent(await file.text());
    setResult(null);
    e.target.value = ""; // allow choosing the same file again
  }

  function handleStore(): void {
    const name = fileName.trim();
    if (!name) return;
    if (hasStoredHash(name)) {
      setResult(`${name} already has its initial hash stored. Use Verify to check it.`);
      return;
    }
    storeFileHash(name, content);
    setResult(`Hash stored for ${name}`);
    rerender();
  }

  function handleVerify(): void {
    if (!fileName.trim()) return;
    setResult(verifyFileIntegrity(fileName, content));
  }

  const storedFiles = getStoredFiles();
  const resultColor =
    result === FILE_INTACT || result?.startsWith("Hash stored")
      ? "border-green-300 bg-green-50 text-green-800"
      : result === FILE_MODIFIED
        ? "border-red-300 bg-red-50 text-red-800"
        : "border-amber-300 bg-amber-50 text-amber-800";

  return (
    <section className="mx-auto max-w-2xl rounded-xl border bg-white p-6 text-gray-800 shadow-sm">
      <h2 className="text-xl font-bold">File Integrity Check</h2>
      <p className="mb-4 text-sm text-gray-500">
        Store a file&apos;s hash, edit the content, then verify. Custom 64-bit hash, no built-in crypto.
      </p>

      <div className="flex gap-2">
        <input
          value={fileName}
          onChange={(e) => setFileName(e.target.value)}
          placeholder="File name"
          className="flex-1 rounded border px-3 py-2 text-sm"
        />
        <label className="cursor-pointer rounded border px-4 py-2 text-sm font-medium">
          Upload file
          <input type="file" onChange={handleUpload} className="hidden" />
        </label>
      </div>

      <textarea
        rows={5}
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="File content"
        className="mt-2 w-full rounded border p-3 font-mono text-sm"
      />
      <p className="text-xs text-gray-500">
        Current hash: <code>{generateFileHash(content)}</code>
      </p>

      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={handleStore}
          className="rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white"
        >
          Store hash
        </button>
        <button type="button" onClick={handleVerify} className="rounded border px-4 py-2 text-sm font-medium">
          Verify
        </button>
      </div>

      {result && <p className={`mt-3 rounded border px-3 py-2 text-sm font-medium ${resultColor}`}>{result}</p>}

      <h3 className="mt-6 font-semibold">Stored hashes ({storedFiles.length})</h3>
      {storedFiles.length === 0 ? (
        <p className="mt-2 text-sm text-gray-400">Empty</p>
      ) : (
        <ul className="mt-2 divide-y rounded border text-sm">
          {storedFiles.map((f) => (
            <li key={f.fileName} className="flex justify-between gap-3 px-3 py-2">
              <span className="break-all">{f.fileName}</span>
              <code className="text-gray-600">{f.hash}</code>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
