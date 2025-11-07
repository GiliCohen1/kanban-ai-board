// src/controllers/board.controller.ts
import { Request, Response } from "express";
import { BoardModel } from "../models/board.model";
import TaskModel from "../models/task.model";
import pino from "pino";

const logger = pino();

export async function createBoard(req: Request, res: Response) {
  try {
    const { title } = req.body;
    const board = await BoardModel.create({ title });
    return res.status(201).json({ board });
  } catch (err) {
    logger.error({ err }, "createBoard error");
    return res.status(500).json({ error: "Internal error" });
  }
}

export async function getBoardWithTasks(req: Request, res: Response) {
  try {
    const { boardId } = req.params;

    // 1. Create board automatically if not exists
    let board = await BoardModel.findById(boardId);
    if (!board) {
      board = await BoardModel.create({ _id: boardId, title: "Main Board" });
    }

    // 2. Fetch related tasks
    const tasks = await TaskModel.find({ boardId }).lean();

    // 3. Group by status (safe fallback)
    const grouped = {
      todo: tasks.filter((t) => t.status === "todo"),
      "in-progress": tasks.filter((t) => t.status === "in-progress"),
      done: tasks.filter((t) => t.status === "done"),
    };

    return res.json({
      board,
      grouped,
      tasks,
    });
  } catch (err) {
    logger.error({ err }, "getBoardWithTasks error");
    return res.status(500).json({ error: "Internal error" });
  }
}
