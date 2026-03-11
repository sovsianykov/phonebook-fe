"use client";

import { InputHTMLAttributes, ReactNode, forwardRef } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: ReactNode;
  variant?: "default" | "underline";
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, icon, variant = "default", id, className = "", ...props }, ref) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, "-");

    const inputStyles =
      variant === "underline"
        ? `block w-full border-b bg-transparent py-2.5 text-base text-gray-900 transition-colors placeholder:text-gray-500 focus:outline-none ${icon ? "pl-8" : ""} ${error ? "border-red-400 focus:border-red-500" : "border-gray-200 focus:border-violet-500"} ${className}`
        : `block w-full rounded-xl border bg-gray-50 px-4 py-3 text-base text-gray-900 shadow-sm transition-colors placeholder:text-gray-500 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${error ? "border-red-400 bg-red-50 focus:border-red-500 focus:ring-red-500/20" : "border-gray-200"} ${className}`;

    return (
      <div>
        {label && (
          <label htmlFor={inputId} className="mb-1 block text-base font-semibold text-gray-800">
            {label}
          </label>
        )}
        <div className="relative">
          {icon && (
            <span className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 text-gray-400">
              {icon}
            </span>
          )}
          <input
            id={inputId}
            ref={ref}
            aria-invalid={!!error}
            aria-describedby={error ? `${inputId}-error` : undefined}
            className={inputStyles}
            {...props}
          />
        </div>
        {error && (
          <p id={`${inputId}-error`} role="alert" className="mt-1 flex items-center gap-1 text-sm font-medium text-red-600">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="h-3.5 w-3.5 shrink-0">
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
