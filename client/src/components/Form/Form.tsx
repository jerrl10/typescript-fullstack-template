import { FormHTMLAttributes } from "preact";
import "./Form.css";

interface FormProps extends FormHTMLAttributes {
  children?: preact.ComponentChildren;
}

export const Form = ({ children, ...props }: FormProps) => {
  return (
    <form class="form" {...props}>
      {children}
    </form>
  );
}
