"use client";

import { useReducer, useState } from "react";
import BrowserHistory from "../models/BrowserHistory";
import LinkedStack from "../models/LinkedStack";

export default function BrowserNavigation() {
  // The model owns the back/forward stacks. Here it uses the linked-list stack;
  // BrowserHistory works the same with the array-based Stack (both implement IStack).
  const [history] = useState(
    () => new BrowserHistory(null, new LinkedStack<string>(), new LinkedStack<string>())
  );
  // The model is mutated in place, so bump a counter to tell React to re-render.
  const [, rerender] = useReducer((count: number) => count + 1, 0);
  const [urlInput, setUrlInput] = useState("");

  // Call a model method, then show the new state
  function run(action: () => void): void {
    action();
    rerender();
  }

  function handleVisit(): void {
    run(() => history.visitPage(urlInput));
    setUrlInput("");
  }

  return (
    <div className="mx-auto mt-10 max-w-xl rounded-2xl border p-6">
      <h2 className="mb-4 text-lg font-semibold">Browser Navigation History</h2>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => run(() => history.goBack())}
          disabled={!history.canGoBack()}
          className="rounded-lg border px-3 py-1.5 disabled:opacity-40"
        >
          ← Back
        </button>
        <button
          type="button"
          onClick={() => run(() => history.goForward())}
          disabled={!history.canGoForward()}
          className="rounded-lg border px-3 py-1.5 disabled:opacity-40"
        >
          Forward →
        </button>
        <input
          type="text"
          value={urlInput}
          onChange={(e) => setUrlInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleVisit()}
          placeholder="Enter URL (e.g. github.com)"
          className="flex-1 rounded-lg border px-3 py-1.5"
        />
        <button type="button" onClick={handleVisit} className="rounded-lg border px-3 py-1.5">
          Visit
        </button>
      </div>

      <p className="mt-4">Current page: {history.getCurrentPage() ?? "No page visited yet"}</p>
      <p className="mt-2 text-sm">Back stack: {history.getBackHistory().join(" → ") || "Empty"}</p>
      <p className="text-sm">Forward stack: {history.getForwardHistory().join(" → ") || "Empty"}</p>
    </div>
  );
}
