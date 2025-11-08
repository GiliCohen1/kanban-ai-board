import React, { useEffect } from "react";
import { useBoard } from "../context/BoardContext";
import { useAISuggestions } from "../context/AISuggestionsContext";

export default function SuggestionsPanel() {
  const { addTask } = useBoard();
  const { suggestions, loading, error, fetchSuggestions } = useAISuggestions();

  const userId = "demo-user"; // optional: can also omit for random tasks

  // Fetch suggestions on mount
  useEffect(() => {
    fetchSuggestions(userId);
  }, [fetchSuggestions, userId]);

  return (
    <aside className="w-full md:w-80 p-3">
      <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm">
        <h4 className="font-semibold mb-3">AI Suggestions</h4>

        {/* Refresh button */}
        <button
          onClick={() => fetchSuggestions(userId)}
          className="mb-3 text-sm bg-indigo-600 text-white rounded px-3 py-1"
        >
          New Suggestions
        </button>

        {loading ? (
          <div className="text-sm text-gray-500">Generating...</div>
        ) : error ? (
          <div className="text-sm text-red-500">{error}</div>
        ) : suggestions.length ? (
          suggestions.map((s, i) => (
            <div
              key={i}
              className="mb-3 p-3 rounded-md border border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-900"
            >
              <div className="text-sm font-medium">{s.title}</div>
              {s.description && (
                <div className="text-xs text-gray-500 mt-1">
                  {s.description}
                </div>
              )}
              <button
                onClick={() => addTask(s.title, s.description, "todo")}
                className="mt-2 text-sm bg-indigo-600 text-white rounded px-3 py-1"
              >
                Add
              </button>
            </div>
          ))
        ) : (
          <div className="text-sm text-gray-500">No suggestions</div>
        )}
      </div>
    </aside>
  );
}
