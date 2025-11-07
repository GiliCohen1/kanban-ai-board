import { io } from "socket.io-client";
import { env } from "./config";

export const socket = io(env.SOCKET_URL, {
  transports: ["websocket"],
  reconnection: true,
  reconnectionAttempts: 5,
  reconnectionDelay: 3000,
});
