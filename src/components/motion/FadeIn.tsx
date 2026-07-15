"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

export default function FadeIn({
  children,
  y = 0,
  scale,
  delay = 0,
  duration = 0.5,
  className,
}: {
  children: ReactNode;
  y?: number;
  scale?: number;
  delay?: number;
  duration?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y, ...(scale !== undefined ? { scale } : {}) }}
      animate={{ opacity: 1, y: 0, ...(scale !== undefined ? { scale: 1 } : {}) }}
      transition={{ duration, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
