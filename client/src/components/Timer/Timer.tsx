import { format, intervalToDuration } from "date-fns";
import { useMemo } from "preact/hooks";
import { useTick } from "@/hooks";
import { parseTimestamp } from "@/helpers";
import "./Timer.css";

interface TimerProps {
  until?: Date | string;
  showDays?: boolean;
}

function timeUntil(target: Date, showDays) {
  const time = Math.max(0, target.getTime() - Date.now());
  const seconds = Math.floor(time / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);

  const _s = seconds % 60;
  const _m = minutes % 60;
  const _h = showDays ? hours % 24 : hours;
  const _d = Math.floor(hours / 24);

  const d = String(_d);
  const h = String(_h).padStart(2, "0");
  const m = String(_m).padStart(2, "0");
  const s = String(_s).padStart(2, "0");

  return (showDays ? `${d}:` : "") + `${h}:${m}:${s}`;
}

export const Timer = ({ until, showDays }: TimerProps) => {
  const tick = useTick();

  const time = useMemo(() => {
    if (until != null && parseTimestamp(until)) {
      return timeUntil(parseTimestamp(until)!, showDays);
    }
    return format(Date.now(), "HH:mm:ss");
  }, [tick.value]);

  return (
    <div class="timer">
      {time}
    </div>
  );
};
