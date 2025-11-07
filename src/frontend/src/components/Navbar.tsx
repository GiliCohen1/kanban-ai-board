import React from "react";
import { useTheme } from "../context/ThemeContext";
import { MoonIcon, SunIcon } from "@heroicons/react/24/outline";

export function Navbar() {
  const { theme, toggle } = useTheme();
  return (
    <nav className="fixed top-0 inset-x-0 h-16 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 z-50">
      <div className="max-w-7xl mx-auto h-full px-4 flex items-center justify-between">
        <div className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-indigo-400">
          AI Kanban
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={toggle}
            className="p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition"
          >
            {theme === "light" ? (
              <MoonIcon className="w-5 h-5 text-gray-600" />
            ) : (
              <SunIcon className="w-5 h-5 text-gray-200" />
            )}
          </button>
        </div>
      </div>
    </nav>
  );
}
