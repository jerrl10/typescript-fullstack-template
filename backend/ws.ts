import * as cookie from "cookie";
import { Server as HttpServer } from "http";
import { Server as SocketServer, Socket } from "socket.io";
import { git, session } from "./services";

interface EmitTargets {
  browserInstanceId?: string;
  userId?: number;
}

type BroadcastEntity = "auction" | "collection" | "collection:item";

interface BroadcastMessage {
  entity: BroadcastEntity;
  action: "INSERT" | "UPDATE" | "DELETE";
  data: any;
}

const sockets = new Map<string, Socket>();

export function use(express: HttpServer) {
  const server = new SocketServer(express, {
    transports: ["websocket"]
  });
  server.on("connect", (socket: Socket) => {
    init(socket);
  });
}

function getCookieToken(socket: Socket) {
  return cookie.parse(socket.handshake.headers.cookie ?? "")?.token;
}

async function init(socket: Socket) {
  socket.emit("init", {
    version: git.getHash()
  });
  sockets.set(socket.id, socket);
  socket.on("disconnecting", () => {
    // Manually remove the socket when it disconnects.
    sockets.delete(socket.id);
  });
  onAuth(socket);
  onSubscribe(socket);
}

async function onAuth(socket: Socket) {
  socket.on("auth", async (identifier) => {
    // Track each browser and user.
    socket.browserInstanceId = identifier;
    socket.user = getCookieToken(socket) != null ? await session.get(getCookieToken(socket)!) : null;

    if (socket.user) {
      socket.emit("auth");
    }
  });
}

function onSubscribe(socket: Socket) {
  socket.on(  "subscribe", (data) => console.log(data));
  socket.on("unsubscribe", (data) => console.log(data));
}

export function emit(event: string, data: any, filter?: EmitTargets) {
  const isTarget = (socket: Socket) => {
    if (!filter) return true;
    if (filter.browserInstanceId && socket.browserInstanceId != filter.browserInstanceId) return false;
    if (filter.userId && socket.user?.id != filter.userId) return false;
    return true;
  }
  for (const socket of sockets.values()) {
    if (isTarget(socket)) {
      socket.emit(event, data);
    }
  }
}

export function broadcast(data: BroadcastMessage) {
  for (const socket of sockets.values()) {
    socket.emit("broadcast", data);
  }
}
