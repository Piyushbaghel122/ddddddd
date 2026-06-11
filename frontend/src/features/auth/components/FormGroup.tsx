import type { ChangeEventHandler, HTMLInputTypeAttribute } from "react";

interface FormGroupProps {
  label: string;
  name: string;
  placeholder?: string;
  type?: HTMLInputTypeAttribute;
  value: string;
  onChange: ChangeEventHandler<HTMLInputElement>;
}

export function FormGroup({
  label,
  name,
  placeholder,
  type = "text",
  value,
  onChange,
}: FormGroupProps) {
  return (
    <label>
      {label}
      <input
        id={name}
        name={name}
        onChange={onChange}
        placeholder={placeholder}
        required
        type={type}
        value={value}
      />
    </label>
  );
}
