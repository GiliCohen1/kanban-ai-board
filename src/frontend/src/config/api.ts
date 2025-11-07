import axios from "axios";
import { API_BASE } from "../config/config";

const client = axios.create({
  baseURL: API_BASE,
  headers: { "Content-Type": "application/json" },
});

export async function fetchBoard(boardId: string) {
  try {
    const res = await client.get(`api/boards/${boardId}`);
    return res.data;
  } catch (err: any) {
    console.error("fetchBoard error:", err.response?.data || err.message);
    throw err;
  }
}

export async function createTask(payload: any) {
  const res = await client.post(`/api/tasks`, payload);
  return res.data;
}

export async function patchTask(taskId: string, payload: any) {
  const res = await client.patch(`/api/tasks/${taskId}`, payload);
  return res.data;
}

export async function fetchSuggestions(userId: string) {
  const res = await client.get(`/api/suggestions/${userId}`);
  return res.data;
}

export default client;
