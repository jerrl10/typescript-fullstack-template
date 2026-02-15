import { signal, useSignal } from "@preact/signals";

let tickSignal = signal<number>(0);
let tickInterval: ReturnType<typeof setInterval> | null = null;

export function useTick() {
  useSignal(tickSignal);

  if (!tickInterval) {
    tickInterval = setInterval(() => {
      tickSignal.value++;
    }, 1000);
  }

  return tickSignal;
}
