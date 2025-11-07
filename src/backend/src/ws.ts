// src/ws.ts
import { Server as HttpServer } from "http";
import { Server as IOServer, Socket } from "socket.io";
import pino from "pino";
import { z } from "zod";
import TaskModel from "./models/task.model";
import { produce } from "./kafka/producer";

const logger = pino();

// Zod schema to validate task update messages
const TaskUpdateSchema = z.object({
  taskId: z.string().min(1),
  boardId: z.string().min(1),
  changes: z.object({
    title: z.string().optional(),
    description: z.string().optional(),
    status: z.enum(["todo", "in-progress", "done"]).optional(),
    priority: z.enum(["low", "medium", "high"]).optional(),
    assignee: z.string().optional(),
    tags: z.array(z.string()).optional(),
  }),
});

export function initSocketServer(server: HttpServer) {
  const io = new IOServer(server, {
    cors: { origin: "*" },
  });

  io.on("connection", (socket: Socket) => {
    logger.info({ sid: socket.id }, "Socket connected");

    socket.on("joinBoard", (boardId: string) => {
      try {
        socket.join(boardId);
        logger.info({ sid: socket.id, boardId }, "Joined board room");
        socket
          .to(boardId)
          .emit("presence", { userId: socket.id, action: "join" });
      } catch (err) {
        logger.error({ err }, "Error on joinBoard");
        socket.emit("error", { message: "Failed to join board" });
      }
    });

    socket.on("leaveBoard", (boardId: string) => {
      try {
        socket.leave(boardId);
        socket
          .to(boardId)
          .emit("presence", { userId: socket.id, action: "leave" });
      } catch (err) {
        logger.error({ err }, "Error on leaveBoard");
      }
    });

    socket.on("task:update", async (payload: unknown) => {
      const parse = TaskUpdateSchema.safeParse(payload);
      if (!parse.success) {
        logger.warn({ payload }, "Invalid task:update payload");
        socket.emit("task:update:failed", { error: "Invalid payload" });
        return;
      }
      const { taskId, boardId, changes } = parse.data;

      try {
        const updated = await TaskModel.findOneAndUpdate(
          { _id: taskId, boardId },
          { $set: { ...changes }, $inc: { version: 1 } },
          { new: true, upsert: false }
        ).lean();

        if (!updated) {
          logger.warn({ taskId, boardId }, "Task not found");
          socket.emit("task:update:failed", { error: "Task not found" });
          return;
        }

        await produce("task.events", boardId, {
          eventType: "TASK_UPDATED",
          boardId,
          taskId,
          payload: updated,
          userId: socket.id,
          timestamp: new Date().toISOString(),
        });

        io.to(boardId).emit("task:updated", { task: updated });
        socket.emit("task:update:ok", { task: updated });
      } catch (err) {
        logger.error({ err }, "Error handling task:update");
        socket.emit("task:update:failed", { error: "Server error" });
      }
    });

    socket.on("disconnect", (reason) => {
      logger.info({ sid: socket.id, reason }, "Socket disconnected");
      socket.rooms.forEach((roomId) => {
        if (roomId === socket.id) return;
        socket
          .to(roomId)
          .emit("presence", { userId: socket.id, action: "leave" });
      });
    });
  });

  return io;
}
