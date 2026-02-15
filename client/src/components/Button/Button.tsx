import { useLocation } from "preact-iso";
import { ButtonHTMLAttributes } from "preact";
import "./Button.css";

interface ButtonProps extends ButtonHTMLAttributes {
  href?: string;
  variant?: null | "text";
  loading?: boolean; 
  children?: preact.ComponentChildren;
}

export const Button = ({ href, variant, loading, children, ...props }: ButtonProps) => {
  const { route } = useLocation();

  if (href && !props.onClick) {
    props.onClick = () => route(href);
  }

  return (
    <button class={"button" + (variant ? ` button-variant-${variant}`: "") + (loading ? " loading" : "")} {...props}>
      {children}
    </button>
  );
}
