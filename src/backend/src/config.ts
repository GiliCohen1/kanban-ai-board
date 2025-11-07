// backend/src/config.ts
import dotenv from "dotenv";
dotenv.config();

export default {
  mongo: {
    uri: process.env.MONGO_URI || "mongodb://localhost:27017/ai-kanban",
  },
  kafka: {
    brokers: (process.env.KAFKA_BROKERS || "localhost:9092").split(","),
  },
  server: {
    port: process.env.PORT || 4000,
  },
  ai: {
    apiKey: process.env.OPENAI_API_KEY || "",
    apiUrl:
      process.env.OPENAI_API_URL ||
      "https://api.openai.com/v1/chat/completions",
    model: process.env.OPENAI_MODEL || "gpt-4o-mini",
  },
};
