import { useLayoutEffect, useState, useRef } from "preact/hooks";
import "./Shake.css";

interface ShakeProps {
  shake: boolean;
  onShake: () => void;
  children?: preact.ComponentChildren;
}

export const Shake = ({ shake, onShake, children }: ShakeProps) => {
  const [animate, setAnimate] = useState(false);
  const ref = useRef<any>();

  function reflow() {
    ref.current.offsetHeight;
  }

  useLayoutEffect(() => {
    if (shake) {
      onShake?.();
      if (animate) {
        ref.current.classList.remove("shake"); reflow();
        ref.current.classList.add   ("shake");
      } else {
        setAnimate(true);
      }
    }
  }, [shake]);

  return (
    <div ref={ref} class={"shake-wrapper" + (animate ? " shake" : "")}>
      {children}
    </div>
  );
}
