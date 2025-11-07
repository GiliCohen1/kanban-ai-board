import { Schema, model, Document } from "mongoose";

export interface IBoard extends Document {
  _id: string;
  title: string;
  createdAt: Date;
  updatedAt: Date;
}

const BoardSchema = new Schema<IBoard>(
  {
    _id: { type: String, required: true },
    title: { type: String, required: true, default: "Untitled board" },
  },
  { timestamps: true }
);

export const BoardModel = model<IBoard>("Board", BoardSchema);
