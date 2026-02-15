import { forwardRef } from "preact/compat";
import { InputHTMLAttributes } from "preact";
import "./Input.css";

interface InputProps extends InputHTMLAttributes {
  title?: string;
  error?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(({ title, error, ...props }, ref) => {
  return (
    <div class={"input" + (error ? " input-error" : "")}>
      {title && (
        <label>{title}</label>
      )}
      <input ref={ref} {...props}/>
    </div>
  );
});
