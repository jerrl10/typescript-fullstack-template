declare module "socket.io" {
  interface Socket {
    browserInstanceId?: string;
    user?: any;
  }
}

export {};
