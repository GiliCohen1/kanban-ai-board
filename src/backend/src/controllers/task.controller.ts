// src/controllers/task.controller.ts
import { Request, Response } from "express";
import TaskModel from "../models/task.model";
import pino from "pino";
import { produce } from "../kafka/producer";

const logger = pino();

/**
 * Create a new task
 * POST /api/tasks
 */
export async function createTask(req: Request, res: Response) {
  try {
    const { title, description, boardId, status, priority, assignee } =
      req.body;

    const task = await TaskModel.create({
      title,
      description,
      boardId,
      status: status || "todo",
      priority: priority || "medium",
      assignee,
    });

    return res.status(201).json({ task });
  } catch (err) {
    logger.error({ err }, "createTask error");
    return res.status(500).json({ error: "Internal error" });
  }
}

/**
 * Update an existing task
 * PATCH /api/tasks/:taskId
 */
export async function patchTask(req: Request, res: Response) {
  try {
    const taskId = req.params.taskId;
    const changes = req.body;

    const task = await TaskModel.findOneAndUpdate(
      { _id: taskId },
      { $set: changes, $inc: { version: 1 } },
      { new: true } // return updated document
    );

    if (!task) return res.status(404).json({ error: "Task not found" });

    const taskObj = task.toObject();

    // Send event to Kafka
    await produce("task.events", task.boardId, {
      eventType: "TASK_UPDATED",
      boardId: task.boardId,
      taskId: task._id.toString(),
      payload: taskObj,
      timestamp: new Date().toISOString(),
    });

    return res.json({ task: taskObj });
  } catch (err) {
    logger.error({ err }, "patchTask error");
    return res.status(500).json({ error: "Internal error" });
  }
}

/**
 * Get a single task by ID
 * GET /api/tasks/:taskId
 */
export async function getTask(req: Request, res: Response) {
  try {
    const taskId = req.params.taskId;
    const task = await TaskModel.findById(taskId);

    if (!task) return res.status(404).json({ error: "Task not found" });

    return res.json({ task: task.toObject() });
  } catch (err) {
    logger.error({ err }, "getTask error");
    return res.status(500).json({ error: "Internal error" });
  }
}

/**
 * Delete a task by ID
 * DELETE /api/tasks/:taskId
 */
export async function deleteTask(req: Request, res: Response) {
  try {
    const taskId = req.params.taskId;

    const task = await TaskModel.findByIdAndDelete(taskId);

    if (!task) return res.status(404).json({ error: "Task not found" });

    // Send event to Kafka
    await produce("task.events", task.boardId, {
      eventType: "TASK_DELETED",
      boardId: task.boardId,
      taskId: task._id.toString(),
      payload: task.toObject(),
      timestamp: new Date().toISOString(),
    });

    return res.json({ message: "Task deleted", task: task.toObject() });
  } catch (err) {
    logger.error({ err }, "deleteTask error");
    return res.status(500).json({ error: "Internal error" });
  }
}
