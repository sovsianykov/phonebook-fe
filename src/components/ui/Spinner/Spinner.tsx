"use client";

import "./Spinner.scss";

interface SpinnerProps {
  size?: "sm" | "md" | "lg";
  color?: "blue" | "current";
  className?: string;
}

export function Spinner({ size = "md", color = "current", className = "" }: SpinnerProps) {
  const classes = [
    "spinner",
    `spinner--${size}`,
    color === "blue" ? "spinner--blue" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div role="status" aria-label="Loading" className={classes}>
      <span className="sr-only">Loading...</span>
    </div>
  );
}
