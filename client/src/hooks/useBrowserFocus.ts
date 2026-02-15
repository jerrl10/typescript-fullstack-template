import { useEffect, useRef } from "preact/hooks";

export function useBrowserFocus(callback) {
  const isFocusedRef = useRef(!document.hidden);

  useEffect(() => {
    function setFocus(focus) {
      if (focus && !isFocusedRef.current) {
        isFocusedRef.current = true;
        callback();
      } else if (!focus) {
        isFocusedRef.current = false;
      }
    }
    const onFocus = () => setFocus(true);
    const onBlur  = () => setFocus(false);
    function onChange() {
      setFocus(!document.hidden);
    }
    window.addEventListener("focus", onFocus);
    window.addEventListener("blur", onBlur);
    document.addEventListener("visibilitychange", onChange);
    return () => {
      window.removeEventListener("focus", onFocus);
      window.removeEventListener("blur", onBlur);
      document.removeEventListener("visibilitychange", onChange);
    };
  }, [callback]);

  return null;
}
