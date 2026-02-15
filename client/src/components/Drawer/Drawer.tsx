import { Portal } from "../Portal";
import "./Drawer.css";

interface DrawerProps {
  open: boolean;
  onClose?: () => void;
  width?: number;
  children?: preact.ComponentChildren;
}

export const Drawer = ({ open, onClose, width = 380, children }: DrawerProps) => {
  return (
    <Portal into="app">
      <div class={"drawer" + (open ? " open": "")}>
        <div class="drawer-overlay" onClick={onClose}></div>
        <div class="drawer-inner" style={{ width }}>
          {children}
        </div>
      </div>
    </Portal>
  );
};
