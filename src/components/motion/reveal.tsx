"use client";

import { Box } from "@chakra-ui/react";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { useLabSettings } from "@/components/lab/lab-provider";

export interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  "data-testid"?: string;
}

const transition = { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const };

export function Reveal({ children, delay = 0, y = 18, ...rest }: RevealProps) {
  const prefersReduced = useReducedMotion();
  const { settings } = useLabSettings();
  const animate = !prefersReduced && settings.motion;

  if (!animate) {
    return (
      <Box data-motion-disabled="true" {...rest}>
        {children}
      </Box>
    );
  }

  return (
    <motion.div
      data-motion-disabled="false"
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ ...transition, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
