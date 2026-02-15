import { useLayoutEffect, useRef } from "preact/hooks";
import * as ws from "../ws";

const socket = ws.getSocket();

type BroadcastEntity = "auction" | "collection" | "collection:item";

interface BroadcastMessage {
  entity: BroadcastEntity;
  action: "INSERT" | "UPDATE" | "DELETE";
  data: any;
}

interface SubscribeArgs {
  entity: BroadcastEntity;
  callback: (data: BroadcastMessage) => void;
}

export function useSubscribe({ entity, callback }: SubscribeArgs) {
  const callbackRef = useRef(callback);

  useLayoutEffect(() => {
    // Save callback in ref to prevent recreating socket listeners.
    callbackRef.current = callback;
  });

  useLayoutEffect(() => {
    function onData(data: BroadcastMessage) {
      if (data.entity == entity) {
        callbackRef.current(data);
      }
    }
    socket.on("broadcast", onData);
    return () => socket.off("broadcast", onData);
  }, [entity]);

  return null;
}
