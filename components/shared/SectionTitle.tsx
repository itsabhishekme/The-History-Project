"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  description?: string;
  align?: "left" | "center" | "right";
  className?: string;
  titleClassName?: string;
  subtitleClassName?: string;
  descriptionClassName?: string;
  children?: ReactNode;
}

const alignment = {
  left: "text-left items-start",
  center: "text-center items-center",
  right: "text-right items-end",
};

export default function SectionTitle({
  title,
  subtitle,
  description,
  align = "center",
  className,
  titleClassName,
  subtitleClassName,
  descriptionClassName,
  children,
}: SectionTitleProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={cn(
        "flex flex-col gap-4 mb-14",
        alignment[align],
        className
      )}
    >
      {subtitle && (
        <span
          className={cn(
            "inline-flex rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-amber-500",
            subtitleClassName
          )}
        >
          {subtitle}
        </span>
      )}

      <h2
        className={cn(
          "max-w-4xl text-4xl font-extrabold leading-tight tracking-tight text-gray-900 dark:text-white md:text-5xl lg:text-6xl",
          titleClassName
        )}
      >
        {title}
      </h2>

      {description && (
        <p
          className={cn(
            "max-w-3xl text-base leading-8 text-gray-600 dark:text-gray-300 md:text-lg",
            descriptionClassName
          )}
        >
          {description}
        </p>
      )}

      {children && <div className="mt-3">{children}</div>}
    </motion.section>
  );
}