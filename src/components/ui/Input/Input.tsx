"use client";

import { InputHTMLAttributes, ReactNode, forwardRef } from "react";
import "./Input.scss";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: ReactNode;
  variant?: "default" | "underline";
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, icon, variant = "default", id, className = "", ...props }, ref) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, "-");

    const fieldClasses = [
      "input__field",
      variant === "underline" ? "input__field--underline" : "",
      error ? "input__field--error" : "",
      icon ? "input__field--has-icon" : "",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <div className="input">
        {label && (
          <label htmlFor={inputId} className="input__label">
            {label}
          </label>
        )}
        <div className="input__field-wrapper">
          {icon && <span className="input__icon">{icon}</span>}
          <input
            id={inputId}
            ref={ref}
            aria-invalid={!!error}
            aria-describedby={error ? `${inputId}-error` : undefined}
            className={fieldClasses}
            {...props}
          />
        </div>
        {error && (
          <p id={`${inputId}-error`} role="alert" className="input__error">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="input__error-icon">
              <path fillRule="evenodd" d="M8 15A7 7 0 1 0 8 1a7 7 0 0 0 0 14ZM8 4a.75.75 0 0 1 .75.75v3a.75.75 0 0 1-1.5 0v-3A.75.75 0 0 1 8 4Zm0 8a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" clipRule="evenodd" />
            </svg>
            {error}
          </p>
        )}
      </div>
    );
  },
);

Input.displayName = "Input";
