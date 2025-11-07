import { Schema, model, Document } from "mongoose";

export interface ITask extends Document {
  boardId: string;
  title: string;
  description?: string;
  status: "todo" | "in-progress" | "done";
  priority?: "low" | "medium" | "high";
  assignee?: string;
  createdAt: Date;
  updatedAt: Date;
}

const TaskSchema = new Schema<ITask>(
  {
    boardId: { type: String, required: true },
    title: { type: String, required: true },
    description: String,
    status: {
      type: String,
      enum: ["todo", "in-progress", "done"],
      default: "todo",
    },
    priority: {
      type: String,
      enum: ["low", "medium", "high"],
      default: "medium",
    },
    assignee: String,
  },
  { timestamps: true }
);

const TaskModel = model<ITask>("Task", TaskSchema);
export default TaskModel;
