"use client";

import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

interface LoaderProps {
  size?: "sm" | "md" | "lg" | "xl";
  text?: string;
  fullScreen?: boolean;
  className?: string;
}

const sizeClasses = {
  sm: "h-5 w-5",
  md: "h-8 w-8",
  lg: "h-12 w-12",
  xl: "h-16 w-16",
};

export default function Loader({
  size = "lg",
  text = "Loading...",
  fullScreen = false,
  className = "",
}: LoaderProps) {
  const content = (
    <div
      className={`flex flex-col items-center justify-center gap-4 ${className}`}
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          repeat: Infinity,
          duration: 1,
          ease: "linear",
        }}
      >
        <Loader2
          className={`${sizeClasses[size]} text-amber-500`}
          strokeWidth={2.2}
        />
      </motion.div>

      {text && (
        <motion.p
          initial={{ opacity: 0.3 }}
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{
            repeat: Infinity,
            duration: 1.5,
          }}
          className="text-sm font-medium tracking-wide text-gray-600 dark:text-gray-300"
        >
          {text}
        </motion.p>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-white dark:bg-black">
        {content}
      </div>
    );
  }

  return content;
}