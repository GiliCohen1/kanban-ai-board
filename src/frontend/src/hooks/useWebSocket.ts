import { useEffect, useRef, useState, useCallback } from "react";
import { io, Socket } from "socket.io-client";
import { SOCKET_URL } from "../config/config";

type Presence = { userId: string; action: "join" | "leave" };
export type TaskPayload = { task: any };

export default function useWebSocket() {
  const socketRef = useRef<Socket | null>(null);
  const [connected, setConnected] = useState(false);
  const [presence, setPresence] = useState<Presence[]>([]);
  const [taskEvents, setTaskEvents] = useState<
    { type: "task:updated" | "task:update:ok"; payload: TaskPayload }[]
  >([]);

  useEffect(() => {
    const s = io(SOCKET_URL, { transports: ["websocket"] });
    socketRef.current = s;

    s.on("connect", () => setConnected(true));
    s.on("disconnect", () => setConnected(false));

    s.on("presence", (p: Presence) =>
      setPresence((prev) =>
        p.action === "join"
          ? [...prev.filter((x) => x.userId !== p.userId), p]
          : prev.filter((x) => x.userId !== p.userId)
      )
    );

    s.on("task:updated", (payload: TaskPayload) =>
      setTaskEvents((prev) => [...prev, { type: "task:updated", payload }])
    );

    s.on("task:update:ok", (payload: TaskPayload) =>
      setTaskEvents((prev) => [...prev, { type: "task:update:ok", payload }])
    );

    s.on("error", (e: any) => console.error("ws error", e));

    return () => {
      try {
        s.disconnect();
      } catch {}
    };
  }, []);

  const joinBoard = useCallback(
    (boardId: string) => socketRef.current?.emit("joinBoard", boardId),
    []
  );
  const leaveBoard = useCallback(
    (boardId: string) => socketRef.current?.emit("leaveBoard", boardId),
    []
  );
  const sendTaskUpdate = useCallback(
    (payload: any) => socketRef.current?.emit("task:update", payload),
    []
  );

  return {
    socket: socketRef.current,
    connected,
    presence,
    taskEvents,
    joinBoard,
    leaveBoard,
    sendTaskUpdate,
  };
}
