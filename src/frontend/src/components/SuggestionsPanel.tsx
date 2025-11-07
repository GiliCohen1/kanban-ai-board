import React, { useEffect } from "react";
import { useBoard } from "../context/BoardContext";
import { fetchSuggestions } from "../config/api";

export default function SuggestionsPanel() {
  const { addTask } = useBoard();
  const [suggestions, setSuggestions] = React.useState<
    { title: string; description?: string | undefined }[]
  >([]);
  const [loading, setLoading] = React.useState(false);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const res = await fetchSuggestions("demo-user");
        setSuggestions(res.suggestions || []);
      } catch (err) {
        setSuggestions([]);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <aside className="w-full md:w-80 p-3">
      <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm">
        <h4 className="font-semibold mb-3">AI Suggestions</h4>
        {loading ? (
          <div className="text-sm text-gray-500">Generating...</div>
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
