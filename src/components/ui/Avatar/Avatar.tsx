"use client";

import "./Avatar.scss";

interface AvatarProps {
  name: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const colorNames = ["blue", "green", "purple", "orange", "pink", "teal", "indigo", "rose"] as const;

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function getColorName(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colorNames[Math.abs(hash) % colorNames.length];
}

export function Avatar({ name, size = "md", className = "" }: AvatarProps) {
  return (
    <div
      aria-hidden="true"
      className={`avatar avatar--${size} avatar--${getColorName(name)} ${className}`}
    >
      {getInitials(name)}
    </div>
  );
}
