import mongoose from "mongoose";
import pino from "pino";

const logger = pino();

export async function connectDB(mongoUri: string) {
  try {
    await mongoose.connect(mongoUri);
    logger.info("Connected to MongoDB");
  } catch (err) {
    logger.error({ err }, "Failed to connect to MongoDB");
    throw err;
  }
}
