import { useEffect } from "preact/hooks";
import { useLocation } from "preact-iso";

type RedirectProps = {
  to: string;
  replace?: boolean;
};

export const Redirect = ({ to, replace = true }: RedirectProps) => {
  const { route } = useLocation();

  useEffect(() => {
    route(to, replace);
  }, [to, replace]);

  return null;
};

