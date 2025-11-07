import React from "react";
import BoardColumn from "./Column";
import { useBoard } from "../../context/BoardContext";
import {
  DndContext,
  DragEndEvent,
  closestCorners,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import TaskCard from "./TaskCard";
import { motion } from "framer-motion";

const palette = {
  todo: "bg-yellow-50 dark:bg-yellow-900/30",
  "in-progress": "bg-sky-50 dark:bg-sky-900/30",
  done: "bg-emerald-50 dark:bg-emerald-900/30",
};

export default function Board() {
  const { grouped, moveTask } = useBoard();
  const [draggingTaskId, setDraggingTaskId] = React.useState<string | null>(
    null
  );
  const [draggingTaskData, setDraggingTaskData] = React.useState<any | null>(
    null
  );
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        delay: 80, // ms before drag starts
        tolerance: 5, // pixels movement
      },
    })
  );

  const handleDragStart = (event: any) => {
    const { active } = event;
    setDraggingTaskId(active.id as string);
    setDraggingTaskData(active.data.current ?? null);
    document.body.classList.add("dragging");
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setDraggingTaskId(null);
    setDraggingTaskData(null);
    document.body.classList.remove("dragging");

    if (!over) return;

    const taskId = active.id as string;
    const oldStatus = active.data?.current?.from as string | undefined;
    const newStatus = over.id as string;

    if (!taskId || !newStatus) return;
    if (oldStatus === newStatus) return;

    // call moveTask (optimistic update handled in context)
    moveTask(taskId, newStatus as any);
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <motion.div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {(["todo", "in-progress", "done"] as const).map((s) => (
          <BoardColumn
            key={s}
            title={s}
            colorClass={palette[s]}
            tasks={grouped[s]}
            activeTaskId={draggingTaskId}
          />
        ))}
      </motion.div>

      <DragOverlay>
        {draggingTaskId && draggingTaskData && (
          <div className="w-72">
            <TaskCard task={draggingTaskData.task} overlay />
          </div>
        )}
      </DragOverlay>
    </DndContext>
  );
}
