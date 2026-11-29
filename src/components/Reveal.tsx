"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right" | "scale";
  duration?: number;
};

const variants = {
  up: { y: 28, x: 0, scale: 1 },
  left: { y: 0, x: -36, scale: 1 },
  right: { y: 0, x: 36, scale: 1 },
  scale: { y: 0, x: 0, scale: 0.92 },
};

/**
 * Hace que el contenido entre suavemente (desplazamiento, desenfoque y
 * fundido) la primera vez que aparece al hacer scroll.
 */
export default function Reveal({
  children,
  className,
  delay = 0,
  direction = "up",
  duration = 0.75,
}: RevealProps) {
  const offset = variants[direction];
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, filter: "blur(6px)", ...offset }}
      whileInView={{ opacity: 1, filter: "blur(0px)", y: 0, x: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
