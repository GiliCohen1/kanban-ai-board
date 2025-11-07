import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import useWebSocket from "../hooks/useWebSocket";
import { fetchBoard, createTask, patchTask } from "../config/api";

export type Status = "todo" | "in-progress" | "done";

export type Task = {
  _id: string;
  title: string;
  description?: string;
  status: Status;
  priority?: "low" | "medium" | "high";
  assignee?: string;
  createdAt?: string;
  updatedAt?: string;
};

type Grouped = { todo: Task[]; "in-progress": Task[]; done: Task[] };

type BoardContextValue = {
  grouped: Grouped;
  loading: boolean;
  addTask: (
    title: string,
    description: string | undefined,
    status: Status
  ) => Promise<void>;
  moveTask: (taskId: string, toStatus: Status) => Promise<void>;
  refreshBoard: () => Promise<void>;
};

const BoardContext = createContext<BoardContextValue | undefined>(undefined);

export const BoardProvider: React.FC<{
  boardId?: string;
  children: React.ReactNode;
}> = ({ boardId = "default-board", children }) => {
  const [grouped, setGrouped] = useState<Grouped>({
    todo: [],
    "in-progress": [],
    done: [],
  });
  const [loading, setLoading] = useState(true);
  const { taskEvents, sendTaskUpdate } = useWebSocket();

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetchBoard(boardId);
      if (res.grouped) setGrouped(res.grouped);
    } catch (err) {
      console.error("load board error:", err);
    } finally {
      setLoading(false);
    }
  }, [boardId]);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    if (!taskEvents.length) return;
    for (const ev of taskEvents) {
      if (ev.type.startsWith("task:") && ev.payload?.task) {
        load(); // re-sync board
        break;
      }
    }
  }, [taskEvents, load]);

  const addTask = useCallback(
    async (title: string, description: string | undefined, status: Status) => {
      try {
        await createTask({ title, description, status, boardId });
        await load(); // refresh after creation
      } catch (err) {
        console.error("createTask error:", err);
      }
    },
    [boardId, load]
  );

  const moveTask = useCallback(
    async (taskId: string, toStatus: Status) => {
      try {
        await patchTask(taskId, { status: toStatus });
        sendTaskUpdate({ taskId, boardId, changes: { status: toStatus } });
      } catch (err) {
        console.error("moveTask error:", err);
      } finally {
        // Refresh board after update
        await load();
      }
    },
    [boardId, sendTaskUpdate, load]
  );

  return (
    <BoardContext.Provider
      value={{
        grouped,
        loading,
        addTask,
        moveTask,
        refreshBoard: load,
      }}
    >
      {children}
    </BoardContext.Provider>
  );
};

export const useBoard = () => {
  const ctx = useContext(BoardContext);
  if (!ctx) throw new Error("useBoard must be inside BoardProvider");
  return ctx;
};
