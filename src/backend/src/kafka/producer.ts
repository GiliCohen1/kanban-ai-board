// src/kafka/producer.ts
import { Kafka, Producer } from "kafkajs";
import pino from "pino";

const logger = pino();

let producer: Producer | null = null;

export async function initKafka(brokers: string[], clientId = "ai-kanban") {
  try {
    const kafka = new Kafka({ clientId, brokers });
    producer = kafka.producer();
    await producer.connect();
    logger.info("Kafka producer connected");
  } catch (err) {
    logger.error({ err }, "Kafka init failed");
    producer = null;
    throw err;
  }
}

export async function produce(topic: string, key: string, value: object) {
  if (!producer) {
    logger.warn("Attempt to produce without connected producer");
    return;
  }
  const msg = { key, value: JSON.stringify(value) };
  try {
    await producer.send({ topic, messages: [msg] });
    logger.debug({ topic, key }, "Produced message");
  } catch (err) {
    logger.error({ err, topic, key }, "Failed to produce message");
  }
}

export async function disconnectKafka() {
  if (!producer) return;
  try {
    await producer.disconnect();
    logger.info("Kafka producer disconnected");
  } catch (err) {
    logger.error({ err }, "Error disconnecting kafka producer");
  }
}
