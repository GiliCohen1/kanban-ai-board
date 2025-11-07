import React from "react";
import { useDraggable } from "@dnd-kit/core";
import { motion } from "framer-motion";
import type { Task } from "../../context/BoardContext";
import { useBoard } from "../../context/BoardContext";

export default function TaskCard({
  task,
  overlay,
}: {
  task: Task;
  overlay?: boolean;
}) {
  const { moveTask } = useBoard();

  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({
      id: task._id,
      data: { from: task.status, task },
      // drag starts only after moving 5px or 150ms press
    });

  // Only apply translate when transform exists
  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
      }
    : undefined;

  return (
    <motion.div
      ref={setNodeRef}
      style={{
        ...style,
        zIndex: isDragging ? 50 : 1,
        cursor: isDragging ? "grabbing" : "grab",
        opacity: isDragging ? 0.9 : 1,
        scale: isDragging ? 1.05 : 1,
        boxShadow: isDragging
          ? "0 12px 40px rgba(0,0,0,0.15)"
          : "0 2px 8px rgba(0,0,0,0.05)",
        transition: "box-shadow 0.2s ease, opacity 0.2s ease",
      }}
      layout={!overlay}
      layoutId={overlay ? undefined : task._id}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      dragTransition={{ bounceStiffness: 300, bounceDamping: 18 }}
      whileHover={!isDragging ? { scale: 1.03 } : {}}
      className="bg-white dark:bg-gray-800 p-3 rounded-xl border border-gray-200 dark:border-gray-700 relative"
    >
      {/* Drag handle: listeners applied here */}
      <div {...listeners} {...attributes} className="w-full">
        <div className="font-medium text-gray-900 dark:text-gray-100 pr-10">
          {task.title}
        </div>

        {task.description && (
          <div className="text-xs text-gray-600 dark:text-gray-400 mt-1">
            {task.description}
          </div>
        )}
      </div>

      {/* Start button outside drag handle */}
      {task.status === "todo" && !overlay && (
        <button
          className="absolute right-2 top-2 text-xs text-indigo-600 hover:text-indigo-800 font-medium"
          onClick={(e) => {
            e.stopPropagation();
            moveTask(task._id, "in-progress");
          }}
        >
          Start
        </button>
      )}
    </motion.div>
  );
}
