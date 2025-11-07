// src/index.ts
import express from "express";
import http from "http";
import dotenv from "dotenv";
import pino from "pino";
import { connectDB } from "./db";
import { initSocketServer } from "./ws";
import { initKafka } from "./kafka/producer";
import path from "path";
import cors from "cors";
import boardsRouter from "./routes/boards";
import tasksRouter from "./routes/tasks";
import aiRouter from "./routes/ai";
import suggestionsRouter from "./routes/suggestions";

dotenv.config();
const logger = pino();

const PORT = process.env.PORT ? Number(process.env.PORT) : 4000;
const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/ai_kanban";
const KAFKA_BROKERS = (process.env.KAFKA_BROKERS || "localhost:9092").split(
  ","
);

async function bootstrap() {
  try {
    await connectDB(MONGODB_URI);
  } catch (err) {
    logger.error({ err }, "Failed to connect DB — exiting");
    process.exit(1);
  }

  try {
    await initKafka(
      KAFKA_BROKERS,
      process.env.KAFKA_CLIENT_ID || "ai-kanban-server"
    );
  } catch (err) {
    logger.warn(
      { err },
      "Kafka not available — continuing in degraded mode (producer disabled)"
    );
  }

  const app = express();
  app.use(cors());
  app.use(express.json());

  app.get("/health", (req, res) =>
    res.json({ ok: true, ts: new Date().toISOString() })
  );

  app.use("/api/boards", boardsRouter);
  app.use("/api/tasks", tasksRouter);
  app.use("/api/ai", aiRouter);
  app.use("/api/suggestions", suggestionsRouter);

  const server = http.createServer(app);
  initSocketServer(server);

  server.listen(PORT, () => {
    logger.info(`Server listening on port ${PORT}`);
  });
}

bootstrap().catch((err) => {
  console.error("Bootstrap error", err);
  process.exit(1);
});
