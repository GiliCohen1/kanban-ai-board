import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useBoard } from "../../context/BoardContext";
import type { Status } from "../../context/BoardContext";

export default function NewTaskModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { addTask } = useBoard();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<Status>("todo");

  const submit = () => {
    if (!title.trim()) return;
    addTask(title, description, status);
    onClose();
    setTitle("");
    setDescription("");
    setStatus("todo");
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-xl p-5 w-full max-w-md shadow-lg space-y-4"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
          >
            <h3 className="text-lg font-semibold">Create Task</h3>

            <input
              className="w-full p-2 rounded-md border dark:bg-gray-900"
              placeholder="Task title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <textarea
              className="w-full p-2 rounded-md border dark:bg-gray-900"
              placeholder="Description (optional)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
            />

            <select
              className="p-2 rounded-md border dark:bg-gray-900"
              value={status}
              onChange={(e) => setStatus(e.target.value as Status)}
            >
              <option value="todo">To Do</option>
              <option value="in-progress">In Progress</option>
              <option value="done">Done</option>
            </select>

            <div className="flex justify-end space-x-2">
              <button
                onClick={onClose}
                className="px-3 py-1 rounded bg-gray-200 dark:bg-gray-700"
              >
                Cancel
              </button>
              <button
                onClick={submit}
                className="px-4 py-1 rounded bg-indigo-600 text-white hover:bg-indigo-700"
              >
                Create
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
