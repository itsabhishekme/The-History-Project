import React from "react";
import clsx from "clsx";

export interface BadgeProps {
  children: React.ReactNode;
  variant?:
    | "default"
    | "primary"
    | "secondary"
    | "success"
    | "warning"
    | "danger"
    | "info"
    | "outline";
  size?: "sm" | "md" | "lg";
  rounded?: boolean;
  className?: string;
}

const variantClasses: Record<
  NonNullable<BadgeProps["variant"]>,
  string
> = {
  default:
    "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200",

  primary:
    "bg-blue-600 text-white",

  secondary:
    "bg-purple-600 text-white",

  success:
    "bg-green-600 text-white",

  warning:
    "bg-yellow-500 text-black",

  danger:
    "bg-red-600 text-white",

  info:
    "bg-cyan-600 text-white",

  outline:
    "border border-gray-300 text-gray-700 dark:border-gray-600 dark:text-gray-300 bg-transparent",
};

const sizeClasses: Record<
  NonNullable<BadgeProps["size"]>,
  string
> = {
  sm: "px-2 py-0.5 text-xs",
  md: "px-3 py-1 text-sm",
  lg: "px-4 py-1.5 text-base",
};

export default function Badge({
  children,
  variant = "default",
  size = "md",
  rounded = true,
  className,
}: BadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center justify-center font-medium transition-colors duration-200",
        variantClasses[variant],
        sizeClasses[size],
        rounded ? "rounded-full" : "rounded-md",
        className
      )}
    >
      {children}
    </span>
  );
}