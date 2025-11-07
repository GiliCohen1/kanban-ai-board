import React from "react";
import { useDroppable } from "@dnd-kit/core";
import TaskCard from "./TaskCard";
import { motion, AnimatePresence } from "framer-motion";
import type { Task } from "../../context/BoardContext";

export default function BoardColumn({
  title,
  colorClass,
  tasks,
  activeTaskId,
}: {
  title: string;
  colorClass: string;
  tasks: Task[];
  activeTaskId: string | null;
}) {
  const { setNodeRef, isOver } = useDroppable({ id: title });

  return (
    <motion.section
      ref={setNodeRef}
      layout
      transition={{ layout: { duration: 0.15, ease: "easeOut" } }}
      className={`${colorClass} rounded-2xl p-4 transition-all 
        ${isOver ? "ring-2 ring-indigo-500 scale-[1.01]" : ""}`}
      style={{
        boxShadow: isOver ? "0 10px 30px rgba(16,24,40,0.08)" : undefined,
      }}
    >
      <h3 className="mb-3 font-semibold uppercase tracking-wide">
        {title.replace("-", " ")}
      </h3>

      <div className="space-y-3">
        {tasks.length ? (
          <AnimatePresence>
            {tasks.map((t) => {
              const isDraggingThis = t._id === activeTaskId;
              return (
                <div key={t._id}>
                  {isDraggingThis ? (
                    <div className="h-14 rounded-xl bg-gray-200/40 dark:bg-gray-700/40 animate-pulse" />
                  ) : (
                    <TaskCard task={t} />
                  )}
                </div>
              );
            })}
          </AnimatePresence>
        ) : (
          <div className="text-sm text-gray-500 italic">No tasks</div>
        )}
      </div>
    </motion.section>
  );
}
