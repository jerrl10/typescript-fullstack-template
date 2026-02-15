import { io } from "socket.io-client";
import { getBrowserInstanceId } from "./helpers";
import { store } from "./store";

const socket = io(import.meta.env.DEV ? "http://localhost:3000" : undefined, {
  transports: [
    "websocket"
  ]
});

socket.on("connect", () => {
  console.log("Connected.");
  socket!.emit("auth", getBrowserInstanceId());
});

socket.on("init", (data) => {
  if (data?.version) {
    store.version.value = data.version;
  }
});

socket.on("auth", () => {
  console.log("Authed.");
});

export function getSocket() {
  return socket;
}

export function emit(event: string, data?: any) {
  socket.emit(event, data);
}

export function close() {
  socket.removeAllListeners();
  socket.close();
}
