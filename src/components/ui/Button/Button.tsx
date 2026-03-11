"use client";

import { ButtonHTMLAttributes } from "react";
import { Spinner } from "@/components/ui/Spinner";
import "./Button.scss";

type Variant = "primary" | "secondary" | "danger" | "ghost" | "purple";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  loading?: boolean;
  fullWidth?: boolean;
  rounded?: boolean;
}

export function Button({
  variant = "primary",
  loading = false,
  fullWidth = false,
  rounded = false,
  disabled,
  children,
  className = "",
  ...props
}: ButtonProps) {
  const classes = [
    "button",
    `button--${variant}`,
    fullWidth ? "button--full-width" : "",
    rounded ? "button--rounded" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      disabled={disabled || loading}
      className={classes}
      {...props}
    >
      {loading && <Spinner size="sm" />}
      {children}
    </button>
  );
}
