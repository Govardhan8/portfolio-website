import React from "react";
import styles from "./FormField.module.scss";

type FormFieldElement = "input" | "textarea";

interface BaseFormFieldProps {
  label: string;
  id: string;
  name: string;
  error?: string;
  as?: FormFieldElement;
}

type FormFieldProps = BaseFormFieldProps &
  (
    | React.InputHTMLAttributes<HTMLInputElement>
    | React.TextareaHTMLAttributes<HTMLTextAreaElement>
  );

export default function FormField({
  label,
  id,
  name,
  error,
  as = "input",
  className = "",
  ...props
}: FormFieldProps) {
  const Element = as;

  return (
    <div className={styles.formField}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      <Element
        id={id}
        name={name}
        className={`${styles.field} ${as === "textarea" ? styles.textarea : ""} ${className}`}
        {...(props as any)}
      />
      {error && <p className={styles.error}>{error}</p>}
    </div>
  );
}