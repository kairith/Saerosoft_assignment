"use client";

import { useReducer, useState } from "react";
import TextHistory from "../models/TextHistory";

export default function UndoRedoEditor() {
  // The model owns the undo/redo stacks. Create it ONCE and keep it between renders.
  const [history] = useState(() => new TextHistory());
  // The model is mutated in place, so bump a counter to tell React to re-render.
  const [, rerender] = useReducer((count: number) => count + 1, 0);

  // Call a model method, then show the new state
  function run(action: () => void): void {
    action();
    rerender();
  }

  // Ctrl+Z = undo, Ctrl+Y (or Ctrl+Shift+Z) = redo
  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>): void {
    if (!(e.ctrlKey || e.metaKey)) return;
    const key = e.key.toLowerCase();
    if (key === "z" && !e.shiftKey) {
      e.preventDefault(); // stop the browser's own undo
      run(() => history.undo());
    } else if (key === "y" || (key === "z" && e.shiftKey)) {
      e.preventDefault();
      run(() => history.redo());
    }
  }

  const text = history.getText();

  return (
    <div className="mx-auto mt-10 max-w-xl rounded-2xl border p-6">
      <h2 className="mb-4 text-lg font-semibold">Undo / Redo Editor</h2>

      <textarea
        rows={6}
        value={text}
        onChange={(e) => run(() => history.write(e.target.value))}
        onKeyDown={handleKeyDown}
        placeholder="Start typing... (Ctrl+Z / Ctrl+Y)"
        className="w-full rounded-xl border p-3"
      />

      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={() => run(() => history.undo())}
          disabled={!history.canUndo()}
          className="rounded-lg border px-3 py-1.5 disabled:opacity-40"
        >
          Undo ({history.getUndoCount()})
        </button>
        <button
          type="button"
          onClick={() => run(() => history.redo())}
          disabled={!history.canRedo()}
          className="rounded-lg border px-3 py-1.5 disabled:opacity-40"
        >
          Redo ({history.getRedoCount()})
        </button>
      </div>

      <div className="mt-4 rounded-xl border p-3">
        <p className="text-xs font-medium uppercase text-zinc-400">Current Text</p>
        <p className="mt-1 whitespace-pre-wrap">
          {text || <span className="italic text-zinc-400">Empty</span>}
        </p>
      </div>
    </div>
  );
}
