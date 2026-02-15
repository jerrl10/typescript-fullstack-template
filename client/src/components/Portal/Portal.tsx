import { Fragment } from "preact";
import { useState, useLayoutEffect } from "preact/hooks";
import { createPortal } from "preact/compat";

interface PortalProps {
  name?: string;
  into?: string;
  children?: preact.ComponentChildren;
}

export const Portal = ({ name, into, children }: PortalProps) => {
  if (name != null) {
    return (
      <div data-portal={name}/>
    );
  }

  const [target, setTarget] = useState<any>(null);

  useLayoutEffect(() => {
    setTarget(document.querySelector(`[data-portal='${into}']`));
  }, []);

  if (target) {
    return createPortal(
      <Fragment>{children}</Fragment>,
      target
    );
  }
}
