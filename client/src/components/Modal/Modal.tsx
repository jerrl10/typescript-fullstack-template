import { useLayoutEffect } from "preact/hooks";
import { Portal } from "@/components";
import "./Modal.css";

interface ModalProps {
  show: boolean;
  onClose?: () => void;
  children?: preact.ComponentChildren;
}

export const Modal = ({ show, onClose, children }: ModalProps) => {
  useLayoutEffect(() => {
    function onKeyDown(e) {
      if (e.key == "Escape") {
        onClose?.();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <Portal into="app">
      {show && (
        <div class="modal">
          <div class="modal-overlay" onClick={onClose}></div>
          <div class="modal-inner-wrapper">
            <div class="modal-inner">
              {children}
            </div>
          </div>
        </div>
      )}
    </Portal>
  );
};
