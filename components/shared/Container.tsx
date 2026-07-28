import { JSX, ReactNode } from "react";
import clsx from "clsx";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  as?: keyof JSX.IntrinsicElements;
  fluid?: boolean;
}

export default function Container({
  children,
  className,
  as: Component = "div",
  fluid = false,
}: ContainerProps) {
  return (
    <Component
      className={clsx(
        "w-full",
        fluid
          ? "px-4 sm:px-6 lg:px-8"
          : "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
        className
      )}
    >
      {children}
    </Component>
  );
}